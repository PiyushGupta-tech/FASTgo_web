import React, { useState } from 'react';
import {
  Search,
  Zap,
  ShieldCheck,
  FileWarning,
  Car,
  ArrowRight,
  CheckCircle2,
  AlertTriangle,
  Sparkles,
  RefreshCw,
  Truck,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { VehicleRecord } from '../types';

type HeroTab = 'fastag' | 'challan' | 'rto';

export const HeroSection: React.FC = () => {
  const {
    accountMode,
    lookupOrCreateVehicle,
    getVehicleChallans,
    jumpToFastagTab,
    jumpToServiceTab,
    vehicles,
  } = useApp();

  const [activeTab, setActiveTab] = useState<HeroTab>('fastag');
  const [plateInput, setPlateInput] = useState('MH12DE1433');
  const [resultVehicle, setResultVehicle] = useState<VehicleRecord | null>(vehicles[0] || null);
  const [hasSearched, setHasSearched] = useState(false);

  const handleLookup = (e: React.FormEvent) => {
    e.preventDefault();
    const found = lookupOrCreateVehicle(plateInput);
    if (found) {
      setResultVehicle(found);
      setHasSearched(true);
    }
  };

  // Keep displayed vehicle in sync with live state updates (e.g., after recharge or KYC)
  const liveVehicle = resultVehicle
    ? vehicles.find((v) => v.regNo === resultVehicle.regNo) || resultVehicle
    : null;

  const liveChallans = liveVehicle ? getVehicleChallans(liveVehicle.regNo) : [];
  const pendingChallans = liveChallans.filter((c) => c.status === 'Pending');
  const pendingTotal = pendingChallans.reduce((s, c) => s + c.amount, 0);

  return (
    <section
      id="top"
      className="relative overflow-hidden hero-mesh text-white"
    >
      <div className="pointer-events-none absolute inset-0 hero-grid opacity-70" />
      <div className="pointer-events-none absolute -top-24 -right-24 h-96 w-96 rounded-full bg-amber-400/25 blur-3xl animate-float-soft" />
      <div className="pointer-events-none absolute bottom-0 left-1/4 h-72 w-72 rounded-full bg-orange-400/15 blur-3xl" />
      <div className="pointer-events-none absolute top-1/2 -left-20 h-64 w-64 rounded-full bg-amber-300/10 blur-3xl" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-20 relative z-10">
        <div className="grid lg:grid-cols-12 gap-10 items-center">
          {/* Marketing copy — sits right on desktop */}
          <div className="lg:col-span-6 lg:order-2 space-y-7 animate-rise-in">
            <div className="space-y-3">
              <p className="font-display text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-white leading-none">
                FASTgo
              </p>
              <p className="text-amber-300 text-sm font-semibold">
                {accountMode === 'corporate'
                  ? 'Fleet control for shared wallets & bulk tag rollout'
                  : 'Your roadside operations layer for Indian vehicles'}
              </p>
            </div>

            <h1 className="font-display text-2xl sm:text-3xl lg:text-[2.6rem] font-bold tracking-tight leading-[1.15] text-stone-100 max-w-xl">
              Stop juggling five apps.{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-200 to-orange-300">
                Run your plate from one command strip.
              </span>
            </h1>

            <ul className="space-y-2.5 text-sm text-stone-300 max-w-md">
              {[
                'Credit the NETC wallet before the next plaza',
                'Settle unpaid challans without leaving the page',
                'Hold a mall bay or finish Video-KYC in the same session',
              ].map((line) => (
                <li key={line} className="flex items-start gap-2.5">
                  <CheckCircle2 className="h-4 w-4 text-amber-400 mt-0.5 shrink-0" />
                  <span>{line}</span>
                </li>
              ))}
            </ul>

            <div className="flex flex-col sm:flex-row sm:items-stretch gap-2.5 pt-1 max-w-lg">
              <button
                onClick={() => jumpToFastagTab('recharge', liveVehicle?.regNo)}
                className="flex-1 inline-flex items-center justify-center gap-2 rounded-lg bg-amber-400 hover:bg-amber-300 text-[#0C0A09] px-5 py-3.5 text-sm font-extrabold transition cursor-pointer"
              >
                <Zap className="h-4 w-4" />
                Credit wallet now
              </button>
              <button
                onClick={() => jumpToFastagTab('apply')}
                className="flex-1 inline-flex items-center justify-center gap-2 rounded-lg border border-white/30 hover:bg-white/10 text-white px-5 py-3.5 text-sm font-bold transition cursor-pointer"
              >
                Issue a fresh tag
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>

            <button
              onClick={() => jumpToFastagTab('annual-pass', liveVehicle?.regNo)}
              className="inline-flex items-center gap-2 text-sm font-semibold text-amber-200 hover:text-amber-100 transition cursor-pointer"
            >
              <Sparkles className="h-4 w-4" />
              Prefer the ₹3,000 NHAI yearly pass? Start here
            </button>

            <div className="flex flex-wrap gap-2 pt-1">
              {[
                { k: '01', v: 'Works on NETC plazas nationwide' },
                { k: '02', v: 'OTP desk with encrypted sessions' },
                { k: '03', v: 'Tag + fine + bay tools linked' },
              ].map((item) => (
                <div
                  key={item.k}
                  className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3 py-1.5 text-[11px] text-stone-200"
                >
                  <span className="font-mono font-bold text-amber-300">{item.k}</span>
                  {item.v}
                </div>
              ))}
            </div>
          </div>

          {/* Plate desk — first on desktop */}
          <div className="lg:col-span-6 lg:order-1">
            <div className="bg-[#FAFAF9] text-slate-900 rounded-none sm:rounded-3xl shadow-[0_24px_60px_rgba(12,10,9,0.4)] border border-white/20 overflow-hidden animate-rise-in ring-1 ring-amber-500/20" style={{ animationDelay: '120ms' }}>
              <div className="bg-[#0C0A09] px-5 py-3 flex items-center justify-between">
                <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-amber-300">Plate Desk</p>
                <p className="text-[11px] text-stone-400">Live lookup</p>
              </div>
              <div className="grid grid-cols-3 border-b border-stone-200">
                {[
                  { id: 'fastag' as HeroTab, label: 'Tag Pulse', icon: Zap },
                  { id: 'challan' as HeroTab, label: 'Fines', icon: FileWarning },
                  { id: 'rto' as HeroTab, label: 'RC File', icon: Car },
                ].map((tab) => {
                  const Icon = tab.icon;
                  const active = activeTab === tab.id;
                  return (
                    <button
                      key={tab.id}
                      onClick={() => setActiveTab(tab.id)}
                      className={`flex items-center justify-center gap-1.5 py-3 px-2 text-xs sm:text-sm font-bold transition cursor-pointer border-b-2 ${
                        active
                          ? 'bg-white text-[#D97706] border-[#D97706]'
                          : 'text-slate-500 border-transparent hover:text-slate-900 hover:bg-white/70'
                      }`}
                    >
                      <Icon className="h-4 w-4" />
                      {tab.label}
                    </button>
                  );
                })}
              </div>

              <div className="p-5 sm:p-6 space-y-4">
                <form onSubmit={handleLookup} className="space-y-3">
                  <label className="block text-xs font-semibold uppercase tracking-wider text-slate-500">
                    Plate number
                  </label>
                  <div className="flex gap-2">
                    <div className="relative flex-1">
                      <span className="absolute left-3 top-1/2 -translate-y-1/2 text-[10px] font-black text-[#D97706] bg-amber-50 border border-amber-200 px-1.5 py-0.5 rounded">
                        IND
                      </span>
                      <input
                        type="text"
                        value={plateInput}
                        onChange={(e) => setPlateInput(e.target.value.toUpperCase())}
                        placeholder="e.g. MH12DE1433"
                        className="w-full pl-14 pr-3 py-3 rounded-xl border-2 border-slate-200 focus:border-[#D97706] focus:outline-none font-mono font-bold text-base tracking-wider uppercase text-slate-900"
                      />
                    </div>
                    <button
                      type="submit"
                      className="rounded-xl bg-[#D97706] hover:bg-[#B45309] text-white px-5 py-3 font-bold text-sm flex items-center gap-1.5 shadow-md transition cursor-pointer shrink-0"
                    >
                      <Search className="h-4 w-4" />
                      Look up
                    </button>
                  </div>

                  <div className="flex flex-wrap items-center gap-1.5 text-[11px]">
                    <span className="text-slate-400 font-medium">Sample plates:</span>
                    {['MH12DE1433', 'DL01CA9821', 'KA05MJ4410', 'HR26DK8337'].map((plate) => (
                      <button
                        key={plate}
                        type="button"
                        onClick={() => {
                          setPlateInput(plate);
                          const v = lookupOrCreateVehicle(plate);
                          if (v) {
                            setResultVehicle(v);
                            setHasSearched(true);
                          }
                        }}
                        className="px-2 py-0.5 rounded-md bg-slate-100 hover:bg-amber-50 hover:text-[#D97706] text-slate-600 font-mono font-semibold transition cursor-pointer"
                      >
                        {plate}
                      </button>
                    ))}
                  </div>
                </form>

                {/* Live Result Card */}
                {liveVehicle && (
                  <div className="rounded-xl border border-slate-200 bg-slate-50/80 p-4 space-y-3 animate-fade-in-up">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="font-mono font-extrabold text-base text-slate-900">
                            {liveVehicle.regNo}
                          </span>
                          <span
                            className={`text-[11px] font-bold px-2 py-0.5 rounded-full ${
                              liveVehicle.tagStatus === 'Active'
                                ? 'bg-emerald-100 text-emerald-800'
                                : liveVehicle.tagStatus === 'Low Balance'
                                ? 'bg-amber-100 text-amber-800'
                                : 'bg-rose-100 text-rose-800'
                            }`}
                          >
                            {liveVehicle.tagStatus}
                          </span>
                        </div>
                        <p className="text-xs text-slate-500 mt-0.5">
                          {liveVehicle.makeModel} • {liveVehicle.issuerBank}
                        </p>
                      </div>
                      {hasSearched && (
                        <span className="text-[10px] font-semibold text-emerald-700 bg-emerald-50 border border-emerald-200 px-2 py-0.5 rounded-md flex items-center gap-1">
                          <CheckCircle2 className="h-3 w-3" />
                          Live desk
                        </span>
                      )}
                    </div>

                    {activeTab === 'fastag' && (
                      <>
                        <div className="grid grid-cols-3 gap-2 text-center">
                          <div className="bg-white rounded-lg p-2.5 border border-slate-200/80">
                            <p className="text-[10px] text-slate-500 uppercase font-semibold">
                              Wallet Balance
                            </p>
                            <p className="text-base font-extrabold text-[#D97706]">
                              ₹{liveVehicle.walletBalance.toLocaleString('en-IN')}
                            </p>
                          </div>
                          <div className="bg-white rounded-lg p-2.5 border border-slate-200/80">
                            <p className="text-[10px] text-slate-500 uppercase font-semibold">
                              KYC Status
                            </p>
                            <p
                              className={`text-xs font-bold mt-1 ${
                                liveVehicle.kycStatus === 'Full KYC'
                                  ? 'text-emerald-700'
                                  : 'text-rose-600'
                              }`}
                            >
                              {liveVehicle.kycStatus}
                            </p>
                          </div>
                          <div className="bg-white rounded-lg p-2.5 border border-slate-200/80">
                            <p className="text-[10px] text-slate-500 uppercase font-semibold">
                              Auto-Recharge
                            </p>
                            <p className="text-xs font-bold mt-1 text-slate-800">
                              {liveVehicle.autoRecharge.enabled
                                ? `ON (₹${liveVehicle.autoRecharge.amount})`
                                : 'OFF'}
                            </p>
                          </div>
                        </div>

                        <div className="flex flex-wrap gap-2 pt-1">
                          <button
                            onClick={() => jumpToFastagTab('recharge', liveVehicle.regNo)}
                            className="flex-1 rounded-lg bg-[#D97706] hover:bg-[#1C1917] text-white py-2 px-3 text-xs font-bold flex items-center justify-center gap-1.5 transition cursor-pointer"
                          >
                            <Zap className="h-3.5 w-3.5" />
                            Top up now
                          </button>
                          {liveVehicle.kycStatus !== 'Full KYC' ? (
                            <button
                              onClick={() => jumpToFastagTab('kyc', liveVehicle.regNo)}
                              className="flex-1 rounded-lg bg-rose-600 hover:bg-rose-700 text-white py-2 px-3 text-xs font-bold flex items-center justify-center gap-1.5 transition cursor-pointer"
                            >
                              <ShieldCheck className="h-3.5 w-3.5" />
                              Complete V-KYC
                            </button>
                          ) : (
                            <button
                              onClick={() => jumpToFastagTab('auto-recharge', liveVehicle.regNo)}
                              className="flex-1 rounded-lg border border-slate-300 bg-white hover:bg-slate-100 text-slate-700 py-2 px-3 text-xs font-bold flex items-center justify-center gap-1.5 transition cursor-pointer"
                            >
                              <RefreshCw className="h-3.5 w-3.5" />
                              Auto-Recharge
                            </button>
                          )}
                        </div>
                      </>
                    )}

                    {activeTab === 'challan' && (
                      <div className="space-y-3">
                        {pendingChallans.length > 0 ? (
                          <div className="flex items-center justify-between bg-amber-50 border border-amber-200 rounded-lg p-3">
                            <div className="flex items-center gap-2.5">
                              <AlertTriangle className="h-5 w-5 text-amber-600 shrink-0" />
                              <div>
                                <p className="text-xs font-bold text-amber-900">
                                  {pendingChallans.length} Pending E-Challan
                                  {pendingChallans.length > 1 ? 's' : ''} Found
                                </p>
                                <p className="text-[11px] text-amber-700">
                                  Total Due: ₹{pendingTotal.toLocaleString('en-IN')} • Pay online to
                                  avoid court penalty
                                </p>
                              </div>
                            </div>
                          </div>
                        ) : (
                          <div className="flex items-center gap-2 bg-emerald-50 border border-emerald-200 rounded-lg p-3 text-xs font-semibold text-emerald-800">
                            <CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0" />
                            No pending traffic challans for {liveVehicle.regNo}!
                          </div>
                        )}
                        <button
                          onClick={() => jumpToServiceTab('challan', liveVehicle.regNo)}
                          className="w-full rounded-lg bg-[#D97706] hover:bg-[#D97706] text-white py-2.5 text-xs font-bold flex items-center justify-center gap-1.5 transition cursor-pointer"
                        >
                          Open fine desk
                          <ArrowRight className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    )}

                    {activeTab === 'rto' && (
                      <div className="space-y-2.5">
                        <div className="grid grid-cols-2 gap-2 text-xs">
                          <div className="bg-white p-2 rounded-lg border border-slate-200/80">
                            <span className="text-[10px] text-slate-400 block">Owner Name</span>
                            <span className="font-bold text-slate-800">{liveVehicle.ownerName}</span>
                          </div>
                          <div className="bg-white p-2 rounded-lg border border-slate-200/80">
                            <span className="text-[10px] text-slate-400 block">RTO Office</span>
                            <span className="font-bold text-slate-800">{liveVehicle.rtoOffice}</span>
                          </div>
                          <div className="bg-white p-2 rounded-lg border border-slate-200/80">
                            <span className="text-[10px] text-slate-400 block">Insurance Valid</span>
                            <span className="font-bold text-emerald-700">
                              {liveVehicle.insuranceExpiry}
                            </span>
                          </div>
                          <div className="bg-white p-2 rounded-lg border border-slate-200/80">
                            <span className="text-[10px] text-slate-400 block">PUCC Valid</span>
                            <span className="font-bold text-slate-800">{liveVehicle.puccExpiry}</span>
                          </div>
                        </div>
                        <button
                          onClick={() => jumpToServiceTab('rto', liveVehicle.regNo)}
                          className="w-full rounded-lg border border-[#D97706] text-[#D97706] hover:bg-amber-50 py-2 text-xs font-bold flex items-center justify-center gap-1.5 transition cursor-pointer"
                        >
                          Open RC file
                          <ArrowRight className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    )}
                  </div>
                )}

                {/* Quick Footer Strip inside Hero Card */}
                <div className="flex items-center justify-between text-[11px] text-slate-500 pt-1 border-t border-slate-100">
                  <button
                    onClick={() => jumpToFastagTab('track')}
                    className="inline-flex items-center gap-1 hover:text-[#D97706] font-semibold cursor-pointer"
                  >
                    <Truck className="h-3.5 w-3.5" />
                    Track tag delivery
                  </button>
                  <button
                    onClick={() => jumpToFastagTab('kyc')}
                    className="inline-flex items-center gap-1 hover:text-[#D97706] font-semibold cursor-pointer"
                  >
                    <ShieldCheck className="h-3.5 w-3.5" />
                    Clear KYC hold
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
