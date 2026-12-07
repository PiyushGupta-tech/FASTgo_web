import React, { useState } from 'react';
import {
  X,
  ShieldCheck,
  Wallet,
  Car,
  Receipt,
  ParkingSquare,
  RotateCcw,
  LogOut,
  Zap,
  Sparkles,
} from 'lucide-react';
import { useApp } from '../context/AppContext';

export const CustomerPortalModal: React.FC = () => {
  const {
    isPortalOpen,
    setIsPortalOpen,
    session,
    loginSession,
    logoutSession,
    vehicles,
    transactions,
    parkingBookings,
    applications,
    setActiveReceipt,
    jumpToFastagTab,
    addToast,
    resetDemoData,
  } = useApp();

  const [identifier, setIdentifier] = useState('9876543210');
  const [otpSent, setOtpSent] = useState(false);
  const [generatedOtp, setGeneratedOtp] = useState('');
  const [otpInput, setOtpInput] = useState('');
  const [portalTab, setPortalTab] = useState<'vehicles' | 'transactions' | 'bookings'>('vehicles');

  if (!isPortalOpen) return null;

  const handleSendOtp = (e: React.FormEvent) => {
    e.preventDefault();
    if (identifier.trim().length < 6) {
      addToast('error', 'Invalid Input', 'Enter a valid Mobile No, Wallet ID, or Vehicle Reg No.');
      return;
    }
    const code = String(Math.floor(100000 + Math.random() * 899999));
    setGeneratedOtp(code);
    setOtpInput(code);
    setOtpSent(true);
    addToast('info', 'Portal Login OTP', `Your Customer Portal OTP is ${code} (auto-filled for quick login).`);
  };

  const handleVerifyOtp = (e: React.FormEvent) => {
    e.preventDefault();
    if (otpInput !== generatedOtp) {
      addToast('error', 'Incorrect OTP', 'Please enter the exact 6-digit OTP.');
      return;
    }
    loginSession(identifier);
    setOtpSent(false);
  };

  const totalBalance = vehicles.reduce((s, v) => s + v.walletBalance, 0);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/65 backdrop-blur-sm p-4">
      <div className="animate-fade-in-up bg-white rounded-2xl shadow-2xl max-w-3xl w-full max-h-[90vh] flex flex-col overflow-hidden border border-slate-200">
        {/* Header */}
        <div className="bg-gradient-to-r from-[#0C0A09] to-[#D97706] px-6 py-4 text-white flex items-center justify-between">
          <div>
            <p className="text-[11px] uppercase tracking-wider text-amber-200 font-semibold">
              Self-Service NETC FASTag Portal
            </p>
            <h3 className="text-lg font-extrabold">
              {session.isLoggedIn ? `Welcome, ${session.name}` : 'Customer Portal OTP Login'}
            </h3>
          </div>
          <div className="flex items-center gap-2">
            {session.isLoggedIn && (
              <button
                onClick={logoutSession}
                className="text-xs font-bold bg-white/10 hover:bg-white/20 px-3 py-1.5 rounded-lg flex items-center gap-1.5 cursor-pointer"
              >
                <LogOut className="h-3.5 w-3.5" />
                Sign Out
              </button>
            )}
            <button
              onClick={() => setIsPortalOpen(false)}
              className="p-1.5 rounded-lg hover:bg-white/10 text-white/80 hover:text-white cursor-pointer"
              aria-label="Close portal"
            >
              <X className="h-5 w-5" />
            </button>
          </div>
        </div>

        {/* Body */}
        <div className="p-6 overflow-y-auto flex-1">
          {!session.isLoggedIn ? (
            <div className="max-w-md mx-auto py-4 space-y-5">
              <div className="text-center space-y-1.5">
                <div className="h-12 w-12 rounded-2xl bg-amber-50 text-[#D97706] flex items-center justify-center mx-auto">
                  <ShieldCheck className="h-6 w-6" />
                </div>
                <h4 className="text-base font-extrabold text-slate-900">
                  Login via OTP (No Password Needed)
                </h4>
                <p className="text-xs text-slate-500">
                  Use your Registered Mobile Number, FASTag Wallet ID, or Vehicle Registration
                  Number.
                </p>
              </div>

              {!otpSent ? (
                <form onSubmit={handleSendOtp} className="space-y-4">
                  <div>
                    <label className="block text-xs font-bold text-slate-600 mb-1">
                      Mobile No / Wallet ID / Vehicle Reg. No
                    </label>
                    <input
                      type="text"
                      value={identifier}
                      onChange={(e) => setIdentifier(e.target.value)}
                      placeholder="9876543210 or MH12DE1433"
                      className="w-full rounded-xl border border-slate-300 px-3.5 py-3 font-mono font-bold text-sm focus:border-[#D97706] focus:outline-none"
                    />
                  </div>
                  <button
                    type="submit"
                    className="w-full rounded-xl bg-[#D97706] hover:bg-[#1C1917] text-white py-3 text-sm font-bold shadow-md cursor-pointer"
                  >
                    Send 6-Digit OTP
                  </button>
                </form>
              ) : (
                <form onSubmit={handleVerifyOtp} className="space-y-4">
                  <div>
                    <label className="block text-xs font-bold text-slate-600 mb-1">
                      Enter 6-Digit OTP sent to {identifier}
                    </label>
                    <input
                      type="text"
                      maxLength={6}
                      value={otpInput}
                      onChange={(e) => setOtpInput(e.target.value.replace(/\D/g, ''))}
                      className="w-full rounded-xl border-2 border-[#D97706] px-3.5 py-3 font-mono font-extrabold text-center text-lg tracking-[0.35em]"
                    />
                  </div>
                  <div className="flex gap-2">
                    <button
                      type="button"
                      onClick={() => setOtpSent(false)}
                      className="rounded-xl border border-slate-300 px-4 py-3 text-xs font-bold text-slate-700 cursor-pointer"
                    >
                      Change ID
                    </button>
                    <button
                      type="submit"
                      className="flex-1 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white py-3 text-sm font-bold shadow-md cursor-pointer"
                    >
                      Verify & Open Dashboard
                    </button>
                  </div>
                </form>
              )}
            </div>
          ) : (
            <div className="space-y-6">
              {/* Summary Strip */}
              <div className="grid sm:grid-cols-3 gap-3">
                <div className="rounded-xl bg-amber-50 border border-amber-200 p-4">
                  <p className="text-[11px] font-bold uppercase text-[#D97706]">
                    Combined Wallet Balance
                  </p>
                  <p className="text-2xl font-black text-[#0C0A09] mt-0.5">
                    ₹{totalBalance.toLocaleString('en-IN')}
                  </p>
                  <p className="text-[11px] text-slate-500 font-mono mt-0.5">{session.walletId}</p>
                </div>
                <div className="rounded-xl bg-slate-50 border border-slate-200 p-4">
                  <p className="text-[11px] font-bold uppercase text-slate-500">Linked Vehicles</p>
                  <p className="text-2xl font-black text-slate-900 mt-0.5">{vehicles.length}</p>
                  <p className="text-[11px] text-slate-500 mt-0.5">
                    {applications.length} dispatch application(s)
                  </p>
                </div>
                <div className="rounded-xl bg-amber-50 border border-amber-200 p-4">
                  <p className="text-[11px] font-bold uppercase text-[#D97706]">
                    Total Transactions
                  </p>
                  <p className="text-2xl font-black text-amber-950 mt-0.5">{transactions.length}</p>
                  <p className="text-[11px] text-amber-700 mt-0.5">
                    {parkingBookings.length} smart parking pass(es)
                  </p>
                </div>
              </div>

              {/* Tabs */}
              <div className="flex items-center justify-between border-b border-slate-200 pb-2">
                <div className="flex gap-2">
                  {[
                    { id: 'vehicles' as const, label: 'My FASTags', icon: Car },
                    { id: 'transactions' as const, label: 'Transactions & Receipts', icon: Receipt },
                    { id: 'bookings' as const, label: 'Parking Passes', icon: ParkingSquare },
                  ].map((t) => {
                    const Icon = t.icon;
                    return (
                      <button
                        key={t.id}
                        onClick={() => setPortalTab(t.id)}
                        className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold cursor-pointer transition ${
                          portalTab === t.id
                            ? 'bg-[#D97706] text-white'
                            : 'text-slate-600 hover:bg-slate-100'
                        }`}
                      >
                        <Icon className="h-3.5 w-3.5" />
                        {t.label}
                      </button>
                    );
                  })}
                </div>
                <button
                  onClick={resetDemoData}
                  className="text-[11px] font-semibold text-slate-500 hover:text-rose-600 flex items-center gap-1 cursor-pointer"
                >
                  <RotateCcw className="h-3 w-3" />
                  Reset Demo
                </button>
              </div>

              {portalTab === 'vehicles' && (
                <div className="space-y-3">
                  {vehicles.map((v) => (
                    <div
                      key={v.regNo}
                      className="rounded-xl border border-slate-200 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                    >
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="font-mono font-extrabold text-sm text-slate-900">
                            {v.regNo}
                          </span>
                          <span
                            className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                              v.tagStatus === 'Active'
                                ? 'bg-emerald-100 text-emerald-800'
                                : 'bg-amber-100 text-amber-800'
                            }`}
                          >
                            {v.tagStatus}
                          </span>
                          {v.annualPass.active && (
                            <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-amber-100 text-amber-800 flex items-center gap-0.5">
                              <Sparkles className="h-2.5 w-2.5" />
                              Annual Pass ({v.annualPass.tripsRemaining} left)
                            </span>
                          )}
                        </div>
                        <p className="text-xs text-slate-500 mt-0.5">
                          {v.makeModel} • {v.issuerBank} • {v.kycStatus}
                        </p>
                      </div>
                      <div className="flex items-center gap-3">
                        <div className="text-right">
                          <span className="text-[10px] text-slate-400 block">Balance</span>
                          <span className="font-extrabold text-base text-[#D97706]">
                            ₹{v.walletBalance.toLocaleString('en-IN')}
                          </span>
                        </div>
                        <button
                          onClick={() => {
                            setIsPortalOpen(false);
                            jumpToFastagTab('recharge', v.regNo);
                          }}
                          className="rounded-lg bg-[#D97706] text-white px-3 py-2 text-xs font-bold flex items-center gap-1 cursor-pointer"
                        >
                          <Zap className="h-3.5 w-3.5" />
                          Recharge
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {portalTab === 'transactions' && (
                <div className="space-y-2.5">
                  {transactions.map((txn) => (
                    <div
                      key={txn.id}
                      className="rounded-xl border border-slate-200 p-3.5 flex items-center justify-between gap-3 hover:bg-slate-50"
                    >
                      <div className="min-w-0">
                        <div className="flex items-center gap-2">
                          <span className="text-xs font-extrabold text-slate-900">{txn.type}</span>
                          <span className="font-mono text-[11px] font-bold text-[#D97706] bg-amber-50 px-1.5 py-0.5 rounded">
                            {txn.regNo}
                          </span>
                        </div>
                        <p className="text-xs text-slate-500 truncate mt-0.5">{txn.description}</p>
                        <p className="text-[10px] text-slate-400 mt-0.5">
                          {txn.timestamp} • {txn.method}
                        </p>
                      </div>
                      <div className="flex items-center gap-3 shrink-0">
                        <span className="font-extrabold text-sm text-slate-900">
                          ₹{txn.amount.toLocaleString('en-IN')}
                        </span>
                        <button
                          onClick={() => setActiveReceipt(txn)}
                          className="text-xs font-bold text-[#D97706] hover:underline cursor-pointer"
                        >
                          Receipt
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {portalTab === 'bookings' && (
                <div className="space-y-2.5">
                  {parkingBookings.length === 0 ? (
                    <div className="text-center py-8 text-xs text-slate-500">
                      <Wallet className="h-8 w-8 text-slate-300 mx-auto mb-2" />
                      No smart parking passes booked yet. Book a slot in the Smart Parking section!
                    </div>
                  ) : (
                    parkingBookings.map((b) => (
                      <div
                        key={b.bookingId}
                        className="rounded-xl border border-emerald-200 bg-emerald-50/50 p-4 flex items-center justify-between gap-3"
                      >
                        <div>
                          <p className="text-sm font-extrabold text-slate-900">{b.locationName}</p>
                          <p className="text-xs text-slate-600">
                            Slot <strong>{b.slotCode}</strong> • {b.date} at {b.entryTime} (
                            {b.durationHours}h) • <span className="font-mono">{b.regNo}</span>
                          </p>
                        </div>
                        <div className="text-right">
                          <span className="font-mono text-xs font-bold text-emerald-800 block">
                            {b.bookingId}
                          </span>
                          <span className="text-xs font-bold text-slate-700">₹{b.amount}</span>
                        </div>
                      </div>
                    ))
                  )}
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
