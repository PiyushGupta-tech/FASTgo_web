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
            <div className="space-y-4">
              <p className="font-display text-5xl sm:text-6xl lg:text-7xl font-black tracking-[-0.04em] text-white leading-[0.9]">
                FAST<span className="text-amber-400">go</span>
              </p>
              <p className="font-display text-sm sm:text-base font-bold tracking-wide text-amber-200/95 uppercase">
                {accountMode === 'corporate'
                  ? 'Fleet control for shared wallets & bulk tag rollout'
                  : 'Your roadside operations layer for Indian vehicles'}
              </p>
            </div>

            <h1 className="font-display text-3xl sm:text-4xl lg:text-[2.85rem] font-extrabold italic tracking-[-0.03em] leading-[1.12] text-white max-w-xl">
              Stop juggling five apps.{' '}
              <span className="text-amber-300 italic">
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
            <div
              className="relative rounded-none sm:rounded-2xl bg-stone-950/85 backdrop-blur-md text-stone-100 border border-amber-500/30 shadow-[0_0_0_1px_rgba(0,0,0,0.6),0_28px_70px_rgba(0,0,0,0.55)] overflow-hidden animate-rise-in"
              style={{ animationDelay: '120ms' }}
            >
              <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-amber-400/70 to-transparent" />

              {/* Console title strip */}
              <div className="flex items-center justify-between px-4 sm:px-5 py-2.5 border-b border-white/10 bg-black/40">
                <div className="flex items-center gap-2">
                  <span className="h-1.5 w-1.5 rounded-full bg-amber-400 animate-pulse" />
                  <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-amber-300">
                    plate-desk <span className="text-stone-500">// console</span>
                  </p>
                </div>
                <p className="font-mono text-[10px] uppercase tracking-widest text-stone-500">
                  live feed
                </p>
              </div>

              <div className="flex flex-col lg:flex-row">
                {/* Mode switch — vertical on desktop, chip row on mobile */}
                <div
                  role="tablist"
                  aria-label="Lookup mode"
                  className="flex lg:flex-col gap-2 p-3 sm:p-4 overflow-x-auto lg:overflow-visible border-b lg:border-b-0 lg:border-r border-white/10 lg:w-32 shrink-0"
                >
                  {[
                    { id: 'fastag' as HeroTab, label: 'Tag', icon: Zap },
                    { id: 'challan' as HeroTab, label: 'Fines', icon: FileWarning },
                    { id: 'rto' as HeroTab, label: 'RC', icon: Car },
                  ].map((tab) => {
                    const Icon = tab.icon;
                    const active = activeTab === tab.id;
                    return (
                      <button
                        key={tab.id}
                        type="button"
                        role="tab"
                        aria-selected={active}
                        onClick={() => setActiveTab(tab.id)}
                        className={`inline-flex items-center gap-2 rounded-full px-3.5 py-2 font-mono text-xs font-bold uppercase tracking-wider whitespace-nowrap transition cursor-pointer border ${
                          active
                            ? 'bg-amber-400 text-stone-950 border-amber-300 shadow-[0_0_18px_rgba(251,191,36,0.35)]'
                            : 'bg-transparent text-stone-400 border-stone-700 hover:text-amber-200 hover:border-amber-500/50'
                        }`}
                      >
                        <Icon className="h-3.5 w-3.5" />
                        {tab.label}
                      </button>
                    );
                  })}
                </div>

                <div className="flex-1 min-w-0 p-4 sm:p-6 space-y-5">
                  <form onSubmit={handleLookup} className="space-y-3">
                    <label
                      htmlFor="plate-desk-input"
                      className="block font-mono text-[10px] uppercase tracking-[0.22em] text-stone-500"
                    >
                      &gt; plate number
                    </label>
                    <input
                      id="plate-desk-input"
                      type="text"
                      value={plateInput}
                      onChange={(e) => setPlateInput(e.target.value.toUpperCase())}
                      placeholder="MH12DE1433"
                      autoComplete="off"
                      spellCheck={false}
                      className="w-full rounded-md bg-black/60 border border-stone-700 focus:border-amber-400 focus:ring-1 focus:ring-amber-400/40 focus:outline-none px-4 py-3.5 font-mono font-bold text-lg tracking-[0.18em] uppercase text-amber-100 placeholder:text-stone-700"
                    />
                    <button
                      type="submit"
                      className="w-full inline-flex items-center justify-center gap-2 rounded-md bg-amber-400 hover:bg-amber-300 text-stone-950 px-5 py-3 font-mono text-sm font-extrabold uppercase tracking-widest transition cursor-pointer"
                    >
                      <Search className="h-4 w-4" />
                      Scan plate
                    </button>

                    <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 pt-1 text-[11px]">
                      <span className="font-mono uppercase tracking-widest text-stone-600">
                        try
                      </span>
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
                          className="font-mono font-semibold text-stone-400 hover:text-amber-300 underline underline-offset-4 decoration-stone-600 hover:decoration-amber-400 transition cursor-pointer"
                        >
                          {plate}
                        </button>
                      ))}
                    </div>
                  </form>

                  {/* Live readout */}
                  {liveVehicle && (
                    <div className="border-t border-dashed border-white/15 pt-5 space-y-5 animate-fade-in-up">
                      <div className="flex flex-wrap items-start justify-between gap-2">
                        <div className="min-w-0">
                          <div className="flex flex-wrap items-center gap-2.5">
                            <span className="font-mono font-extrabold text-lg tracking-wider text-white">
                              {liveVehicle.regNo}
                            </span>
                            <span
                              className={`font-mono text-[10px] font-bold uppercase tracking-widest px-2 py-0.5 rounded border ${
                                liveVehicle.tagStatus === 'Active'
                                  ? 'text-emerald-300 border-emerald-500/40 bg-emerald-500/10'
                                  : liveVehicle.tagStatus === 'Low Balance'
                                  ? 'text-amber-300 border-amber-500/40 bg-amber-500/10'
                                  : 'text-rose-300 border-rose-500/40 bg-rose-500/10'
                              }`}
                            >
                              {liveVehicle.tagStatus}
                            </span>
                          </div>
                          <p className="text-xs text-stone-500 mt-1 truncate">
                            {liveVehicle.makeModel} · {liveVehicle.issuerBank}
                          </p>
                        </div>
                        {hasSearched && (
                          <span className="inline-flex items-center gap-1 font-mono text-[10px] uppercase tracking-widest text-emerald-400">
                            <CheckCircle2 className="h-3 w-3" />
                            scan ok
                          </span>
                        )}
                      </div>

                      {activeTab === 'fastag' && (
                        <div className="space-y-5">
                          <div>
                            <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-stone-500">
                              Wallet balance
                            </p>
                            <p className="mt-1 font-mono text-5xl sm:text-6xl font-extrabold tracking-tight text-amber-300 tabular-nums">
                              <span className="text-2xl sm:text-3xl text-amber-500/70 mr-1">₹</span>
                              {liveVehicle.walletBalance.toLocaleString('en-IN')}
                            </p>
                            <div
                              className="mt-3 h-1.5 rounded-full bg-white/10 overflow-hidden"
                              role="progressbar"
                              aria-label="Wallet balance against comfort line"
                              aria-valuemin={0}
                              aria-valuemax={100}
                              aria-valuenow={Math.round(
                                Math.min(100, Math.max(0, (liveVehicle.walletBalance / 2000) * 100))
                              )}
                            >
                              <div
                                className="h-full rounded-full bg-gradient-to-r from-amber-600 to-amber-300"
                                style={{
                                  width: `${Math.min(
                                    100,
                                    Math.max(0, (liveVehicle.walletBalance / 2000) * 100)
                                  )}%`,
                                }}
                              />
                            </div>
                            <p className="mt-1 font-mono text-[10px] text-stone-600">
                              meter scale: ₹2,000 comfort line
                            </p>
                          </div>

                          <div className="space-y-3.5">
                            <div>
                              <div className="flex items-center justify-between font-mono text-[11px] uppercase tracking-wider">
                                <span className="text-stone-400">KYC level</span>
                                <span
                                  className={
                                    liveVehicle.kycStatus === 'Full KYC'
                                      ? 'text-emerald-300'
                                      : 'text-rose-300'
                                  }
                                >
                                  {liveVehicle.kycStatus}
                                </span>
                              </div>
                              <div className="mt-1.5 h-1 rounded-full bg-white/10 overflow-hidden">
                                <div
                                  className={`h-full rounded-full ${
                                    liveVehicle.kycStatus === 'Full KYC'
                                      ? 'bg-emerald-400'
                                      : 'bg-rose-400'
                                  }`}
                                  style={{
                                    width: liveVehicle.kycStatus === 'Full KYC' ? '100%' : '35%',
                                  }}
                                />
                              </div>
                            </div>
                            <div>
                              <div className="flex items-center justify-between font-mono text-[11px] uppercase tracking-wider">
                                <span className="text-stone-400">Autopilot</span>
                                <span
                                  className={
                                    liveVehicle.autoRecharge.enabled
                                      ? 'text-amber-300'
                                      : 'text-stone-500'
                                  }
                                >
                                  {liveVehicle.autoRecharge.enabled
                                    ? `armed · +₹${liveVehicle.autoRecharge.amount}`
                                    : 'standby'}
                                </span>
                              </div>
                              <div className="mt-1.5 h-1 rounded-full bg-white/10 overflow-hidden">
                                <div
                                  className={`h-full rounded-full ${
                                    liveVehicle.autoRecharge.enabled ? 'bg-amber-400' : 'bg-stone-600'
                                  }`}
                                  style={{
                                    width: liveVehicle.autoRecharge.enabled ? '100%' : '12%',
                                  }}
                                />
                              </div>
                            </div>
                          </div>

                          <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
                            <button
                              type="button"
                              onClick={() => jumpToFastagTab('recharge', liveVehicle.regNo)}
                              className="inline-flex items-center gap-1.5 rounded border border-amber-400/60 hover:bg-amber-400/10 text-amber-200 px-3.5 py-1.5 font-mono text-xs font-bold uppercase tracking-wider transition cursor-pointer"
                            >
                              <Zap className="h-3.5 w-3.5" />
                              Top up
                            </button>
                            {liveVehicle.kycStatus !== 'Full KYC' ? (
                              <button
                                type="button"
                                onClick={() => jumpToFastagTab('kyc', liveVehicle.regNo)}
                                className="inline-flex items-center gap-1.5 font-mono text-xs font-bold uppercase tracking-wider text-rose-300 hover:text-rose-200 underline underline-offset-4 decoration-rose-400/50 cursor-pointer"
                              >
                                <ShieldCheck className="h-3.5 w-3.5" />
                                Complete V-KYC
                              </button>
                            ) : (
                              <button
                                type="button"
                                onClick={() => jumpToFastagTab('auto-recharge', liveVehicle.regNo)}
                                className="inline-flex items-center gap-1.5 font-mono text-xs font-bold uppercase tracking-wider text-stone-300 hover:text-amber-200 underline underline-offset-4 decoration-stone-600 hover:decoration-amber-400 cursor-pointer"
                              >
                                <RefreshCw className="h-3.5 w-3.5" />
                                Tune autopilot
                              </button>
                            )}
                          </div>
                        </div>
                      )}

                      {activeTab === 'challan' && (
                        <div className="space-y-5">
                          <div>
                            <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-stone-500">
                              Outstanding fines
                            </p>
                            <p
                              className={`mt-1 font-mono text-5xl sm:text-6xl font-extrabold tracking-tight tabular-nums ${
                                pendingChallans.length > 0 ? 'text-amber-300' : 'text-emerald-300'
                              }`}
                            >
                              <span className="text-2xl sm:text-3xl opacity-60 mr-1">₹</span>
                              {pendingTotal.toLocaleString('en-IN')}
                            </p>
                          </div>

                          <div>
                            <div className="flex items-center justify-between font-mono text-[11px] uppercase tracking-wider">
                              <span className="text-stone-400">Cleared</span>
                              <span className="text-stone-300">
                                {liveChallans.length - pendingChallans.length} / {liveChallans.length}
                              </span>
                            </div>
                            <div className="mt-1.5 h-1 rounded-full bg-white/10 overflow-hidden">
                              <div
                                className="h-full rounded-full bg-emerald-400"
                                style={{
                                  width: `${
                                    liveChallans.length === 0
                                      ? 100
                                      : ((liveChallans.length - pendingChallans.length) /
                                          liveChallans.length) *
                                        100
                                  }%`,
                                }}
                              />
                            </div>
                          </div>

                          {pendingChallans.length > 0 ? (
                            <p className="flex items-start gap-2 text-xs text-amber-200/90">
                              <AlertTriangle className="h-4 w-4 text-amber-400 shrink-0 mt-px" />
                              {pendingChallans.length} pending e-challan
                              {pendingChallans.length > 1 ? 's' : ''}. Settle online to stay clear of
                              court penalties.
                            </p>
                          ) : (
                            <p className="flex items-start gap-2 text-xs text-emerald-300">
                              <CheckCircle2 className="h-4 w-4 shrink-0 mt-px" />
                              No pending traffic challans for {liveVehicle.regNo}.
                            </p>
                          )}

                          <button
                            type="button"
                            onClick={() => jumpToServiceTab('challan', liveVehicle.regNo)}
                            className="inline-flex items-center gap-1.5 rounded border border-amber-400/60 hover:bg-amber-400/10 text-amber-200 px-3.5 py-1.5 font-mono text-xs font-bold uppercase tracking-wider transition cursor-pointer"
                          >
                            Open fine desk
                            <ArrowRight className="h-3.5 w-3.5" />
                          </button>
                        </div>
                      )}

                      {activeTab === 'rto' && (
                        <div className="space-y-5">
                          <dl className="divide-y divide-white/10 border-y border-white/10 text-xs">
                            {[
                              { k: 'Owner', v: liveVehicle.ownerName, tone: 'text-stone-100' },
                              { k: 'RTO office', v: liveVehicle.rtoOffice, tone: 'text-stone-100' },
                              {
                                k: 'Insurance till',
                                v: liveVehicle.insuranceExpiry,
                                tone: 'text-emerald-300',
                              },
                              { k: 'PUCC till', v: liveVehicle.puccExpiry, tone: 'text-stone-100' },
                            ].map((row) => (
                              <div
                                key={row.k}
                                className="flex items-baseline justify-between gap-4 py-2.5"
                              >
                                <dt className="font-mono text-[10px] uppercase tracking-[0.18em] text-stone-500">
                                  {row.k}
                                </dt>
                                <dd className={`font-semibold text-right ${row.tone}`}>{row.v}</dd>
                              </div>
                            ))}
                          </dl>
                          <button
                            type="button"
                            onClick={() => jumpToServiceTab('rto', liveVehicle.regNo)}
                            className="inline-flex items-center gap-1.5 rounded border border-amber-400/60 hover:bg-amber-400/10 text-amber-200 px-3.5 py-1.5 font-mono text-xs font-bold uppercase tracking-wider transition cursor-pointer"
                          >
                            Open RC file
                            <ArrowRight className="h-3.5 w-3.5" />
                          </button>
                        </div>
                      )}
                    </div>
                  )}

                  {/* Console footer */}
                  <div className="flex flex-wrap items-center gap-x-5 gap-y-2 pt-4 border-t border-white/10 text-[11px]">
                    <button
                      type="button"
                      onClick={() => jumpToFastagTab('track')}
                      className="inline-flex items-center gap-1.5 text-stone-400 hover:text-amber-300 underline underline-offset-4 decoration-stone-700 hover:decoration-amber-400 cursor-pointer"
                    >
                      <Truck className="h-3.5 w-3.5" />
                      Track tag delivery
                    </button>
                    <button
                      type="button"
                      onClick={() => jumpToFastagTab('kyc')}
                      className="inline-flex items-center gap-1.5 text-stone-400 hover:text-amber-300 underline underline-offset-4 decoration-stone-700 hover:decoration-amber-400 cursor-pointer"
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
      </div>
    </section>
  );
};
