export type AccountMode = 'retail' | 'corporate';

export type TagStatus = 'Active' | 'Low Balance' | 'KYC Pending' | 'Blocked' | 'Pending KYV';

export interface AutoRechargeConfig {
  enabled: boolean;
  threshold: number;
  amount: number;
  source: 'UPI Autopay' | 'HDFC Bank Account' | 'Credit/Debit Card';
  updatedAt: string;
}

export interface AnnualPassInfo {
  active: boolean;
  activatedOn?: string;
  validUntil?: string;
  tripsTotal: number;
  tripsRemaining: number;
  passId?: string;
}

export interface VehicleRecord {
  regNo: string;
  ownerName: string;
  mobile: string;
  walletId: string;
  tagId: string;
  issuerBank: string;
  vehicleClass: string;
  vehicleClassCode: string;
  makeModel: string;
  fuelType: 'Petrol' | 'Diesel' | 'Electric' | 'CNG' | 'Hybrid';
  rtoOffice: string;
  registrationDate: string;
  insuranceExpiry: string;
  puccExpiry: string;
  fitnessValidUpto: string;
  walletBalance: number;
  securityDeposit: number;
  tagStatus: TagStatus;
  kycStatus: 'Full KYC' | 'Min KYC' | 'Pending';
  kyvCompleted: boolean;
  autoRecharge: AutoRechargeConfig;
  annualPass: AnnualPassInfo;
}

export interface TransactionRecord {
  id: string;
  utr: string;
  type: 'Recharge' | 'Toll Deduction' | 'Challan Payment' | 'FASTag Purchase' | 'Annual Pass' | 'Parking Booking' | 'Car Service';
  regNo: string;
  amount: number;
  status: 'Success' | 'Pending' | 'Failed';
  method: string;
  description: string;
  timestamp: string;
}

export interface ChallanRecord {
  id: string;
  regNo: string;
  violation: string;
  location: string;
  date: string;
  amount: number;
  status: 'Pending' | 'Paid';
  courtStatus: 'Online Payable' | 'Virtual Court';
  paidAt?: string;
  txnId?: string;
}

export interface FastagApplication {
  applicationId: string;
  regNo: string;
  applicantName: string;
  mobile: string;
  pan: string;
  accountMode: AccountMode;
  vehicleClassCode: string;
  makeModel: string;
  address: string;
  totalPaid: number;
  statusStep: number; // 0: Verified, 1: Printed & Encoded, 2: Dispatched, 3: Out for Delivery, 4: Delivered
  courierName: string;
  trackingNumber: string;
  createdAt: string;
  estimatedDelivery: string;
}

export interface ParkingLocation {
  id: string;
  name: string;
  city: string;
  type: 'Mall' | 'Airport' | 'Corporate Park' | 'Metro Station' | 'Hospital';
  totalSlots: number;
  availableSlots: number;
  ratePerHour: number;
  fastagEnabled: boolean;
  evCharging: boolean;
  valetAvailable: boolean;
  rating: number;
}

export interface ParkingBooking {
  bookingId: string;
  locationId: string;
  locationName: string;
  city: string;
  regNo: string;
  date: string;
  entryTime: string;
  durationHours: number;
  slotCode: string;
  amount: number;
  paymentMode: 'FASTag Wallet' | 'UPI';
  status: 'Confirmed' | 'Checked In' | 'Completed';
  createdAt: string;
}

export interface ServiceBooking {
  id: string;
  serviceType: 'Car Wash' | 'Valet' | 'Insurance Renewal' | 'Car Loan Inquiry';
  regNo: string;
  customerName: string;
  mobile: string;
  details: string;
  scheduledDate: string;
  amount: number;
  status: 'Confirmed' | 'Scheduled';
  createdAt: string;
}

export interface GrievanceTicket {
  ticketId: string;
  regNo: string;
  mobile: string;
  category: string;
  tollPlaza?: string;
  description: string;
  status: 'Open' | 'Under Review' | 'Resolved';
  createdAt: string;
}

export interface BusinessLead {
  leadId: string;
  companyName: string;
  contactName: string;
  email: string;
  phone: string;
  segment: 'Corporates' | 'Societies' | 'Parking owners' | 'Malls/Hotels';
  solution: string;
  slotsCount: string;
  createdAt: string;
}

export interface UserSession {
  isLoggedIn: boolean;
  mobile: string;
  name: string;
  email: string;
  walletId: string;
}

export interface ToastMessage {
  id: string;
  type: 'success' | 'error' | 'info' | 'warning';
  title: string;
  message: string;
}
