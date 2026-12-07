import React, { useState, useEffect } from 'react';
import {
  Zap,
  PlusCircle,
  RefreshCw,
  Sparkles,
  Truck,
  ShieldCheck,
  QrCode,
  CreditCard,
  Landmark,
  CheckCircle2,
  Upload,
  Calculator,
  PackageCheck,
  Lock,
  ArrowRight,
  MessageCircle,
  AlertCircle,
} from 'lucide-react';
import { useApp, FastagHubTab } from '../context/AppContext';
import { ISSUER_BANKS, VEHICLE_CLASS_FEES, normalizeRegNo } from '../data/mockData';

export const FastagHub: React.FC = () => {
  const {
    accountMode,
    activeFastagTab,
    setActiveFastagTab,
    selectedRegNo,
    vehicles,
    applications,
    rechargeFastag,
    configureAutoRecharge,
    applyNewFastag,
    activateAnnualPass,
    completeVideoKyc,
    completeKyvActivation,
    addToast,
  } = useApp();

  // --- Quick Recharge State ---
  const [rcRegNo, setRcRegNo] = useState(selectedRegNo);
  const [rcBank, setRcBank] = useState(ISSUER_BANKS[0]);
  const [rcAmount, setRcAmount] = useState<number>(1000);
  const [rcMethod, setRcMethod] = useState<'UPI' | 'QR' | 'Card' | 'NetBanking'>('UPI');
  const [upiId, setUpiId] = useState('rohit@okhdfcbank');

  // --- Apply New FASTag State ---
  const [applyStep, setApplyStep] = useState<1 | 2 | 3>(1);
  const [applyName, setApplyName] = useState('');
  const [applyMobile, setApplyMobile] = useState('');
  const [applyPan, setApplyPan] = useState('');
  const [applyOtpSent, setApplyOtpSent] = useState(false);
  const [applyOtpCode, setApplyOtpCode] = useState('');
  const [applyGeneratedOtp, setApplyGeneratedOtp] = useState('');
  const [applyConsent, setApplyConsent] = useState(true);
  const [applyRegNo, setApplyRegNo] = useState('');
  const [applyClass, setApplyClass] = useState('VC4');
  const [applyModel, setApplyModel] = useState('');
  const [applyRcFile, setApplyRcFile] = useState<string>('');
  const [applyAddress, setApplyAddress] = useState('');
  const [applyPayMode, setApplyPayMode] = useState('UPI (GPay / PhonePe)');
  const [lastAppId, setLastAppId] = useState<string | null>(null);

  // --- Auto-Recharge State ---
  const [arRegNo, setArRegNo] = useState(selectedRegNo);
  const [arEnabled, setArEnabled] = useState(true);
  const [arThreshold, setArThreshold] = useState(250);
  const [arAmount, setArAmount] = useState(1000);
  const [arSource, setArSource] = useState<'UPI Autopay' | 'HDFC Bank Account' | 'Credit/Debit Card'>('UPI Autopay');

  // --- Annual Pass State ---
  const [apRegNo, setApRegNo] = useState(selectedRegNo);
  const [monthlyTrips, setMonthlyTrips] = useState(16);
  const [avgToll, setAvgToll] = useState(110);

  // --- Track Dispatch & KYV State ---
  const [trackQuery, setTrackQuery] = useState(applications[0]?.applicationId || 'FTG-2026-84920');
  const [kyvRegNo, setKyvRegNo] = useState(selectedRegNo);
  const [kyvPhotoName, setKyvPhotoName] = useState('');

  // --- Video-KYC & Unblock State ---
  const [kycRegNo, setKycRegNo] = useState('KA05MJ4410');
  const [kycPan, setKycPan] = useState('');
  const [kycAadhaarLast4, setKycAadhaarLast4] = useState('');
  const [kycAddrProof, setKycAddrProof] = useState('Masked Aadhaar (First 8 Digits Redacted)');

  useEffect(() => {
    setRcRegNo(selectedRegNo);
    setArRegNo(selectedRegNo);
    setApRegNo(selectedRegNo);
    setKyvRegNo(selectedRegNo);
  }, [selectedRegNo]);

  // Sync Auto-Recharge defaults when vehicle changes
  useEffect(() => {
    const v = vehicles.find((item) => item.regNo === normalizeRegNo(arRegNo));
    if (v) {
      setArEnabled(v.autoRecharge.enabled);
      setArThreshold(v.autoRecharge.threshold);
      setArAmount(v.autoRecharge.amount);
      setArSource(v.autoRecharge.source);
    }
  }, [arRegNo, vehicles]);

  const currentRcVehicle = vehicles.find((v) => v.regNo === normalizeRegNo(rcRegNo));
  const currentApVehicle = vehicles.find((v) => v.regNo === normalizeRegNo(apRegNo));
  const currentKycVehicle = vehicles.find((v) => v.regNo === normalizeRegNo(kycRegNo));

  const tabs: { id: FastagHubTab; label: string; icon: React.ComponentType<{ className?: string }> }[] = [
    { id: 'recharge', label: 'Top-up', icon: Zap },
    { id: 'apply', label: 'New Tag', icon: PlusCircle },
    { id: 'auto-recharge', label: 'Wallet Autopilot', icon: RefreshCw },
    { id: 'annual-pass', label: 'Annual Pass', icon: Sparkles },
    { id: 'track', label: 'Delivery Tracker', icon: Truck },
    { id: 'kyc', label: 'KYC Desk', icon: ShieldCheck },
  ];

  const handleRechargeSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const methodLabel =
      rcMethod === 'UPI'
        ? `UPI (${upiId || 'Instant UPI'})`
        : rcMethod === 'QR'
        ? 'UPI QR Code Scan'
        : rcMethod === 'Card'
        ? 'Credit / Debit Card'
        : 'NetBanking';
    rechargeFastag({
      regNo: rcRegNo,
      amount: rcAmount,
      method: methodLabel,
      issuerBank: rcBank,
    });
  };

  const handleSendApplyOtp = () => {
    if (!/^\d{10}$/.test(applyMobile.trim())) {
      addToast('error', 'Invalid Mobile Number', 'Enter a valid 10-digit Indian mobile number.');
      return;
    }
    if (!/^[A-Z]{5}[0-9]{4}[A-Z]$/.test(applyPan.toUpperCase().trim())) {
      addToast('error', 'Invalid PAN', 'Enter a valid 10-character PAN (e.g., ABCDE1234F).');
      return;
    }
    if (!applyConsent) {
      addToast('warning', 'Consent Required', 'Please accept NETC FASTag Terms & Conditions.');
      return;
    }
    const code = String(Math.floor(100000 + Math.random() * 899999));
    setApplyGeneratedOtp(code);
    setApplyOtpCode(code);
    setApplyOtpSent(true);
    addToast('info', 'SMS OTP Sent', `Your verification OTP for ${applyMobile} is ${code} (auto-filled for quick testing).`);
  };

  const handleApplyStep1Next = (e: React.FormEvent) => {
    e.preventDefault();
    if (!applyName.trim()) {
      addToast('error', 'Name Required', 'Enter applicant or company name.');
      return;
    }
    if (!applyOtpSent || applyOtpCode !== applyGeneratedOtp) {
      addToast('error', 'OTP Verification Pending', 'Click Send OTP and enter the 6-digit OTP.');
      return;
    }
    setApplyStep(2);
  };

  const handleApplySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!applyAddress.trim()) {
      addToast('error', 'Delivery Address Required', 'Enter your complete doorstep delivery address.');
      return;
    }
    const res = applyNewFastag({
      regNo: applyRegNo,
      applicantName: applyName,
      mobile: applyMobile,
      pan: applyPan,
      vehicleClassCode: applyClass,
      makeModel: applyModel,
      address: applyAddress,
      paymentMethod: applyPayMode,
    });
    if (res) {
      setLastAppId(res.application.applicationId);
      setTrackQuery(res.application.applicationId);
      setApplyStep(1);
      setApplyOtpSent(false);
    }
  };

  const selectedFeeSpec =
    VEHICLE_CLASS_FEES.find((f) => f.code === applyClass) || VEHICLE_CLASS_FEES[0];
  const applyTotal =
    selectedFeeSpec.issuanceFee + selectedFeeSpec.securityDeposit + selectedFeeSpec.minBalance;

  const matchedApp = applications.find(
    (a) =>
      a.applicationId.toLowerCase() === trackQuery.trim().toLowerCase() ||
      a.regNo === normalizeRegNo(trackQuery) ||
      a.mobile === trackQuery.trim()
  );

  const regularAnnualCost = Math.min(monthlyTrips * 12, 200) * avgToll;
  const annualPassSavings = Math.max(0, regularAnnualCost - 3000);

  return (
    <section id="fastag-hub" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="mb-6">
        <span className="font-mono text-xs font-bold uppercase tracking-[0.2em] text-[#D97706]">
          Toll tag workbench
        </span>
        <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-[#0C0A09] mt-0.5">
          Load, issue and verify your tag from a single desk
        </h2>
        <p className="text-sm text-slate-500 mt-1 max-w-3xl">
          Credit the wallet, book a new sticker, arm an autopilot top-up, claim the yearly pass,
          follow the courier and lift KYC blocks &mdash; all without leaving this page.
        </p>
      </div>

      <div className="bg-white rounded-none sm:rounded-[1.75rem] border border-stone-300/80 shadow-[8px_8px_0_0_#0C0A09] overflow-hidden lg:flex">
        {/* Tab rail: horizontal scroll on mobile, vertical rail on lg */}
        <div
          role="tablist"
          aria-label="FASTag tools"
          className="flex lg:flex-col overflow-x-auto lg:overflow-visible border-b lg:border-b-0 lg:border-r border-stone-200 bg-stone-50 px-2 py-2 lg:p-3 gap-1 lg:w-60 shrink-0"
        >
          {tabs.map((tab, idx) => {
            const Icon = tab.icon;
            const active = activeFastagTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setActiveFastagTab(tab.id)}
                className={`flex items-center gap-2.5 px-3.5 py-2.5 text-xs sm:text-sm font-bold whitespace-nowrap text-left rounded-lg border-b-2 lg:border-b-0 lg:border-l-4 transition cursor-pointer ${
                  active
                    ? 'bg-white text-[#0C0A09] border-[#D97706] shadow-xs'
                    : 'text-stone-500 border-transparent hover:text-[#0C0A09] hover:bg-white/70'
                }`}
              >
                <span className="hidden lg:inline font-mono text-[10px] text-stone-400">
                  {String(idx + 1).padStart(2, '0')}
                </span>
                <Icon className="h-4 w-4" />
                {tab.label}
              </button>
            );
          })}
        </div>

        <div className="p-5 sm:p-8 flex-1 min-w-0">
          {/* TAB 1: QUICK RECHARGE */}
          {activeFastagTab === 'recharge' && (
            <div className="grid lg:grid-cols-12 gap-8 items-start animate-fade-in-up">
              <form onSubmit={handleRechargeSubmit} className="lg:col-span-7 space-y-5">
                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className="flex items-baseline gap-2 mb-1.5 border-b border-stone-300 pb-1">
                      <span className="font-mono text-[10px] text-stone-400">01</span>
                      <span className="font-mono text-[11px] font-bold uppercase tracking-[0.16em] text-stone-700">
                        Plate
                      </span>
                    </label>
                    <input
                      type="text"
                      value={rcRegNo}
                      onChange={(e) => setRcRegNo(e.target.value.toUpperCase())}
                      placeholder="MH12DE1433"
                      className="w-full rounded-md border border-stone-300 bg-white px-3.5 py-2.5 font-mono font-bold uppercase text-slate-900 focus:border-[#D97706] focus:outline-none"
                    />
                    <div className="flex flex-wrap gap-1.5 mt-1.5">
                      {vehicles.slice(0, 3).map((v) => (
                        <button
                          key={v.regNo}
                          type="button"
                          onClick={() => {
                            setRcRegNo(v.regNo);
                            setRcBank(v.issuerBank);
                          }}
                          className="text-[11px] font-mono font-semibold px-2 py-0.5 rounded bg-slate-100 hover:bg-amber-50 hover:text-[#D97706] text-slate-600 cursor-pointer"
                        >
                          {v.regNo}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <label className="flex items-baseline gap-2 mb-1.5 border-b border-stone-300 pb-1">
                      <span className="font-mono text-[10px] text-stone-400">02</span>
                      <span className="font-mono text-[11px] font-bold uppercase tracking-[0.16em] text-stone-700">
                        Bank
                      </span>
                    </label>
                    <select
                      value={rcBank}
                      onChange={(e) => setRcBank(e.target.value)}
                      className="w-full rounded-md border border-stone-300 px-3.5 py-2.5 text-sm font-medium text-slate-900 bg-white focus:border-[#D97706] focus:outline-none"
                    >
                      {ISSUER_BANKS.map((bank) => (
                        <option key={bank} value={bank}>
                          {bank}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label className="flex items-baseline gap-2 mb-2.5 border-b border-stone-300 pb-1">
                    <span className="font-mono text-[10px] text-stone-400">03</span>
                    <span className="font-mono text-[11px] font-bold uppercase tracking-[0.16em] text-stone-700">
                      Amount
                    </span>
                    <span className="ml-auto font-mono text-[10px] text-stone-400">
                      ₹100 – ₹1,00,000
                    </span>
                  </label>
                  <div className="flex flex-wrap gap-2 mb-2.5">
                    {[500, 1000, 2000, 3000, 5000].map((amt) => (
                      <button
                        key={amt}
                        type="button"
                        onClick={() => setRcAmount(amt)}
                        className={`px-3.5 py-1.5 rounded-lg text-xs font-bold border transition cursor-pointer ${
                          rcAmount === amt
                            ? 'bg-[#D97706] text-white border-[#D97706]'
                            : 'bg-white text-slate-700 border-slate-300 hover:border-[#D97706]'
                        }`}
                      >
                        + ₹{amt.toLocaleString('en-IN')}
                      </button>
                    ))}
                  </div>
                  <div className="relative">
                    <span className="absolute left-3.5 top-1/2 -translate-y-1/2 font-bold text-slate-500">
                      ₹
                    </span>
                    <input
                      type="number"
                      min={100}
                      max={100000}
                      value={rcAmount}
                      onChange={(e) => setRcAmount(Number(e.target.value))}
                      className="w-full pl-8 pr-4 py-2.5 rounded-xl border border-slate-300 font-bold text-lg text-slate-900 focus:border-[#D97706] focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label className="flex items-baseline gap-2 mb-2.5 border-b border-stone-300 pb-1">
                    <span className="font-mono text-[10px] text-stone-400">04</span>
                    <span className="font-mono text-[11px] font-bold uppercase tracking-[0.16em] text-stone-700">
                      Pay with
                    </span>
                  </label>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                    {[
                      { id: 'UPI' as const, label: 'UPI ID', icon: Zap },
                      { id: 'QR' as const, label: 'Scan QR', icon: QrCode },
                      { id: 'Card' as const, label: 'Card', icon: CreditCard },
                      { id: 'NetBanking' as const, label: 'NetBanking', icon: Landmark },
                    ].map((m) => {
                      const Icon = m.icon;
                      return (
                        <button
                          key={m.id}
                          type="button"
                          onClick={() => setRcMethod(m.id)}
                          className={`flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-xl border text-xs font-bold transition cursor-pointer ${
                            rcMethod === m.id
                              ? 'border-[#D97706] bg-amber-50 text-[#D97706]'
                              : 'border-slate-200 text-slate-600 hover:bg-slate-50'
                          }`}
                        >
                          <Icon className="h-4 w-4" />
                          {m.label}
                        </button>
                      );
                    })}
                  </div>

                  {rcMethod === 'UPI' && (
                    <div className="mt-3">
                      <input
                        type="text"
                        value={upiId}
                        onChange={(e) => setUpiId(e.target.value)}
                        placeholder="yourname@okhdfcbank"
                        className="w-full rounded-xl border border-slate-300 px-3.5 py-2 text-sm text-slate-800 focus:border-[#D97706] focus:outline-none"
                      />
                    </div>
                  )}

                  {rcMethod === 'QR' && (
                    <div className="mt-3 flex items-center gap-4 bg-slate-50 border border-slate-200 rounded-xl p-3.5">
                      <div className="h-20 w-20 bg-white border border-slate-300 rounded-lg p-1.5 shrink-0 grid grid-cols-5 gap-0.5">
                        {Array.from({ length: 25 }).map((_, i) => (
                          <div
                            key={i}
                            className={`rounded-[1px] ${
                              [0, 1, 2, 4, 5, 6, 10, 12, 14, 16, 18, 20, 21, 22, 24].includes(i)
                                ? 'bg-slate-900'
                                : 'bg-slate-100'
                            }`}
                          />
                        ))}
                      </div>
                      <div className="text-xs text-slate-600 space-y-1">
                        <p className="font-bold text-slate-900">UPI Enabled FASTag QR</p>
                        <p>
                          Scan with GPay, PhonePe, Paytm or PayZapp to instantly recharge{' '}
                          <strong className="font-mono">{rcRegNo || 'your vehicle'}</strong>.
                        </p>
                      </div>
                    </div>
                  )}
                </div>

                <button
                  type="submit"
                  className="w-full rounded-xl bg-[#D97706] hover:bg-[#1C1917] text-white py-3.5 font-bold text-sm shadow-md flex items-center justify-center gap-2 transition cursor-pointer"
                >
                  <Lock className="h-4 w-4" />
                  Pay ₹{(rcAmount || 0).toLocaleString('en-IN')} & Recharge Instantly
                </button>
              </form>

              {/* Right Live Wallet Summary + WhatsApp Info */}
              <div className="lg:col-span-5 space-y-4">
                <div className="rounded-md border border-stone-300 bg-white text-slate-900 overflow-hidden">
                  <div className="flex items-center justify-between px-4 py-2.5 border-b border-stone-300 bg-stone-50">
                    <span className="font-mono text-[11px] font-bold uppercase tracking-[0.16em] text-stone-600">
                      Wallet ledger
                    </span>
                    <span className="font-mono text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 border border-stone-400 text-stone-700">
                      {currentRcVehicle ? currentRcVehicle.tagStatus : 'New lookup'}
                    </span>
                  </div>
                  <dl className="divide-y divide-dashed divide-stone-300 text-sm">
                    <div className="flex items-baseline justify-between gap-4 px-4 py-3">
                      <dt className="font-mono text-[11px] uppercase tracking-wider text-stone-500">
                        Plate
                      </dt>
                      <dd className="font-mono font-extrabold tracking-wider text-slate-900">
                        {normalizeRegNo(rcRegNo) || 'ENTER PLATE'}
                      </dd>
                    </div>
                    <div className="flex items-baseline justify-between gap-4 px-4 py-3">
                      <dt className="font-mono text-[11px] uppercase tracking-wider text-stone-500">
                        Balance now
                      </dt>
                      <dd className="font-mono font-bold text-slate-900 tabular-nums">
                        ₹{(currentRcVehicle?.walletBalance ?? 0).toLocaleString('en-IN')}
                      </dd>
                    </div>
                    <div className="flex items-baseline justify-between gap-4 px-4 py-3">
                      <dt className="font-mono text-[11px] uppercase tracking-wider text-stone-500">
                        This credit
                      </dt>
                      <dd className="font-mono font-bold text-[#D97706] tabular-nums">
                        + ₹{(Number(rcAmount) || 0).toLocaleString('en-IN')}
                      </dd>
                    </div>
                    <div className="flex items-baseline justify-between gap-4 px-4 py-3 bg-stone-50">
                      <dt className="font-mono text-[11px] font-bold uppercase tracking-wider text-stone-700">
                        Balance after
                      </dt>
                      <dd className="font-mono text-xl font-extrabold text-emerald-700 tabular-nums">
                        ₹
                        {(
                          (currentRcVehicle?.walletBalance ?? 0) + (Number(rcAmount) || 0)
                        ).toLocaleString('en-IN')}
                      </dd>
                    </div>
                  </dl>
                </div>

                <div className="rounded-md border border-dashed border-stone-300 bg-stone-50 p-4 space-y-1.5">
                  <div className="flex items-center gap-2 text-stone-800 font-bold text-xs">
                    <MessageCircle className="h-4 w-4 text-emerald-600" />
                    Prefer chat? Top up through WhatsApp
                  </div>
                  <p className="text-xs text-stone-600 leading-relaxed">
                    Save <strong>70-700-222-22</strong>, message <strong>"FASTag"</strong>, pick{' '}
                    <em>Recharge</em>, then confirm the amount with your UPI PIN. No convenience fee
                    is charged.
                  </p>
                </div>
              </div>
            </div>
          )}

          {/* TAB 2: APPLY NEW FASTAG */}
          {activeFastagTab === 'apply' && (
            <div className="animate-fade-in-up space-y-6">
              {lastAppId && (
                <div className="rounded-xl bg-emerald-50 border border-emerald-200 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <CheckCircle2 className="h-6 w-6 text-emerald-600 shrink-0" />
                    <div>
                      <p className="text-sm font-bold text-emerald-900">
                        FASTag Application Confirmed — ID: {lastAppId}
                      </p>
                      <p className="text-xs text-emerald-700">
                        Your tag will be delivered within 5–7 working days via BlueDart Express.
                      </p>
                    </div>
                  </div>
                  <button
                    onClick={() => setActiveFastagTab('track')}
                    className="rounded-lg bg-emerald-700 hover:bg-emerald-800 text-white px-4 py-2 text-xs font-bold cursor-pointer shrink-0"
                  >
                    Track Dispatch Now
                  </button>
                </div>
              )}

              {/* Stepper */}
              <div className="flex items-center justify-between max-w-2xl">
                {[
                  { step: 1, label: 'KYC & OTP' },
                  { step: 2, label: 'Vehicle & RC' },
                  { step: 3, label: 'Delivery & Pay' },
                ].map((s, idx) => (
                  <React.Fragment key={s.step}>
                    <div className="flex items-center gap-2">
                      <div
                        className={`h-8 w-8 rounded-full flex items-center justify-center text-xs font-bold ${
                          applyStep >= s.step
                            ? 'bg-[#D97706] text-white'
                            : 'bg-slate-200 text-slate-600'
                        }`}
                      >
                        {s.step}
                      </div>
                      <span
                        className={`text-xs sm:text-sm font-bold ${
                          applyStep >= s.step ? 'text-[#D97706]' : 'text-slate-400'
                        }`}
                      >
                        {s.label}
                      </span>
                    </div>
                    {idx < 2 && <div className="flex-1 h-0.5 bg-slate-200 mx-3" />}
                  </React.Fragment>
                ))}
              </div>

              <div className="grid lg:grid-cols-12 gap-8">
                <div className="lg:col-span-7">
                  {applyStep === 1 && (
                    <form onSubmit={handleApplyStep1Next} className="space-y-4">
                      <div className="inline-flex items-center gap-2 text-xs font-semibold px-3 py-1 rounded-full bg-amber-50 text-[#D97706] border border-blue-100">
                        Mode: {accountMode === 'corporate' ? 'Corporate / Fleet Issuance' : 'Individual Paperless Issuance'}
                      </div>
                      <div className="grid sm:grid-cols-2 gap-4">
                        <div>
                          <label className="block text-xs font-bold text-slate-600 mb-1">
                            {accountMode === 'corporate' ? 'Company / Signing Authority Name' : 'Full Name (as per PAN)'}
                          </label>
                          <input
                            type="text"
                            required
                            value={applyName}
                            onChange={(e) => setApplyName(e.target.value)}
                            placeholder={accountMode === 'corporate' ? 'Acme Logistics Pvt Ltd' : 'Rohit Sharma'}
                            className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm focus:border-[#D97706] focus:outline-none"
                          />
                        </div>
                        <div>
                          <label className="block text-xs font-bold text-slate-600 mb-1">
                            Mobile Number (10 digits)
                          </label>
                          <input
                            type="tel"
                            maxLength={10}
                            required
                            value={applyMobile}
                            onChange={(e) => setApplyMobile(e.target.value.replace(/\D/g, ''))}
                            placeholder="9876543210"
                            className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm font-mono focus:border-[#D97706] focus:outline-none"
                          />
                        </div>
                      </div>

                      <div className="grid sm:grid-cols-2 gap-4 items-end">
                        <div>
                          <label className="block text-xs font-bold text-slate-600 mb-1">
                            PAN Number (Mandatory)
                          </label>
                          <input
                            type="text"
                            maxLength={10}
                            required
                            value={applyPan}
                            onChange={(e) => setApplyPan(e.target.value.toUpperCase())}
                            placeholder="ABCDE1234F"
                            className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm font-mono uppercase focus:border-[#D97706] focus:outline-none"
                          />
                        </div>
                        <button
                          type="button"
                          onClick={handleSendApplyOtp}
                          className="rounded-xl bg-slate-900 hover:bg-slate-800 text-white py-2.5 px-4 text-xs font-bold transition cursor-pointer"
                        >
                          {applyOtpSent ? 'Resend OTP' : 'Send Verification OTP'}
                        </button>
                      </div>

                      {applyOtpSent && (
                        <div className="bg-amber-50 border border-amber-200 rounded-xl p-3.5 space-y-2">
                          <label className="block text-xs font-bold text-[#D97706]">
                            Enter 6-Digit SMS OTP
                          </label>
                          <input
                            type="text"
                            maxLength={6}
                            value={applyOtpCode}
                            onChange={(e) => setApplyOtpCode(e.target.value.replace(/\D/g, ''))}
                            className="w-44 rounded-lg border border-blue-300 bg-white px-3 py-2 font-mono font-bold tracking-widest text-center text-slate-900"
                          />
                        </div>
                      )}

                      <label className="flex items-start gap-2.5 text-xs text-slate-600 cursor-pointer">
                        <input
                          type="checkbox"
                          checked={applyConsent}
                          onChange={(e) => setApplyConsent(e.target.checked)}
                          className="mt-0.5 rounded border-slate-300"
                        />
                        <span>
                          I provide my consent to NETC FASTag Terms & Conditions and authorize
                          Vahan RC verification for tag issuance.
                        </span>
                      </label>

                      <button
                        type="submit"
                        className="rounded-xl bg-[#D97706] hover:bg-[#1C1917] text-white px-6 py-3 text-sm font-bold inline-flex items-center gap-2 cursor-pointer"
                      >
                        Continue to Vehicle Details
                        <ArrowRight className="h-4 w-4" />
                      </button>
                    </form>
                  )}

                  {applyStep === 2 && (
                    <div className="space-y-4">
                      <div className="grid sm:grid-cols-2 gap-4">
                        <div>
                          <label className="block text-xs font-bold text-slate-600 mb-1">
                            Vehicle Registration Number
                          </label>
                          <input
                            type="text"
                            required
                            value={applyRegNo}
                            onChange={(e) => setApplyRegNo(e.target.value.toUpperCase())}
                            placeholder="MH12AB4567"
                            className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 font-mono font-bold uppercase focus:border-[#D97706] focus:outline-none"
                          />
                        </div>
                        <div>
                          <label className="block text-xs font-bold text-slate-600 mb-1">
                            Vehicle Class (Online Eligible)
                          </label>
                          <select
                            value={applyClass}
                            onChange={(e) => setApplyClass(e.target.value)}
                            className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm bg-white focus:border-[#D97706] focus:outline-none"
                          >
                            {VEHICLE_CLASS_FEES.filter((f) => f.onlineEligible || accountMode === 'corporate').map(
                              (f) => (
                                <option key={f.code} value={f.code}>
                                  {f.code} — {f.name} ({f.tagColor} Tag)
                                </option>
                              )
                            )}
                          </select>
                        </div>
                      </div>

                      <div>
                        <label className="block text-xs font-bold text-slate-600 mb-1">
                          Vehicle Make & Model
                        </label>
                        <input
                          type="text"
                          value={applyModel}
                          onChange={(e) => setApplyModel(e.target.value)}
                          placeholder="e.g. Hyundai Creta SX / Tata Ace Gold"
                          className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm focus:border-[#D97706] focus:outline-none"
                        />
                      </div>

                      <div>
                        <label className="block text-xs font-bold text-slate-600 mb-1">
                          Upload Vehicle Registration Certificate (RC Front & Back)
                        </label>
                        <label className="flex items-center justify-center gap-2 rounded-xl border-2 border-dashed border-slate-300 hover:border-[#D97706] bg-slate-50 px-4 py-5 cursor-pointer transition">
                          <Upload className="h-5 w-5 text-[#D97706]" />
                          <span className="text-xs font-semibold text-slate-700">
                            {applyRcFile ? `Uploaded: ${applyRcFile}` : 'Click to attach RC Image / PDF (optional in demo)'}
                          </span>
                          <input
                            type="file"
                            className="hidden"
                            accept="image/*,.pdf"
                            onChange={(e) => setApplyRcFile(e.target.files?.[0]?.name || '')}
                          />
                        </label>
                      </div>

                      <div className="flex gap-3">
                        <button
                          type="button"
                          onClick={() => setApplyStep(1)}
                          className="rounded-xl border border-slate-300 px-5 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-50 cursor-pointer"
                        >
                          Back
                        </button>
                        <button
                          type="button"
                          onClick={() => {
                            if (!applyRegNo.trim()) {
                              addToast('error', 'Vehicle Number Required', 'Enter your vehicle registration number.');
                              return;
                            }
                            setApplyStep(3);
                          }}
                          className="rounded-xl bg-[#D97706] hover:bg-[#1C1917] text-white px-6 py-2.5 text-sm font-bold inline-flex items-center gap-2 cursor-pointer"
                        >
                          Continue to Delivery & Payment
                          <ArrowRight className="h-4 w-4" />
                        </button>
                      </div>
                    </div>
                  )}

                  {applyStep === 3 && (
                    <form onSubmit={handleApplySubmit} className="space-y-4">
                      <div>
                        <label className="block text-xs font-bold text-slate-600 mb-1">
                          Doorstep Delivery Address (with PIN Code)
                        </label>
                        <textarea
                          rows={3}
                          required
                          value={applyAddress}
                          onChange={(e) => setApplyAddress(e.target.value)}
                          placeholder="Flat 402, Emerald Towers, Baner Road, Pune - 411045"
                          className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm focus:border-[#D97706] focus:outline-none"
                        />
                      </div>

                      <div>
                        <label className="block text-xs font-bold text-slate-600 mb-1">
                          Payment Mode
                        </label>
                        <select
                          value={applyPayMode}
                          onChange={(e) => setApplyPayMode(e.target.value)}
                          className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm bg-white focus:border-[#D97706] focus:outline-none"
                        >
                          <option>UPI (GPay / PhonePe)</option>
                          <option>HDFC NetBanking</option>
                          <option>Credit / Debit Card</option>
                        </select>
                      </div>

                      <div className="flex gap-3">
                        <button
                          type="button"
                          onClick={() => setApplyStep(2)}
                          className="rounded-xl border border-slate-300 px-5 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-50 cursor-pointer"
                        >
                          Back
                        </button>
                        <button
                          type="submit"
                          className="flex-1 rounded-xl bg-[#EA580C] hover:bg-[#C2410C] text-white px-6 py-3 text-sm font-bold shadow-md cursor-pointer"
                        >
                          Pay ₹{applyTotal} & Issue FASTag
                        </button>
                      </div>
                    </form>
                  )}
                </div>

                {/* Right Fee Breakdown & Required Docs */}
                <div className="lg:col-span-5 space-y-4">
                  <div className="rounded-2xl border border-slate-200 bg-slate-50 p-5 space-y-3">
                    <h3 className="text-sm font-extrabold text-slate-900">
                      Issuance Fee Breakdown ({selectedFeeSpec.code})
                    </h3>
                    <div className="space-y-2 text-xs">
                      <div className="flex justify-between">
                        <span className="text-slate-600">Tag Issuance Fee (incl. GST)</span>
                        <span className="font-bold">₹{selectedFeeSpec.issuanceFee}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-slate-600">Refundable Security Deposit</span>
                        <span className="font-bold">₹{selectedFeeSpec.securityDeposit}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-slate-600">Initial FASTag Wallet Balance</span>
                        <span className="font-bold text-emerald-700">₹{selectedFeeSpec.minBalance}</span>
                      </div>
                      <div className="flex justify-between pt-2.5 border-t border-slate-200 text-sm font-extrabold text-[#D97706]">
                        <span>Total Payable</span>
                        <span>₹{applyTotal}</span>
                      </div>
                    </div>
                  </div>

                  <div className="rounded-xl border border-blue-100 bg-amber-50/60 p-4 text-xs text-slate-700 space-y-1.5">
                    <p className="font-bold text-[#D97706]">Documents Required ({accountMode === 'corporate' ? 'Corporate' : 'Individual'})</p>
                    {accountMode === 'corporate' ? (
                      <ul className="list-disc pl-4 space-y-1">
                        <li>GST Certificate / Certificate of Incorporation</li>
                        <li>Company / Proprietor PAN Card (Mandatory)</li>
                        <li>Photo ID of Signing Authority & Vehicle RC</li>
                      </ul>
                    ) : (
                      <ul className="list-disc pl-4 space-y-1">
                        <li>Vehicle Registration Certificate (RC)</li>
                        <li>Permanent Account Number (PAN) — Paperless eKYC</li>
                        <li>Doorstep delivery in 5–7 working days</li>
                      </ul>
                    )}
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* TAB 3: AUTO-RECHARGE */}
          {activeFastagTab === 'auto-recharge' && (
            <div className="grid lg:grid-cols-12 gap-8 items-start animate-fade-in-up">
              <div className="lg:col-span-7 space-y-5">
                <div>
                  <h3 className="text-lg font-extrabold text-slate-900">
                    Set Up Hassle-Free Auto-Recharge
                  </h3>
                  <p className="text-xs text-slate-500 mt-0.5">
                    Never get stopped at a toll plaza for low balance. Link UPI Autopay, Bank
                    Account, or Card to automatically top up your FASTag wallet.
                  </p>
                </div>

                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-slate-600 mb-1">
                      Select Vehicle
                    </label>
                    <input
                      type="text"
                      value={arRegNo}
                      onChange={(e) => setArRegNo(e.target.value.toUpperCase())}
                      className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 font-mono font-bold uppercase focus:border-[#D97706] focus:outline-none"
                    />
                  </div>
                  <div className="flex items-end">
                    <button
                      type="button"
                      onClick={() => setArEnabled((v) => !v)}
                      className={`w-full py-2.5 px-4 rounded-xl text-xs font-bold border transition cursor-pointer ${
                        arEnabled
                          ? 'bg-emerald-50 border-emerald-300 text-emerald-800'
                          : 'bg-slate-100 border-slate-300 text-slate-600'
                      }`}
                    >
                      Mandate Status: {arEnabled ? 'ACTIVE (Enabled)' : 'PAUSED (Disabled)'}
                    </button>
                  </div>
                </div>

                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-slate-600 mb-1.5">
                      Trigger When Balance Falls Below
                    </label>
                    <div className="grid grid-cols-3 gap-2">
                      {[150, 250, 500].map((t) => (
                        <button
                          key={t}
                          type="button"
                          onClick={() => setArThreshold(t)}
                          className={`py-2 rounded-lg text-xs font-bold border cursor-pointer ${
                            arThreshold === t
                              ? 'bg-[#D97706] text-white border-[#D97706]'
                              : 'bg-white text-slate-700 border-slate-300'
                          }`}
                        >
                          ₹{t}
                        </button>
                      ))}
                    </div>
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-600 mb-1.5">
                      Auto-Topup Amount
                    </label>
                    <div className="grid grid-cols-3 gap-2">
                      {[500, 1000, 2000].map((a) => (
                        <button
                          key={a}
                          type="button"
                          onClick={() => setArAmount(a)}
                          className={`py-2 rounded-lg text-xs font-bold border cursor-pointer ${
                            arAmount === a
                              ? 'bg-[#D97706] text-white border-[#D97706]'
                              : 'bg-white text-slate-700 border-slate-300'
                          }`}
                        >
                          ₹{a}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-600 mb-1.5">
                    Funding Source
                  </label>
                  <div className="grid sm:grid-cols-3 gap-2.5">
                    {(['UPI Autopay', 'HDFC Bank Account', 'Credit/Debit Card'] as const).map(
                      (src) => (
                        <button
                          key={src}
                          type="button"
                          onClick={() => setArSource(src)}
                          className={`py-2.5 px-3 rounded-xl text-xs font-bold border transition cursor-pointer ${
                            arSource === src
                              ? 'border-[#D97706] bg-amber-50 text-[#D97706]'
                              : 'border-slate-200 text-slate-600 hover:bg-slate-50'
                          }`}
                        >
                          {src}
                        </button>
                      )
                    )}
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() =>
                    configureAutoRecharge(arRegNo, {
                      enabled: arEnabled,
                      threshold: arThreshold,
                      amount: arAmount,
                      source: arSource,
                    })
                  }
                  className="rounded-xl bg-[#D97706] hover:bg-[#1C1917] text-white px-6 py-3 text-sm font-bold shadow-md cursor-pointer"
                >
                  Save Auto-Recharge Mandate
                </button>
              </div>

              <div className="lg:col-span-5 bg-slate-50 rounded-2xl border border-slate-200 p-5 space-y-3">
                <h4 className="text-sm font-extrabold text-slate-900">Active Vehicle Mandates</h4>
                <div className="space-y-2.5">
                  {vehicles.map((v) => (
                    <div
                      key={v.regNo}
                      className="bg-white rounded-xl border border-slate-200 p-3 flex items-center justify-between"
                    >
                      <div>
                        <p className="font-mono font-bold text-sm text-slate-900">{v.regNo}</p>
                        <p className="text-[11px] text-slate-500">
                          {v.autoRecharge.enabled
                            ? `Auto +₹${v.autoRecharge.amount} below ₹${v.autoRecharge.threshold} (${v.autoRecharge.source})`
                            : 'Auto-recharge not active'}
                        </p>
                      </div>
                      <span
                        className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                          v.autoRecharge.enabled
                            ? 'bg-emerald-100 text-emerald-800'
                            : 'bg-slate-100 text-slate-500'
                        }`}
                      >
                        {v.autoRecharge.enabled ? 'ON' : 'OFF'}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* TAB 4: ANNUAL PASS */}
          {activeFastagTab === 'annual-pass' && (
            <div className="grid lg:grid-cols-12 gap-8 items-start animate-fade-in-up">
              <div className="lg:col-span-7 space-y-5">
                <div className="rounded-2xl bg-gradient-to-r from-[#D97706] to-[#D97706] text-white p-5 space-y-2">
                  <span className="inline-flex items-center gap-1 text-[11px] font-bold uppercase tracking-wider bg-white/15 px-2.5 py-0.5 rounded-full">
                    <Sparkles className="h-3 w-3 text-amber-300" />
                    NHAI National Highway Annual Pass
                  </span>
                  <h3 className="text-xl font-extrabold">
                    200 Toll Crossings for Flat ₹3,000 / Year
                  </h3>
                  <p className="text-xs text-amber-100">
                    Just ₹15 per highway toll crossing! Valid for 1 year or 200 crossings across
                    NHAI fee plazas for private non-commercial Car / Jeep / Van (Class 4).
                  </p>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-600 mb-1.5">
                    Check Eligibility & Activate for Vehicle
                  </label>
                  <div className="flex gap-2">
                    <input
                      type="text"
                      value={apRegNo}
                      onChange={(e) => setApRegNo(e.target.value.toUpperCase())}
                      placeholder="MH12DE1433"
                      className="flex-1 rounded-xl border border-slate-300 px-3.5 py-2.5 font-mono font-bold uppercase focus:border-[#D97706] focus:outline-none"
                    />
                  </div>
                  <div className="flex flex-wrap gap-1.5 mt-1.5">
                    {vehicles.map((v) => (
                      <button
                        key={v.regNo}
                        type="button"
                        onClick={() => setApRegNo(v.regNo)}
                        className="text-[11px] font-mono font-semibold px-2 py-0.5 rounded bg-slate-100 hover:bg-amber-50 hover:text-[#D97706] text-slate-600 cursor-pointer"
                      >
                        {v.regNo} {v.annualPass.active ? '✓ Active' : ''}
                      </button>
                    ))}
                  </div>
                </div>

                {currentApVehicle?.annualPass.active ? (
                  <div className="rounded-xl border border-emerald-200 bg-emerald-50 p-4 space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-extrabold text-emerald-900 flex items-center gap-1.5">
                        <CheckCircle2 className="h-5 w-5 text-emerald-600" />
                        Annual Pass Active — {currentApVehicle.annualPass.passId}
                      </span>
                      <span className="text-xs font-bold text-emerald-700">
                        Valid till {currentApVehicle.annualPass.validUntil}
                      </span>
                    </div>
                    <div>
                      <div className="flex justify-between text-xs font-semibold text-emerald-900 mb-1">
                        <span>Remaining Toll Crossings</span>
                        <span>
                          {currentApVehicle.annualPass.tripsRemaining} /{' '}
                          {currentApVehicle.annualPass.tripsTotal}
                        </span>
                      </div>
                      <div className="h-2.5 bg-emerald-200 rounded-full overflow-hidden">
                        <div
                          className="h-full bg-emerald-600 rounded-full"
                          style={{
                            width: `${
                              (currentApVehicle.annualPass.tripsRemaining /
                                currentApVehicle.annualPass.tripsTotal) *
                              100
                            }%`,
                          }}
                        />
                      </div>
                    </div>
                  </div>
                ) : (
                  <button
                    type="button"
                    onClick={() => activateAnnualPass(apRegNo, 'UPI / NetBanking')}
                    className="w-full rounded-xl bg-[#D97706] hover:bg-[#D97706] text-white py-3.5 font-bold text-sm shadow-md cursor-pointer transition"
                  >
                    Pay ₹3,000 & Activate NHAI Annual Pass for {normalizeRegNo(apRegNo) || 'Vehicle'}
                  </button>
                )}
              </div>

              {/* Savings Calculator */}
              <div className="lg:col-span-5 rounded-2xl border border-slate-200 bg-slate-50 p-5 space-y-4">
                <div className="flex items-center gap-2 text-sm font-extrabold text-slate-900">
                  <Calculator className="h-4 w-4 text-[#D97706]" />
                  Annual Pass Savings Calculator
                </div>
                <div className="space-y-3">
                  <div>
                    <div className="flex justify-between text-xs font-semibold text-slate-700 mb-1">
                      <span>Monthly Highway Toll Crossings</span>
                      <span className="text-[#D97706] font-bold">{monthlyTrips} trips/mo</span>
                    </div>
                    <input
                      type="range"
                      min={2}
                      max={25}
                      value={monthlyTrips}
                      onChange={(e) => setMonthlyTrips(Number(e.target.value))}
                      className="w-full accent-[#D97706]"
                    />
                  </div>
                  <div>
                    <div className="flex justify-between text-xs font-semibold text-slate-700 mb-1">
                      <span>Avg. Toll Fee per Crossing</span>
                      <span className="text-[#D97706] font-bold">₹{avgToll}</span>
                    </div>
                    <input
                      type="range"
                      min={40}
                      max={250}
                      step={10}
                      value={avgToll}
                      onChange={(e) => setAvgToll(Number(e.target.value))}
                      className="w-full accent-[#D97706]"
                    />
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-3 pt-2 border-t border-slate-200">
                  <div className="bg-white rounded-xl p-3 border border-slate-200">
                    <p className="text-[11px] text-slate-500">Regular Annual Cost</p>
                    <p className="text-lg font-extrabold text-slate-900">
                      ₹{regularAnnualCost.toLocaleString('en-IN')}
                    </p>
                  </div>
                  <div className="bg-emerald-50 rounded-xl p-3 border border-emerald-200">
                    <p className="text-[11px] text-emerald-700 font-semibold">You Save Yearly</p>
                    <p className="text-lg font-extrabold text-emerald-700">
                      ₹{annualPassSavings.toLocaleString('en-IN')}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* TAB 5: TRACK DISPATCH & KYV */}
          {activeFastagTab === 'track' && (
            <div className="grid lg:grid-cols-12 gap-8 items-start animate-fade-in-up">
              <div className="lg:col-span-7 space-y-5">
                <div>
                  <h3 className="text-lg font-extrabold text-slate-900">
                    Track FASTag Dispatch Status
                  </h3>
                  <p className="text-xs text-slate-500 mt-0.5">
                    Search by Application ID, Vehicle Registration Number, or Registered Mobile No.
                  </p>
                </div>

                <div className="flex gap-2">
                  <input
                    type="text"
                    value={trackQuery}
                    onChange={(e) => setTrackQuery(e.target.value)}
                    placeholder="e.g. FTG-2026-84920 or MH14JK7721"
                    className="flex-1 rounded-xl border border-slate-300 px-3.5 py-2.5 font-mono text-sm font-bold focus:border-[#D97706] focus:outline-none"
                  />
                </div>

                {applications.length > 0 && (
                  <div className="flex flex-wrap gap-1.5 text-[11px]">
                    <span className="text-slate-400">Recent Applications:</span>
                    {applications.map((a) => (
                      <button
                        key={a.applicationId}
                        type="button"
                        onClick={() => setTrackQuery(a.applicationId)}
                        className="px-2 py-0.5 rounded bg-slate-100 hover:bg-amber-50 hover:text-[#D97706] font-mono font-semibold text-slate-700 cursor-pointer"
                      >
                        {a.applicationId} ({a.regNo})
                      </button>
                    ))}
                  </div>
                )}

                {matchedApp ? (
                  <div className="rounded-2xl border border-slate-200 bg-slate-50 p-5 space-y-4">
                    <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-slate-200">
                      <div>
                        <p className="text-xs text-slate-500">Application ID</p>
                        <p className="font-mono font-extrabold text-base text-[#D97706]">
                          {matchedApp.applicationId}
                        </p>
                      </div>
                      <div className="text-right">
                        <p className="text-xs text-slate-500">Courier & AWB</p>
                        <p className="text-xs font-bold text-slate-900">
                          {matchedApp.courierName} • {matchedApp.trackingNumber}
                        </p>
                      </div>
                    </div>

                    <div className="space-y-3">
                      {[
                        'Application & PAN Verified',
                        'RFID Tag Printed & Encoded',
                        'Dispatched from Fulfilment Hub',
                        'Out for Delivery',
                        'Delivered & Ready for KYV',
                      ].map((stage, idx) => {
                        const done = idx <= matchedApp.statusStep;
                        return (
                          <div key={stage} className="flex items-center gap-3">
                            <div
                              className={`h-6 w-6 rounded-full flex items-center justify-center text-xs font-bold shrink-0 ${
                                done
                                  ? 'bg-emerald-600 text-white'
                                  : 'bg-slate-200 text-slate-500'
                              }`}
                            >
                              {done ? '✓' : idx + 1}
                            </div>
                            <span
                              className={`text-xs font-semibold ${
                                done ? 'text-slate-900' : 'text-slate-400'
                              }`}
                            >
                              {stage}
                            </span>
                          </div>
                        );
                      })}
                    </div>

                    <div className="text-xs text-slate-600 bg-white rounded-xl p-3 border border-slate-200 flex justify-between">
                      <span>
                        Vehicle: <strong className="font-mono">{matchedApp.regNo}</strong>
                      </span>
                      <span>
                        Est. Delivery: <strong>{matchedApp.estimatedDelivery}</strong>
                      </span>
                    </div>
                  </div>
                ) : (
                  <div className="rounded-xl border border-amber-200 bg-amber-50 p-4 text-xs text-amber-800 flex items-center gap-2">
                    <AlertCircle className="h-4 w-4 shrink-0" />
                    No application matched "{trackQuery}". Try <strong>FTG-2026-84920</strong> or
                    submit a new application in the Apply tab.
                  </div>
                )}
              </div>

              {/* KYV Activation Box */}
              <div className="lg:col-span-5 rounded-2xl border border-amber-200 bg-amber-50/60 p-5 space-y-4">
                <div className="flex items-center gap-2">
                  <PackageCheck className="h-5 w-5 text-[#D97706]" />
                  <h4 className="text-sm font-extrabold text-slate-900">
                    KYV (Know Your Vehicle) Activation
                  </h4>
                </div>
                <p className="text-xs text-slate-600 leading-relaxed">
                  Received your FASTag sticker? Affix it to your front windscreen and complete KYV
                  to activate toll scanning immediately.
                </p>
                <div className="space-y-3">
                  <input
                    type="text"
                    value={kyvRegNo}
                    onChange={(e) => setKyvRegNo(e.target.value.toUpperCase())}
                    placeholder="Vehicle Reg No"
                    className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 font-mono font-bold uppercase text-sm"
                  />
                  <label className="flex items-center justify-center gap-2 rounded-xl border-2 border-dashed border-amber-300 bg-white px-3 py-4 cursor-pointer text-xs font-semibold text-amber-800">
                    <Upload className="h-4 w-4" />
                    {kyvPhotoName ? `Photo: ${kyvPhotoName}` : 'Upload Windscreen + FASTag Photo'}
                    <input
                      type="file"
                      accept="image/*"
                      className="hidden"
                      onChange={(e) => setKyvPhotoName(e.target.files?.[0]?.name || '')}
                    />
                  </label>
                  <button
                    type="button"
                    onClick={() => completeKyvActivation(kyvRegNo)}
                    className="w-full rounded-xl bg-[#D97706] hover:bg-[#D97706] text-white py-2.5 text-xs font-bold shadow-sm cursor-pointer"
                  >
                    Verify & Activate FASTag (KYV)
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* TAB 6: VIDEO-KYC & UNBLOCK */}
          {activeFastagTab === 'kyc' && (
            <div className="grid lg:grid-cols-12 gap-8 items-start animate-fade-in-up">
              <div className="lg:col-span-7 space-y-4">
                <div>
                  <h3 className="text-lg font-extrabold text-slate-900">
                    Online Video-KYC & Unblock Frozen FASTag
                  </h3>
                  <p className="text-xs text-slate-500 mt-0.5">
                    Upgrade your wallet to Full KYC to unblock frozen tags and remove the ₹10,000
                    Min-KYC monthly recharge cap.
                  </p>
                </div>

                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-slate-600 mb-1">
                      Vehicle Registration Number
                    </label>
                    <input
                      type="text"
                      value={kycRegNo}
                      onChange={(e) => setKycRegNo(e.target.value.toUpperCase())}
                      className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 font-mono font-bold uppercase"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-600 mb-1">
                      PAN Card Number (Mandatory)
                    </label>
                    <input
                      type="text"
                      maxLength={10}
                      value={kycPan}
                      onChange={(e) => setKycPan(e.target.value.toUpperCase())}
                      placeholder="ABCDE1234F"
                      className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 font-mono uppercase"
                    />
                  </div>
                </div>

                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-slate-600 mb-1">
                      Address Proof Document
                    </label>
                    <select
                      value={kycAddrProof}
                      onChange={(e) => setKycAddrProof(e.target.value)}
                      className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-xs font-medium bg-white"
                    >
                      <option>Masked Aadhaar (First 8 Digits Redacted)</option>
                      <option>Driving Licence (Front & Back)</option>
                      <option>Valid Indian Passport</option>
                      <option>Voter ID Card</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-600 mb-1">
                      Masked Aadhaar (Last 4 Digits Only)
                    </label>
                    <div className="flex items-center rounded-xl border border-slate-300 bg-slate-50 overflow-hidden">
                      <span className="px-3 text-xs font-mono font-bold text-slate-400">
                        XXXX-XXXX-
                      </span>
                      <input
                        type="text"
                        maxLength={4}
                        value={kycAadhaarLast4}
                        onChange={(e) => setKycAadhaarLast4(e.target.value.replace(/\D/g, ''))}
                        placeholder="1234"
                        className="w-full bg-white px-2 py-2.5 font-mono font-bold text-sm focus:outline-none"
                      />
                    </div>
                  </div>
                </div>

                <div className="rounded-xl bg-amber-50 border border-amber-200 p-3 text-xs text-amber-900">
                  <strong>RBI / HDFC Compliance Note:</strong> First 8 digits of Aadhaar must
                  always be masked. Unmasked Aadhaar uploads are automatically rejected.
                </div>

                <button
                  type="button"
                  onClick={() => completeVideoKyc(kycRegNo, kycPan, kycAadhaarLast4)}
                  className="rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white px-6 py-3 text-sm font-bold shadow-md cursor-pointer"
                >
                  Verify & Complete Instant Full V-KYC
                </button>
              </div>

              <div className="lg:col-span-5 rounded-2xl border border-slate-200 bg-slate-50 p-5 space-y-3">
                <h4 className="text-sm font-extrabold text-slate-900">
                  Live KYC Status: {normalizeRegNo(kycRegNo)}
                </h4>
                {currentKycVehicle ? (
                  <div className="bg-white rounded-xl border border-slate-200 p-4 space-y-2 text-xs">
                    <div className="flex justify-between">
                      <span className="text-slate-500">Wallet KYC Level</span>
                      <span
                        className={`font-bold ${
                          currentKycVehicle.kycStatus === 'Full KYC'
                            ? 'text-emerald-700'
                            : 'text-rose-600'
                        }`}
                      >
                        {currentKycVehicle.kycStatus}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-500">Tag Operational Status</span>
                      <span className="font-bold text-slate-900">{currentKycVehicle.tagStatus}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-500">Monthly Reload Limit</span>
                      <span className="font-bold text-slate-900">
                        {currentKycVehicle.kycStatus === 'Full KYC'
                          ? '₹1,00,000 (Full KYC)'
                          : '₹10,000 (Min KYC)'}
                      </span>
                    </div>
                  </div>
                ) : (
                  <p className="text-xs text-slate-500">
                    Enter any vehicle number above (try <strong>KA05MJ4410</strong> which has KYC
                    Pending) to upgrade it to Full KYC.
                  </p>
                )}
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};
