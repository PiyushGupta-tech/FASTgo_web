import {
  VehicleRecord,
  TransactionRecord,
  ChallanRecord,
  FastagApplication,
  ParkingLocation,
} from '../types';

export const ISSUER_BANKS = [
  'HDFC Bank FASTag',
  'ICICI Bank FASTag',
  'SBI FASTag',
  'Axis Bank FASTag',
  'IDFC FIRST Bank FASTag',
  'Kotak Mahindra Bank FASTag',
  'Airtel Payments Bank FASTag',
  'IndusInd Bank FASTag',
  'Federal Bank FASTag',
  'NHAI IHMCL FASTag',
];

export interface VehicleClassFee {
  code: string;
  name: string;
  examples: string;
  tagColor: string;
  colorHex: string;
  issuanceFee: number;
  securityDeposit: number;
  minBalance: number;
  onlineEligible: boolean;
}

export const VEHICLE_CLASS_FEES: VehicleClassFee[] = [
  {
    code: 'VC4',
    name: 'Car / Jeep / Van',
    examples: 'Hatchback, Sedan, SUV, MUV (Private & Taxi)',
    tagColor: 'Violet',
    colorHex: '#7C3AED',
    issuanceFee: 100,
    securityDeposit: 200,
    minBalance: 200,
    onlineEligible: true,
  },
  {
    code: 'VC20',
    name: 'Small Commercial (Pick-up)',
    examples: 'Tata Ace, Maruti Super Carry, Mahindra Maximo',
    tagColor: 'Orange',
    colorHex: '#EA580C',
    issuanceFee: 100,
    securityDeposit: 200,
    minBalance: 200,
    onlineEligible: true,
  },
  {
    code: 'VC5',
    name: 'Light Commercial Vehicle (LCV)',
    examples: 'Mini-Bus, Tempo Traveller, 2-Axle LCV',
    tagColor: 'Orange',
    colorHex: '#F97316',
    issuanceFee: 100,
    securityDeposit: 300,
    minBalance: 250,
    onlineEligible: false,
  },
  {
    code: 'VC6',
    name: '3-Axle Commercial Vehicle',
    examples: '3-Axle Trucks & Heavy Buses',
    tagColor: 'Yellow',
    colorHex: '#CA8A04',
    issuanceFee: 100,
    securityDeposit: 400,
    minBalance: 300,
    onlineEligible: false,
  },
  {
    code: 'VC7',
    name: '2-Axle Bus / Truck',
    examples: 'Standard Interstate Bus, 2-Axle Truck',
    tagColor: 'Green',
    colorHex: '#16A34A',
    issuanceFee: 100,
    securityDeposit: 400,
    minBalance: 300,
    onlineEligible: false,
  },
  {
    code: 'VC12',
    name: '4 to 6 Axle Heavy Vehicle',
    examples: 'Multi-Axle Trailers & Container Trucks',
    tagColor: 'Pink',
    colorHex: '#DB2777',
    issuanceFee: 100,
    securityDeposit: 500,
    minBalance: 400,
    onlineEligible: false,
  },
  {
    code: 'VC15',
    name: '7 or More Axle / Earth Moving',
    examples: 'Oversized Machinery, Cranes, Heavy Haulage',
    tagColor: 'Sky Blue',
    colorHex: '#0284C7',
    issuanceFee: 100,
    securityDeposit: 500,
    minBalance: 500,
    onlineEligible: false,
  },
];

export const INITIAL_VEHICLES: VehicleRecord[] = [
  {
    regNo: 'MH12DE1433',
    ownerName: 'R****T S****A',
    mobile: '9876543210',
    walletId: 'HDFCFT9876543210',
    tagId: '34161FA820328EE802001433',
    issuerBank: 'HDFC Bank FASTag',
    vehicleClass: 'Car / Jeep / Van',
    vehicleClassCode: 'VC4',
    makeModel: 'Hyundai Creta SX(O) IVT',
    fuelType: 'Petrol',
    rtoOffice: 'Pune RTO, Maharashtra',
    registrationDate: '14 Mar 2023',
    insuranceExpiry: '12 Mar 2027',
    puccExpiry: '18 Jan 2027',
    fitnessValidUpto: '13 Mar 2038',
    walletBalance: 1245,
    securityDeposit: 200,
    tagStatus: 'Active',
    kycStatus: 'Full KYC',
    kyvCompleted: true,
    autoRecharge: {
      enabled: true,
      threshold: 250,
      amount: 1000,
      source: 'UPI Autopay',
      updatedAt: '01 Dec 2026',
    },
    annualPass: {
      active: false,
      tripsTotal: 200,
      tripsRemaining: 0,
    },
  },
  {
    regNo: 'DL01CA9821',
    ownerName: 'A****A V***A',
    mobile: '9876543210',
    walletId: 'HDFCFT9876543210',
    tagId: '34161FA820328EE802009821',
    issuerBank: 'HDFC Bank FASTag',
    vehicleClass: 'Car / Jeep / Van',
    vehicleClassCode: 'VC4',
    makeModel: 'Tata Nexon EV Empowered+',
    fuelType: 'Electric',
    rtoOffice: 'Mall Road RTO, New Delhi',
    registrationDate: '22 Aug 2024',
    insuranceExpiry: '20 Aug 2027',
    puccExpiry: 'Not Applicable (EV)',
    fitnessValidUpto: '21 Aug 2039',
    walletBalance: 140,
    securityDeposit: 200,
    tagStatus: 'Low Balance',
    kycStatus: 'Full KYC',
    kyvCompleted: true,
    autoRecharge: {
      enabled: false,
      threshold: 200,
      amount: 500,
      source: 'HDFC Bank Account',
      updatedAt: '15 Nov 2026',
    },
    annualPass: {
      active: true,
      activatedOn: '10 Nov 2026',
      validUntil: '09 Nov 2027',
      tripsTotal: 200,
      tripsRemaining: 184,
      passId: 'NHAI-AP-2026-88412',
    },
  },
  {
    regNo: 'KA05MJ4410',
    ownerName: 'V****M K****R',
    mobile: '9876543210',
    walletId: 'HDFCFT9876543210',
    tagId: '34161FA820328EE802004410',
    issuerBank: 'HDFC Bank FASTag',
    vehicleClass: 'Car / Jeep / Van',
    vehicleClassCode: 'VC4',
    makeModel: 'Maruti Suzuki Grand Vitara Alpha',
    fuelType: 'Hybrid',
    rtoOffice: 'Jayanagar RTO, Bengaluru',
    registrationDate: '05 Jan 2022',
    insuranceExpiry: '04 Jan 2027',
    puccExpiry: '20 Dec 2026',
    fitnessValidUpto: '04 Jan 2037',
    walletBalance: 480,
    securityDeposit: 200,
    tagStatus: 'KYC Pending',
    kycStatus: 'Pending',
    kyvCompleted: false,
    autoRecharge: {
      enabled: false,
      threshold: 200,
      amount: 500,
      source: 'UPI Autopay',
      updatedAt: '10 Oct 2026',
    },
    annualPass: {
      active: false,
      tripsTotal: 200,
      tripsRemaining: 0,
    },
  },
];

export const INITIAL_CHALLANS: ChallanRecord[] = [
  {
    id: 'MH1220260089412',
    regNo: 'MH12DE1433',
    violation: 'Overspeeding on Expressway (112 km/h in 100 km/h zone)',
    location: 'Mumbai-Pune Expressway, Khalapur',
    date: '19 Nov 2026',
    amount: 1000,
    status: 'Pending',
    courtStatus: 'Online Payable',
  },
  {
    id: 'MH1220260071204',
    regNo: 'MH12DE1433',
    violation: 'Improper Parking in No-Parking Zone',
    location: 'FC Road, Pune',
    date: '04 Oct 2026',
    amount: 500,
    status: 'Pending',
    courtStatus: 'Online Payable',
  },
  {
    id: 'DL0120260054198',
    regNo: 'DL01CA9821',
    violation: 'Red Light Jumping (ANPR Camera Capture)',
    location: 'Ring Road, AIIMS Crossing, New Delhi',
    date: '27 Nov 2026',
    amount: 1000,
    status: 'Pending',
    courtStatus: 'Virtual Court',
  },
  {
    id: 'KA0520260033811',
    regNo: 'KA05MJ4410',
    violation: 'Seatbelt Violation (Driver)',
    location: 'Outer Ring Road, Bellandur, Bengaluru',
    date: '12 Nov 2026',
    amount: 500,
    status: 'Pending',
    courtStatus: 'Online Payable',
  },
];

export const INITIAL_TRANSACTIONS: TransactionRecord[] = [
  {
    id: 'TXN202612018412',
    utr: 'UPI633519084120',
    type: 'Recharge',
    regNo: 'MH12DE1433',
    amount: 1000,
    status: 'Success',
    method: 'UPI (GPay / QR)',
    description: 'FASTag Wallet Quick Recharge',
    timestamp: '01 Dec 2026, 09:42 AM',
  },
  {
    id: 'TXN202611294511',
    utr: 'NETC9004128811',
    type: 'Toll Deduction',
    regNo: 'MH12DE1433',
    amount: 165,
    status: 'Success',
    method: 'NETC RFID Auto-Debit',
    description: 'Khalapur Toll Plaza (Mumbai-Pune Exp)',
    timestamp: '29 Nov 2026, 06:18 PM',
  },
  {
    id: 'TXN202611102209',
    utr: 'UPI631490822091',
    type: 'Annual Pass',
    regNo: 'DL01CA9821',
    amount: 3000,
    status: 'Success',
    method: 'HDFC NetBanking',
    description: 'NHAI Annual Pass Activation (200 Crossings)',
    timestamp: '10 Nov 2026, 11:05 AM',
  },
];

export const INITIAL_APPLICATIONS: FastagApplication[] = [
  {
    applicationId: 'FTG-2026-84920',
    regNo: 'MH14JK7721',
    applicantName: 'Rohit Sharma',
    mobile: '9876543210',
    pan: 'ABCDE1234F',
    accountMode: 'retail',
    vehicleClassCode: 'VC4',
    makeModel: 'Mahindra XUV700 AX7',
    address: 'Baner Road, Pune, Maharashtra - 411045',
    totalPaid: 500,
    statusStep: 2,
    courierName: 'BlueDart Express',
    trackingNumber: 'BD784512098IN',
    createdAt: '28 Nov 2026',
    estimatedDelivery: '05 Dec 2026',
  },
];

export const PARKING_LOCATIONS: ParkingLocation[] = [
  {
    id: 'pk-1',
    name: 'Phoenix Marketcity Mall Parking',
    city: 'Mumbai',
    type: 'Mall',
    totalSlots: 1200,
    availableSlots: 148,
    ratePerHour: 60,
    fastagEnabled: true,
    evCharging: true,
    valetAvailable: true,
    rating: 4.8,
  },
  {
    id: 'pk-2',
    name: 'DLF CyberHub Multi-Level Parking',
    city: 'Gurugram',
    type: 'Corporate Park',
    totalSlots: 2400,
    availableSlots: 312,
    ratePerHour: 50,
    fastagEnabled: true,
    evCharging: true,
    valetAvailable: true,
    rating: 4.7,
  },
  {
    id: 'pk-3',
    name: 'Select CITYWALK Saket Parking',
    city: 'New Delhi',
    type: 'Mall',
    totalSlots: 950,
    availableSlots: 64,
    ratePerHour: 80,
    fastagEnabled: true,
    evCharging: false,
    valetAvailable: true,
    rating: 4.6,
  },
  {
    id: 'pk-4',
    name: 'Kempegowda Intl Airport T2 Smart Park',
    city: 'Bengaluru',
    type: 'Airport',
    totalSlots: 3200,
    availableSlots: 520,
    ratePerHour: 100,
    fastagEnabled: true,
    evCharging: true,
    valetAvailable: true,
    rating: 4.9,
  },
  {
    id: 'pk-5',
    name: 'Ambience Mall Smart Parking',
    city: 'Gurugram',
    type: 'Mall',
    totalSlots: 1800,
    availableSlots: 205,
    ratePerHour: 50,
    fastagEnabled: true,
    evCharging: true,
    valetAvailable: false,
    rating: 4.5,
  },
  {
    id: 'pk-6',
    name: 'Hiranandani Business Park Powai',
    city: 'Mumbai',
    type: 'Corporate Park',
    totalSlots: 1100,
    availableSlots: 92,
    ratePerHour: 40,
    fastagEnabled: true,
    evCharging: true,
    valetAvailable: false,
    rating: 4.7,
  },
];

export const FAQ_ITEMS = [
  {
    category: 'General',
    q: 'What is NETC FASTag and how does it work?',
    a: 'NETC FASTag is a reloadable RFID sticker affixed to your vehicle windscreen. When you pass through any FASTag-enabled toll plaza, mall, or smart parking barrier, the scanner reads the tag instantly and deducts the fee directly from your linked prepaid FASTag wallet—no cash or waiting required.',
  },
  {
    category: 'General',
    q: 'What is the validity of my FASTag?',
    a: 'Every NETC FASTag has a standard validity of 5 years. On expiry, the tag is auto-renewed for the next 5 years in the system and communicated to your registered mobile number and email.',
  },
  {
    category: 'Recharge & Balance',
    q: 'Does my FASTag wallet balance expire? Is there a minimum balance?',
    a: 'No, your FASTag wallet balance never expires. There is no mandatory minimum balance; however, if sufficient wallet balance is not available during a toll crossing, the amount is deducted from your refundable security deposit, and your tag may enter Low Balance / Blacklist status until recharged.',
  },
  {
    category: 'Recharge & Balance',
    q: 'How can I check my FASTag wallet balance quickly?',
    a: 'You can check your balance instantly right here on Fastgo using your Vehicle Registration Number, log in to the Customer Portal via OTP, use any UPI app, or give a missed call to 720-805-3999 from your registered mobile number to receive an instant SMS.',
  },
  {
    category: 'KYC & Activation',
    q: 'My FASTag is Blocked / Frozen due to Non-KYC. How do I unblock it?',
    a: 'You can complete instant Online Video-KYC (V-KYC) right here in the "Track & KYC" tab using your PAN Card and Masked Aadhaar (first 8 digits redacted). Once submitted, your wallet is upgraded to Full KYC and unblocked immediately in our portal (standard bank TAT is up to 3 working days).',
  },
  {
    category: 'KYC & Activation',
    q: 'What is KYV (Know Your Vehicle) activation?',
    a: 'As per NHAI guidelines, newly issued FASTags must be activated by completing KYV—confirming that the FASTag is properly affixed to the vehicle windscreen matching the uploaded RC. You can complete KYV online in under 2 minutes from the Track & KYC section.',
  },
  {
    category: 'Annual Pass',
    q: 'How does the ₹3,000 NHAI Annual Pass work?',
    a: 'Eligible private non-commercial vehicles (Class 4: Car/Jeep/Van) with an active, Full-KYC FASTag can activate the Annual Pass for ₹3,000, granting up to 200 toll crossings or 1 year validity (whichever comes first) across NHAI National Highway fee plazas.',
  },
  {
    category: 'Migration & Closure',
    q: 'Can I transfer my existing Paytm or other bank FASTag to HDFC Bank?',
    a: 'No, FASTag and wallet balance cannot be transferred directly between banks. You must close your existing FASTag with your old issuer bank (your remaining balance & security deposit are refunded to your source bank account) and apply for a fresh FASTag here.',
  },
  {
    category: 'Business',
    q: 'Can I apply online for commercial / heavy vehicles?',
    a: 'Online paperless applications are supported for Vehicle Class 4 (Car/Jeep/Van) and Vehicle Class 20 (Small Pick-up trucks like Tata Ace). For heavy commercial vehicles (Trucks, Buses, Cranes) or Corporate Fleets (10+ tags), switch to Corporate mode or contact our Business desk.',
  },
];

export const CLIENT_NAMES = [
  'Airtel',
  'Accenture',
  'PhonePe',
  'DLF',
  'TCS',
  'BookMyShow',
  'Hiranandani',
  'Select CITYWALK',
  'Wipro',
  'Ambience Mall',
  'CRED',
  'ACKO',
  'CarDekho',
  'Brookfield',
  'Phoenix Malls',
];

const STATE_RTO_MAP: Record<string, string> = {
  MH: 'Maharashtra RTO',
  DL: 'Delhi Transport Dept RTO',
  KA: 'Karnataka RTO',
  HR: 'Haryana Gurugram RTO',
  UP: 'Uttar Pradesh Noida RTO',
  GJ: 'Gujarat Ahmedabad RTO',
  TN: 'Tamil Nadu Chennai RTO',
  TS: 'Telangana Hyderabad RTO',
  RJ: 'Rajasthan Jaipur RTO',
  WB: 'West Bengal Kolkata RTO',
  PB: 'Punjab Chandigarh RTO',
  KL: 'Kerala Kochi RTO',
  MP: 'Madhya Pradesh Indore RTO',
};

const SAMPLE_MODELS = [
  'Hyundai Creta SX',
  'Maruti Suzuki Brezza ZXi+',
  'Tata Punch Creative',
  'Kia Seltos HTX',
  'Honda City ZX',
  'Mahindra Scorpio-N Z8',
  'Toyota Innova Hycross',
  'Skoda Kushaq Style',
];

export function normalizeRegNo(input: string): string {
  return input.toUpperCase().replace(/[^A-Z0-9]/g, '');
}

export function isValidIndianRegNo(regNo: string): boolean {
  const clean = normalizeRegNo(regNo);
  return /^[A-Z]{2}[0-9]{1,2}[A-Z]{0,3}[0-9]{4}$/.test(clean);
}

export function generateDynamicVehicle(regNo: string): VehicleRecord {
  const clean = normalizeRegNo(regNo);
  const stateCode = clean.slice(0, 2);
  const seed = clean.split('').reduce((acc, ch) => acc + ch.charCodeAt(0), 0);
  const model = SAMPLE_MODELS[seed % SAMPLE_MODELS.length];
  const bank = ISSUER_BANKS[seed % 4];
  const balance = 250 + (seed % 15) * 85;
  const fuels: VehicleRecord['fuelType'][] = ['Petrol', 'Diesel', 'Electric', 'CNG', 'Hybrid'];
  const statuses: VehicleRecord['tagStatus'][] = ['Active', 'Active', 'Low Balance', 'KYC Pending'];
  const tagStatus = balance < 300 ? 'Low Balance' : statuses[seed % statuses.length];

  return {
    regNo: clean,
    ownerName: 'S****H P***L',
    mobile: '9876543210',
    walletId: `HDFCFT${clean.slice(-4)}9821`,
    tagId: `34161FA820328EE8${clean.slice(-4).padStart(8, '0')}`,
    issuerBank: bank,
    vehicleClass: 'Car / Jeep / Van',
    vehicleClassCode: 'VC4',
    makeModel: model,
    fuelType: fuels[seed % fuels.length],
    rtoOffice: STATE_RTO_MAP[stateCode] || `${stateCode} Regional Transport Office`,
    registrationDate: '18 Jun 2023',
    insuranceExpiry: '17 Jun 2027',
    puccExpiry: '15 Feb 2027',
    fitnessValidUpto: '17 Jun 2038',
    walletBalance: balance,
    securityDeposit: 200,
    tagStatus,
    kycStatus: tagStatus === 'KYC Pending' ? 'Pending' : 'Full KYC',
    kyvCompleted: tagStatus !== 'KYC Pending',
    autoRecharge: {
      enabled: false,
      threshold: 250,
      amount: 500,
      source: 'UPI Autopay',
      updatedAt: '03 Dec 2026',
    },
    annualPass: {
      active: false,
      tripsTotal: 200,
      tripsRemaining: 0,
    },
  };
}

export function generateDynamicChallan(regNo: string): ChallanRecord {
  const clean = normalizeRegNo(regNo);
  const seed = clean.split('').reduce((acc, ch) => acc + ch.charCodeAt(0), 0);
  const violations = [
    { v: 'Overspeeding on National Highway (Radar Capture)', loc: 'NH-48 Expressway', amt: 1000 },
    { v: 'Violation of Stop Line / Traffic Signal', loc: 'MG Road Junction', amt: 500 },
    { v: 'Improper Parking in No-Parking Zone', loc: 'City Centre Commercial Plaza', amt: 500 },
  ];
  const pick = violations[seed % violations.length];
  return {
    id: `${clean.slice(0, 4)}2026${String(100000 + (seed % 899999))}`,
    regNo: clean,
    violation: pick.v,
    location: pick.loc,
    date: '25 Nov 2026',
    amount: pick.amt,
    status: 'Pending',
    courtStatus: 'Online Payable',
  };
}
