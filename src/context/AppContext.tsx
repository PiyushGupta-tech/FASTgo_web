import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import {
  AccountMode,
  VehicleRecord,
  TransactionRecord,
  ChallanRecord,
  FastagApplication,
  ParkingLocation,
  ParkingBooking,
  ServiceBooking,
  GrievanceTicket,
  BusinessLead,
  UserSession,
  ToastMessage,
  AutoRechargeConfig,
} from '../types';
import {
  INITIAL_VEHICLES,
  INITIAL_CHALLANS,
  INITIAL_TRANSACTIONS,
  INITIAL_APPLICATIONS,
  PARKING_LOCATIONS,
  VEHICLE_CLASS_FEES,
  normalizeRegNo,
  isValidIndianRegNo,
  generateDynamicVehicle,
  generateDynamicChallan,
} from '../data/mockData';

export type FastagHubTab = 'recharge' | 'apply' | 'auto-recharge' | 'annual-pass' | 'track' | 'kyc';
export type ServiceHubTab = 'challan' | 'parking' | 'rto' | 'services';

interface PersistedState {
  vehicles: VehicleRecord[];
  challans: ChallanRecord[];
  transactions: TransactionRecord[];
  applications: FastagApplication[];
  parkingLocations: ParkingLocation[];
  parkingBookings: ParkingBooking[];
  serviceBookings: ServiceBooking[];
  grievances: GrievanceTicket[];
  businessLeads: BusinessLead[];
  session: UserSession;
}

const STORAGE_KEY = 'fastgo_plus_portal_v1';

const DEFAULT_SESSION: UserSession = {
  isLoggedIn: false,
  mobile: '',
  name: '',
  email: '',
  walletId: '',
};

function loadInitialState(): PersistedState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as Partial<PersistedState>;
      return {
        vehicles: parsed.vehicles?.length ? parsed.vehicles : INITIAL_VEHICLES,
        challans: parsed.challans?.length ? parsed.challans : INITIAL_CHALLANS,
        transactions: parsed.transactions?.length ? parsed.transactions : INITIAL_TRANSACTIONS,
        applications: parsed.applications?.length ? parsed.applications : INITIAL_APPLICATIONS,
        parkingLocations: parsed.parkingLocations?.length ? parsed.parkingLocations : PARKING_LOCATIONS,
        parkingBookings: parsed.parkingBookings ?? [],
        serviceBookings: parsed.serviceBookings ?? [],
        grievances: parsed.grievances ?? [],
        businessLeads: parsed.businessLeads ?? [],
        session: parsed.session ?? DEFAULT_SESSION,
      };
    }
  } catch {
    // ignore storage errors
  }
  return {
    vehicles: INITIAL_VEHICLES,
    challans: INITIAL_CHALLANS,
    transactions: INITIAL_TRANSACTIONS,
    applications: INITIAL_APPLICATIONS,
    parkingLocations: PARKING_LOCATIONS,
    parkingBookings: [],
    serviceBookings: [],
    grievances: [],
    businessLeads: [],
    session: DEFAULT_SESSION,
  };
}

function nowFormatted(): string {
  return new Date().toLocaleString('en-IN', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });
}

function makeTxnId(): string {
  return `TXN${Date.now().toString().slice(-10)}${Math.floor(10 + Math.random() * 89)}`;
}

function makeUtr(): string {
  return `UPI${Date.now().toString().slice(-9)}${Math.floor(100 + Math.random() * 899)}`;
}

interface AppContextValue {
  accountMode: AccountMode;
  setAccountMode: (mode: AccountMode) => void;
  vehicles: VehicleRecord[];
  challans: ChallanRecord[];
  transactions: TransactionRecord[];
  applications: FastagApplication[];
  parkingLocations: ParkingLocation[];
  parkingBookings: ParkingBooking[];
  serviceBookings: ServiceBooking[];
  grievances: GrievanceTicket[];
  businessLeads: BusinessLead[];
  session: UserSession;
  toasts: ToastMessage[];
  activeFastagTab: FastagHubTab;
  setActiveFastagTab: (tab: FastagHubTab) => void;
  activeServiceTab: ServiceHubTab;
  setActiveServiceTab: (tab: ServiceHubTab) => void;
  selectedRegNo: string;
  setSelectedRegNo: (regNo: string) => void;
  isPortalOpen: boolean;
  setIsPortalOpen: (open: boolean) => void;
  activeReceipt: TransactionRecord | null;
  setActiveReceipt: (txn: TransactionRecord | null) => void;

  // Actions
  addToast: (type: ToastMessage['type'], title: string, message: string) => void;
  removeToast: (id: string) => void;
  lookupOrCreateVehicle: (rawRegNo: string) => VehicleRecord | null;
  getVehicleChallans: (rawRegNo: string) => ChallanRecord[];
  rechargeFastag: (params: {
    regNo: string;
    amount: number;
    method: string;
    issuerBank?: string;
  }) => TransactionRecord | null;
  configureAutoRecharge: (regNo: string, config: Omit<AutoRechargeConfig, 'updatedAt'>) => boolean;
  applyNewFastag: (params: {
    regNo: string;
    applicantName: string;
    mobile: string;
    pan: string;
    vehicleClassCode: string;
    makeModel: string;
    address: string;
    paymentMethod: string;
  }) => { application: FastagApplication; transaction: TransactionRecord } | null;
  activateAnnualPass: (regNo: string, paymentMethod: string) => TransactionRecord | null;
  completeVideoKyc: (regNo: string, pan: string, maskedAadhaar: string) => boolean;
  completeKyvActivation: (regNo: string) => boolean;
  payChallan: (challanId: string, method: string) => TransactionRecord | null;
  bookParking: (params: {
    locationId: string;
    regNo: string;
    date: string;
    entryTime: string;
    durationHours: number;
    paymentMode: 'FASTag Wallet' | 'UPI';
  }) => { booking: ParkingBooking; transaction: TransactionRecord } | null;
  bookCarService: (params: {
    serviceType: ServiceBooking['serviceType'];
    regNo: string;
    customerName: string;
    mobile: string;
    details: string;
    scheduledDate: string;
    amount: number;
  }) => ServiceBooking;
  submitGrievance: (params: {
    regNo: string;
    mobile: string;
    category: string;
    tollPlaza?: string;
    description: string;
  }) => GrievanceTicket;
  submitBusinessLead: (params: Omit<BusinessLead, 'leadId' | 'createdAt'>) => BusinessLead;
  loginSession: (identifier: string) => void;
  logoutSession: () => void;
  jumpToFastagTab: (tab: FastagHubTab, regNo?: string) => void;
  jumpToServiceTab: (tab: ServiceHubTab, regNo?: string) => void;
  resetDemoData: () => void;
}

const AppContext = createContext<AppContextValue | null>(null);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [state, setState] = useState<PersistedState>(() => loadInitialState());
  const [accountMode, setAccountMode] = useState<AccountMode>('retail');
  const [toasts, setToasts] = useState<ToastMessage[]>([]);
  const [activeFastagTab, setActiveFastagTab] = useState<FastagHubTab>('recharge');
  const [activeServiceTab, setActiveServiceTab] = useState<ServiceHubTab>('challan');
  const [selectedRegNo, setSelectedRegNo] = useState<string>('MH12DE1433');
  const [isPortalOpen, setIsPortalOpen] = useState(false);
  const [activeReceipt, setActiveReceipt] = useState<TransactionRecord | null>(null);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // ignore quota errors
    }
  }, [state]);

  const removeToast = useCallback((id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const addToast = useCallback(
    (type: ToastMessage['type'], title: string, message: string) => {
      const id = `${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
      setToasts((prev) => [...prev, { id, type, title, message }]);
      setTimeout(() => {
        setToasts((prev) => prev.filter((t) => t.id !== id));
      }, 5000);
    },
    []
  );

  const lookupOrCreateVehicle = useCallback(
    (rawRegNo: string): VehicleRecord | null => {
      const clean = normalizeRegNo(rawRegNo);
      if (!isValidIndianRegNo(clean)) {
        addToast('error', 'Invalid Registration Number', 'Enter a valid Indian vehicle plate (e.g. MH12DE1433 or DL01CA9821).');
        return null;
      }
      const existing = state.vehicles.find((v) => v.regNo === clean);
      if (existing) {
        setSelectedRegNo(clean);
        return existing;
      }
      const created = generateDynamicVehicle(clean);
      const dynamicChallan = generateDynamicChallan(clean);
      setState((prev) => ({
        ...prev,
        vehicles: [created, ...prev.vehicles],
        challans: [dynamicChallan, ...prev.challans],
      }));
      setSelectedRegNo(clean);
      return created;
    },
    [state.vehicles, addToast]
  );

  const getVehicleChallans = useCallback(
    (rawRegNo: string): ChallanRecord[] => {
      const clean = normalizeRegNo(rawRegNo);
      return state.challans.filter((c) => c.regNo === clean);
    },
    [state.challans]
  );

  const rechargeFastag = useCallback(
    ({
      regNo,
      amount,
      method,
      issuerBank,
    }: {
      regNo: string;
      amount: number;
      method: string;
      issuerBank?: string;
    }): TransactionRecord | null => {
      const clean = normalizeRegNo(regNo);
      if (!isValidIndianRegNo(clean)) {
        addToast('error', 'Invalid Vehicle Number', 'Please enter a valid registration number.');
        return null;
      }
      if (isNaN(amount) || amount < 100 || amount > 100000) {
        addToast('error', 'Invalid Amount', 'Recharge amount must be between ₹100 and ₹1,00,000.');
        return null;
      }

      const txn: TransactionRecord = {
        id: makeTxnId(),
        utr: makeUtr(),
        type: 'Recharge',
        regNo: clean,
        amount,
        status: 'Success',
        method,
        description: `NETC FASTag Recharge (${issuerBank || 'HDFC Bank FASTag'})`,
        timestamp: nowFormatted(),
      };

      setState((prev) => {
        const exists = prev.vehicles.some((v) => v.regNo === clean);
        const vehicles = exists
          ? prev.vehicles.map((v) => {
              if (v.regNo !== clean) return v;
              const newBal = v.walletBalance + amount;
              const nextStatus =
                v.tagStatus === 'Low Balance' && newBal >= 200 ? 'Active' : v.tagStatus;
              return {
                ...v,
                issuerBank: issuerBank || v.issuerBank,
                walletBalance: newBal,
                tagStatus: nextStatus,
              };
            })
          : [
              {
                ...generateDynamicVehicle(clean),
                issuerBank: issuerBank || 'HDFC Bank FASTag',
                walletBalance: amount,
                tagStatus: 'Active' as const,
              },
              ...prev.vehicles,
            ];
        return {
          ...prev,
          vehicles,
          transactions: [txn, ...prev.transactions],
        };
      });

      setSelectedRegNo(clean);
      setActiveReceipt(txn);
      addToast('success', 'Recharge Successful', `₹${amount.toLocaleString('en-IN')} credited to ${clean} FASTag wallet.`);
      return txn;
    },
    [addToast]
  );

  const configureAutoRecharge = useCallback(
    (regNo: string, config: Omit<AutoRechargeConfig, 'updatedAt'>): boolean => {
      const clean = normalizeRegNo(regNo);
      if (!isValidIndianRegNo(clean)) {
        addToast('error', 'Invalid Vehicle Number', 'Please enter a valid vehicle registration number.');
        return false;
      }
      const updatedAt = nowFormatted();
      setState((prev) => {
        const exists = prev.vehicles.some((v) => v.regNo === clean);
        const vehicles = exists
          ? prev.vehicles.map((v) =>
              v.regNo === clean ? { ...v, autoRecharge: { ...config, updatedAt } } : v
            )
          : [{ ...generateDynamicVehicle(clean), autoRecharge: { ...config, updatedAt } }, ...prev.vehicles];
        return { ...prev, vehicles };
      });
      addToast(
        'success',
        config.enabled ? 'Auto-Recharge Activated' : 'Auto-Recharge Paused',
        config.enabled
          ? `Auto top-up of ₹${config.amount} via ${config.source} when ${clean} drops below ₹${config.threshold}.`
          : `Auto-recharge paused for ${clean}.`
      );
      return true;
    },
    [addToast]
  );

  const applyNewFastag = useCallback(
    (params: {
      regNo: string;
      applicantName: string;
      mobile: string;
      pan: string;
      vehicleClassCode: string;
      makeModel: string;
      address: string;
      paymentMethod: string;
    }) => {
      const clean = normalizeRegNo(params.regNo);
      if (!isValidIndianRegNo(clean)) {
        addToast('error', 'Invalid Vehicle Number', 'Enter a valid vehicle registration number.');
        return null;
      }
      const feeSpec =
        VEHICLE_CLASS_FEES.find((f) => f.code === params.vehicleClassCode) || VEHICLE_CLASS_FEES[0];
      const totalPaid = feeSpec.issuanceFee + feeSpec.securityDeposit + feeSpec.minBalance;
      const appId = `FTG-2026-${Math.floor(10000 + Math.random() * 89999)}`;

      const deliveryDate = new Date();
      deliveryDate.setDate(deliveryDate.getDate() + 5);
      const estimatedDelivery = deliveryDate.toLocaleDateString('en-IN', {
        day: '2-digit',
        month: 'short',
        year: 'numeric',
      });

      const application: FastagApplication = {
        applicationId: appId,
        regNo: clean,
        applicantName: params.applicantName.trim(),
        mobile: params.mobile.trim(),
        pan: params.pan.toUpperCase().trim(),
        accountMode,
        vehicleClassCode: feeSpec.code,
        makeModel: params.makeModel.trim() || 'Passenger Vehicle',
        address: params.address.trim(),
        totalPaid,
        statusStep: 1,
        courierName: 'BlueDart Express',
        trackingNumber: `BD${Math.floor(100000000 + Math.random() * 899999999)}IN`,
        createdAt: nowFormatted(),
        estimatedDelivery,
      };

      const txn: TransactionRecord = {
        id: makeTxnId(),
        utr: makeUtr(),
        type: 'FASTag Purchase',
        regNo: clean,
        amount: totalPaid,
        status: 'Success',
        method: params.paymentMethod,
        description: `New NETC FASTag Issuance (${feeSpec.code}) • App ID ${appId}`,
        timestamp: nowFormatted(),
      };

      const newVehicle: VehicleRecord = {
        ...generateDynamicVehicle(clean),
        ownerName: params.applicantName.trim(),
        mobile: params.mobile.trim(),
        issuerBank: 'HDFC Bank FASTag',
        vehicleClass: feeSpec.name,
        vehicleClassCode: feeSpec.code,
        makeModel: params.makeModel.trim() || 'Passenger Vehicle',
        walletBalance: feeSpec.minBalance,
        securityDeposit: feeSpec.securityDeposit,
        tagStatus: 'Pending KYV',
        kycStatus: 'Full KYC',
        kyvCompleted: false,
      };

      setState((prev) => ({
        ...prev,
        applications: [application, ...prev.applications],
        vehicles: [newVehicle, ...prev.vehicles.filter((v) => v.regNo !== clean)],
        transactions: [txn, ...prev.transactions],
      }));

      setSelectedRegNo(clean);
      setActiveReceipt(txn);
      addToast('success', 'FASTag Application Submitted!', `Application ID ${appId} created. Track dispatch anytime.`);
      return { application, transaction: txn };
    },
    [accountMode, addToast]
  );

  const activateAnnualPass = useCallback(
    (regNo: string, paymentMethod: string): TransactionRecord | null => {
      const clean = normalizeRegNo(regNo);
      if (!isValidIndianRegNo(clean)) {
        addToast('error', 'Invalid Vehicle Number', 'Please enter a valid private Car/Jeep/Van number.');
        return null;
      }

      const existing = state.vehicles.find((v) => v.regNo === clean);
      if (existing && existing.vehicleClassCode !== 'VC4') {
        addToast('error', 'Not Eligible', 'NHAI Annual Pass is only eligible for Class 4 Private Car/Jeep/Van.');
        return null;
      }
      if (existing?.annualPass.active) {
        addToast('info', 'Already Active', `Annual Pass (${existing.annualPass.passId}) is already active for ${clean}.`);
        return null;
      }

      const passId = `NHAI-AP-2026-${Math.floor(10000 + Math.random() * 89999)}`;
      const validDate = new Date();
      validDate.setFullYear(validDate.getFullYear() + 1);
      const validUntil = validDate.toLocaleDateString('en-IN', {
        day: '2-digit',
        month: 'short',
        year: 'numeric',
      });
      const activatedOn = new Date().toLocaleDateString('en-IN', {
        day: '2-digit',
        month: 'short',
        year: 'numeric',
      });

      const txn: TransactionRecord = {
        id: makeTxnId(),
        utr: makeUtr(),
        type: 'Annual Pass',
        regNo: clean,
        amount: 3000,
        status: 'Success',
        method: paymentMethod,
        description: `NHAI Annual Pass Activated (200 Toll Crossings) • ${passId}`,
        timestamp: nowFormatted(),
      };

      setState((prev) => {
        const hasV = prev.vehicles.some((v) => v.regNo === clean);
        const vehicles = hasV
          ? prev.vehicles.map((v) =>
              v.regNo === clean
                ? {
                    ...v,
                    annualPass: {
                      active: true,
                      activatedOn,
                      validUntil,
                      tripsTotal: 200,
                      tripsRemaining: 200,
                      passId,
                    },
                  }
                : v
            )
          : [
              {
                ...generateDynamicVehicle(clean),
                annualPass: {
                  active: true,
                  activatedOn,
                  validUntil,
                  tripsTotal: 200,
                  tripsRemaining: 200,
                  passId,
                },
              },
              ...prev.vehicles,
            ];
        return {
          ...prev,
          vehicles,
          transactions: [txn, ...prev.transactions],
        };
      });

      setActiveReceipt(txn);
      addToast('success', 'Annual Pass Activated!', `200 toll crossings enabled for ${clean} until ${validUntil}.`);
      return txn;
    },
    [state.vehicles, addToast]
  );

  const completeVideoKyc = useCallback(
    (regNo: string, pan: string, maskedAadhaar: string): boolean => {
      const clean = normalizeRegNo(regNo);
      if (!isValidIndianRegNo(clean)) {
        addToast('error', 'Invalid Vehicle Number', 'Enter a valid registration number.');
        return false;
      }
      if (!/^[A-Z]{5}[0-9]{4}[A-Z]$/.test(pan.toUpperCase().trim())) {
        addToast('error', 'Invalid PAN Format', 'PAN must be 10 characters (e.g. ABCDE1234F).');
        return false;
      }
      if (maskedAadhaar.replace(/\s/g, '').length < 4) {
        addToast('error', 'Invalid Aadhaar', 'Please provide the last 4 digits of your Masked Aadhaar.');
        return false;
      }

      setState((prev) => {
        const exists = prev.vehicles.some((v) => v.regNo === clean);
        const vehicles = exists
          ? prev.vehicles.map((v) =>
              v.regNo === clean
                ? {
                    ...v,
                    kycStatus: 'Full KYC' as const,
                    tagStatus: v.walletBalance < 200 ? ('Low Balance' as const) : ('Active' as const),
                  }
                : v
            )
          : [
              {
                ...generateDynamicVehicle(clean),
                kycStatus: 'Full KYC' as const,
                tagStatus: 'Active' as const,
              },
              ...prev.vehicles,
            ];
        return { ...prev, vehicles };
      });

      addToast('success', 'Full V-KYC Completed!', `${clean} FASTag wallet is now Full KYC verified and unblocked.`);
      return true;
    },
    [addToast]
  );

  const completeKyvActivation = useCallback(
    (regNo: string): boolean => {
      const clean = normalizeRegNo(regNo);
      if (!isValidIndianRegNo(clean)) {
        addToast('error', 'Invalid Vehicle Number', 'Enter a valid registration number.');
        return false;
      }
      setState((prev) => ({
        ...prev,
        vehicles: prev.vehicles.map((v) =>
          v.regNo === clean
            ? {
                ...v,
                kyvCompleted: true,
                tagStatus: v.kycStatus === 'Pending' ? 'KYC Pending' : 'Active',
              }
            : v
        ),
        applications: prev.applications.map((a) =>
          a.regNo === clean ? { ...a, statusStep: 4 } : a
        ),
      }));
      addToast('success', 'KYV Activated!', `FASTag for ${clean} is verified on windscreen and ready for toll plazas.`);
      return true;
    },
    [addToast]
  );

  const payChallan = useCallback(
    (challanId: string, method: string): TransactionRecord | null => {
      const target = state.challans.find((c) => c.id === challanId);
      if (!target || target.status === 'Paid') return null;

      const txn: TransactionRecord = {
        id: makeTxnId(),
        utr: makeUtr(),
        type: 'Challan Payment',
        regNo: target.regNo,
        amount: target.amount,
        status: 'Success',
        method,
        description: `E-Challan Settlement #${target.id} (${target.violation.slice(0, 32)}...)`,
        timestamp: nowFormatted(),
      };

      setState((prev) => ({
        ...prev,
        challans: prev.challans.map((c) =>
          c.id === challanId
            ? { ...c, status: 'Paid', paidAt: nowFormatted(), txnId: txn.id }
            : c
        ),
        transactions: [txn, ...prev.transactions],
      }));

      setActiveReceipt(txn);
      addToast('success', 'E-Challan Paid!', `Challan #${target.id} settled for ₹${target.amount}.`);
      return txn;
    },
    [state.challans, addToast]
  );

  const bookParking = useCallback(
    (params: {
      locationId: string;
      regNo: string;
      date: string;
      entryTime: string;
      durationHours: number;
      paymentMode: 'FASTag Wallet' | 'UPI';
    }) => {
      const clean = normalizeRegNo(params.regNo);
      if (!isValidIndianRegNo(clean)) {
        addToast('error', 'Invalid Vehicle Number', 'Please enter a valid vehicle registration number.');
        return null;
      }
      const loc = state.parkingLocations.find((l) => l.id === params.locationId);
      if (!loc || loc.availableSlots <= 0) {
        addToast('error', 'No Slots Available', 'Selected parking location is full.');
        return null;
      }

      const amount = loc.ratePerHour * params.durationHours;
      const existingVehicle = state.vehicles.find((v) => v.regNo === clean);

      if (params.paymentMode === 'FASTag Wallet') {
        if (!existingVehicle || existingVehicle.walletBalance < amount) {
          addToast(
            'error',
            'Insufficient FASTag Balance',
            `Wallet balance is below ₹${amount}. Recharge FASTag or pay via UPI.`
          );
          return null;
        }
      }

      const bookingId = `PKP-${Math.floor(100000 + Math.random() * 899999)}`;
      const levels = ['B1', 'B2', 'L1', 'L2'];
      const slotCode = `${levels[Math.floor(Math.random() * levels.length)]}-${Math.floor(10 + Math.random() * 89)}`;

      const booking: ParkingBooking = {
        bookingId,
        locationId: loc.id,
        locationName: loc.name,
        city: loc.city,
        regNo: clean,
        date: params.date,
        entryTime: params.entryTime,
        durationHours: params.durationHours,
        slotCode,
        amount,
        paymentMode: params.paymentMode,
        status: 'Confirmed',
        createdAt: nowFormatted(),
      };

      const txn: TransactionRecord = {
        id: makeTxnId(),
        utr: makeUtr(),
        type: 'Parking Booking',
        regNo: clean,
        amount,
        status: 'Success',
        method: params.paymentMode,
        description: `Smart Parking • ${loc.name} (Slot ${slotCode}, ${params.durationHours}h)`,
        timestamp: nowFormatted(),
      };

      setState((prev) => ({
        ...prev,
        parkingLocations: prev.parkingLocations.map((l) =>
          l.id === loc.id ? { ...l, availableSlots: Math.max(0, l.availableSlots - 1) } : l
        ),
        vehicles:
          params.paymentMode === 'FASTag Wallet'
            ? prev.vehicles.map((v) =>
                v.regNo === clean ? { ...v, walletBalance: v.walletBalance - amount } : v
              )
            : prev.vehicles,
        parkingBookings: [booking, ...prev.parkingBookings],
        transactions: [txn, ...prev.transactions],
      }));

      setActiveReceipt(txn);
      addToast('success', 'Parking Slot Reserved!', `Slot ${slotCode} at ${loc.name} confirmed (${bookingId}).`);
      return { booking, transaction: txn };
    },
    [state.parkingLocations, state.vehicles, addToast]
  );

  const bookCarService = useCallback(
    (params: {
      serviceType: ServiceBooking['serviceType'];
      regNo: string;
      customerName: string;
      mobile: string;
      details: string;
      scheduledDate: string;
      amount: number;
    }): ServiceBooking => {
      const clean = normalizeRegNo(params.regNo || selectedRegNo);
      const booking: ServiceBooking = {
        id: `SRV-${Math.floor(10000 + Math.random() * 89999)}`,
        serviceType: params.serviceType,
        regNo: clean,
        customerName: params.customerName.trim(),
        mobile: params.mobile.trim(),
        details: params.details,
        scheduledDate: params.scheduledDate,
        amount: params.amount,
        status: 'Confirmed',
        createdAt: nowFormatted(),
      };

      setState((prev) => ({
        ...prev,
        serviceBookings: [booking, ...prev.serviceBookings],
      }));
      addToast('success', `${params.serviceType} Booked!`, `Reference #${booking.id} confirmed for ${clean}.`);
      return booking;
    },
    [selectedRegNo, addToast]
  );

  const submitGrievance = useCallback(
    (params: {
      regNo: string;
      mobile: string;
      category: string;
      tollPlaza?: string;
      description: string;
    }): GrievanceTicket => {
      const ticket: GrievanceTicket = {
        ticketId: `GRV-2026-${Math.floor(10000 + Math.random() * 89999)}`,
        regNo: normalizeRegNo(params.regNo),
        mobile: params.mobile.trim(),
        category: params.category,
        tollPlaza: params.tollPlaza?.trim(),
        description: params.description.trim(),
        status: 'Open',
        createdAt: nowFormatted(),
      };
      setState((prev) => ({
        ...prev,
        grievances: [ticket, ...prev.grievances],
      }));
      addToast('success', 'Grievance Ticket Raised', `Ticket #${ticket.ticketId} logged. Expected resolution: T+3 working days.`);
      return ticket;
    },
    [addToast]
  );

  const submitBusinessLead = useCallback(
    (params: Omit<BusinessLead, 'leadId' | 'createdAt'>): BusinessLead => {
      const lead: BusinessLead = {
        ...params,
        leadId: `B2B-${Math.floor(10000 + Math.random() * 89999)}`,
        createdAt: nowFormatted(),
      };
      setState((prev) => ({
        ...prev,
        businessLeads: [lead, ...prev.businessLeads],
      }));
      addToast('success', 'Enterprise Inquiry Submitted', `Reference #${lead.leadId}. Our solutions team will contact you within 4 hours.`);
      return lead;
    },
    [addToast]
  );

  const loginSession = useCallback(
    (identifier: string) => {
      const cleanId = identifier.trim();
      const mobile = /^\d{10}$/.test(cleanId) ? cleanId : '9876543210';
      setState((prev) => ({
        ...prev,
        session: {
          isLoggedIn: true,
          mobile,
          name: 'Rohit Sharma',
          email: 'rohit.sharma@example.in',
          walletId: `HDFCFT${mobile}`,
        },
      }));
      addToast('success', 'Logged in to Customer Portal', `Welcome back! Wallet ID HDFCFT${mobile} is active.`);
    },
    [addToast]
  );

  const logoutSession = useCallback(() => {
    setState((prev) => ({
      ...prev,
      session: DEFAULT_SESSION,
    }));
    addToast('info', 'Logged Out', 'You have safely signed out of the FASTag Customer Portal.');
  }, [addToast]);

  const jumpToFastagTab = useCallback((tab: FastagHubTab, regNo?: string) => {
    if (regNo) setSelectedRegNo(normalizeRegNo(regNo));
    setActiveFastagTab(tab);
    const el = document.getElementById('fastag-hub');
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }, []);

  const jumpToServiceTab = useCallback((tab: ServiceHubTab, regNo?: string) => {
    if (regNo) setSelectedRegNo(normalizeRegNo(regNo));
    setActiveServiceTab(tab);
    const el = document.getElementById('vehicle-services');
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }, []);

  const resetDemoData = useCallback(() => {
    localStorage.removeItem(STORAGE_KEY);
    setState({
      vehicles: INITIAL_VEHICLES,
      challans: INITIAL_CHALLANS,
      transactions: INITIAL_TRANSACTIONS,
      applications: INITIAL_APPLICATIONS,
      parkingLocations: PARKING_LOCATIONS,
      parkingBookings: [],
      serviceBookings: [],
      grievances: [],
      businessLeads: [],
      session: DEFAULT_SESSION,
    });
    addToast('info', 'Demo Data Reset', 'All wallets, challans, and bookings have been restored to initial defaults.');
  }, [addToast]);

  return (
    <AppContext.Provider
      value={{
        accountMode,
        setAccountMode,
        vehicles: state.vehicles,
        challans: state.challans,
        transactions: state.transactions,
        applications: state.applications,
        parkingLocations: state.parkingLocations,
        parkingBookings: state.parkingBookings,
        serviceBookings: state.serviceBookings,
        grievances: state.grievances,
        businessLeads: state.businessLeads,
        session: state.session,
        toasts,
        activeFastagTab,
        setActiveFastagTab,
        activeServiceTab,
        setActiveServiceTab,
        selectedRegNo,
        setSelectedRegNo,
        isPortalOpen,
        setIsPortalOpen,
        activeReceipt,
        setActiveReceipt,
        addToast,
        removeToast,
        lookupOrCreateVehicle,
        getVehicleChallans,
        rechargeFastag,
        configureAutoRecharge,
        applyNewFastag,
        activateAnnualPass,
        completeVideoKyc,
        completeKyvActivation,
        payChallan,
        bookParking,
        bookCarService,
        submitGrievance,
        submitBusinessLead,
        loginSession,
        logoutSession,
        jumpToFastagTab,
        jumpToServiceTab,
        resetDemoData,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export function useApp(): AppContextValue {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used inside AppProvider');
  return ctx;
}
