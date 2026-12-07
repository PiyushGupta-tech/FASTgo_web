import React, { useState } from 'react';
import {
  Building2,
  Camera,
  ShieldCheck,
  Zap,
  Navigation,
  CheckCircle2,
  Send,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { CLIENT_NAMES } from '../data/mockData';
import { BusinessLead } from '../types';

const B2B_SOLUTIONS = [
  {
    id: 'smart-parking',
    title: 'Smart Parking Solution',
    speed: '3s',
    speedLabel: 'gate cycle',
    icon: Building2,
    desc: 'Boom barriers that take FASTag & UPI, assign tenant bays, and stream live occupancy to your ops desk.',
  },
  {
    id: 'access-mgmt',
    title: 'Access Management System',
    speed: '5s',
    speedLabel: 'resident pass',
    icon: ShieldCheck,
    desc: 'RFID for gated societies & campuses with flat-wise vehicle maps and visitor trails security can audit.',
  },
  {
    id: 'fastag-charging',
    title: 'FASTag Charging Solution',
    speed: '0₹',
    speedLabel: 'cash leakage',
    icon: Zap,
    desc: 'Collect FASTag, UPI, cards and digital passes with toll-grade reconciliation baked into every session.',
  },
  {
    id: 'guidance',
    title: 'Parking Guidance System',
    speed: 'LED',
    speedLabel: 'bay guidance',
    icon: Navigation,
    desc: 'Ultrasonic sensors + overhead LEDs that steer drivers into open bays across malls, airports and IT parks.',
  },
  {
    id: 'anpr',
    title: 'ANPR Number Plate AI',
    speed: '99%',
    speedLabel: 'OCR hit rate',
    icon: Camera,
    desc: 'High-res plate cameras for barrier-free entry, enforcement alerts and fleet movement analytics.',
  },
];

const CASE_STUDIES = [
  {
    client: 'Phoenix Marketcity Mall',
    metric: '−62% entry wait',
    summary: 'Weekend queues across 1,200 bays collapsed after FASTag gates + dynamic bay guidance.',
  },
  {
    client: 'Axalta Corporate Campus',
    metric: 'Live bay map',
    summary: 'Employees see free slots in real time; visitors get auto-issued digital passes.',
  },
  {
    client: 'Emaar Palm Drive',
    metric: '0 ghost entries',
    summary: '1,500 flats on RFID with instant security pings for unrecognized plates.',
  },
];

export const BusinessSection: React.FC = () => {
  const { submitBusinessLead, businessLeads } = useApp();

  const [segment, setSegment] = useState<BusinessLead['segment']>('Corporates');
  const [companyName, setCompanyName] = useState('');
  const [contactName, setContactName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [solution, setSolution] = useState(B2B_SOLUTIONS[0].title);
  const [slotsCount, setSlotsCount] = useState('100 - 500 Slots');

  const active = B2B_SOLUTIONS.find((s) => s.title === solution) || B2B_SOLUTIONS[0];
  const ActiveIcon = active.icon;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!companyName.trim() || !contactName.trim() || !email.trim() || !phone.trim()) return;
    submitBusinessLead({
      companyName,
      contactName,
      email,
      phone,
      segment,
      solution,
      slotsCount,
    });
    setCompanyName('');
    setContactName('');
    setEmail('');
    setPhone('');
  };

  return (
    <section id="business" className="relative overflow-hidden">
      {/* Cinematic dark band */}
      <div className="bg-[#0C0A09] text-white pt-16 pb-20">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_20%_0%,rgba(217,119,6,0.22),transparent_45%),radial-gradient(ellipse_at_90%_40%,rgba(255,255,255,0.06),transparent_40%)]" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative space-y-12">
          <div className="grid lg:grid-cols-12 gap-8 items-end">
            <div className="lg:col-span-7 space-y-4">
              <p className="font-mono text-[11px] font-bold tracking-[0.22em] uppercase text-amber-400">
                // campus ops stack
              </p>
              <h2 className="font-display text-3xl sm:text-5xl font-extrabold leading-[1.05] max-w-2xl">
                Gates that think.
                <span className="block text-amber-300">Bays that talk back.</span>
              </h2>
              <p className="text-stone-400 text-sm sm:text-base max-w-xl leading-relaxed">
                Hardware + software for offices, societies, malls, hotels, airports and fleet yards —
                cashless entry without the weekend chaos.
              </p>
            </div>
            <div className="lg:col-span-5 grid grid-cols-2 gap-3">
              {[
                { num: '20M+', label: 'vehicles networked' },
                { num: '100M+', label: 'payments cleared' },
                { num: '50M+', label: 'drivers onboard' },
                { num: '1M+', label: 'bays instrumented' },
              ].map((s) => (
                <div
                  key={s.label}
                  className="rounded-xl border border-white/10 bg-white/5 px-4 py-3 backdrop-blur-sm"
                >
                  <p className="font-display text-2xl font-extrabold text-amber-300">{s.num}</p>
                  <p className="text-[11px] text-stone-400 mt-0.5 uppercase tracking-wide">{s.label}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Featured solution + selector rail */}
          <div className="grid lg:grid-cols-12 gap-4 min-h-[340px]">
            <div className="lg:col-span-7 relative overflow-hidden rounded-3xl border border-amber-500/30 bg-gradient-to-br from-[#1C1917] via-[#0C0A09] to-[#292524] p-6 sm:p-8 flex flex-col justify-between">
              <div className="absolute -right-8 -top-8 h-40 w-40 rounded-full bg-amber-400/20 blur-3xl" />
              <div className="relative flex items-start justify-between gap-4">
                <div className="h-12 w-12 rounded-2xl bg-amber-400 text-[#0C0A09] flex items-center justify-center">
                  <ActiveIcon className="h-6 w-6" />
                </div>
                <div className="text-right">
                  <p className="font-display text-5xl sm:text-6xl font-black text-white leading-none tracking-tight">
                    {active.speed}
                  </p>
                  <p className="text-[11px] uppercase tracking-[0.18em] text-amber-300/90 mt-1">
                    {active.speedLabel}
                  </p>
                </div>
              </div>
              <div className="relative mt-10 space-y-3">
                <p className="text-xs font-bold uppercase tracking-widest text-stone-500">
                  Active module
                </p>
                <h3 className="font-display text-2xl sm:text-3xl font-extrabold text-white">
                  {active.title}
                </h3>
                <p className="text-sm text-stone-300 leading-relaxed max-w-lg">{active.desc}</p>
              </div>
            </div>

            <div className="lg:col-span-5 flex flex-col gap-2">
              {B2B_SOLUTIONS.map((sol, idx) => {
                const Icon = sol.icon;
                const selected = solution === sol.title;
                return (
                  <button
                    key={sol.id}
                    type="button"
                    onClick={() => setSolution(sol.title)}
                    className={`group flex items-center gap-3 rounded-2xl border px-4 py-3.5 text-left transition cursor-pointer ${
                      selected
                        ? 'border-amber-400 bg-amber-400 text-[#0C0A09] shadow-[0_0_0_1px_rgba(251,191,36,0.4)]'
                        : 'border-white/10 bg-white/5 text-stone-200 hover:border-white/25 hover:bg-white/10'
                    }`}
                  >
                    <span
                      className={`font-mono text-[11px] font-bold w-6 ${
                        selected ? 'text-[#0C0A09]/60' : 'text-stone-500'
                      }`}
                    >
                      0{idx + 1}
                    </span>
                    <Icon className="h-4 w-4 shrink-0" />
                    <span className="flex-1 min-w-0">
                      <span className="block text-sm font-bold truncate">{sol.title}</span>
                      <span
                        className={`block text-[11px] mt-0.5 ${
                          selected ? 'text-[#0C0A09]/70' : 'text-stone-500'
                        }`}
                      >
                        {sol.speed} · {sol.speedLabel}
                      </span>
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Case studies as film strip */}
          <div className="grid md:grid-cols-3 gap-3">
            {CASE_STUDIES.map((cs) => (
              <div
                key={cs.client}
                className="rounded-2xl border border-white/10 bg-white/[0.03] p-4 hover:border-amber-400/40 transition"
              >
                <p className="font-mono text-xs font-bold text-amber-400">{cs.metric}</p>
                <h4 className="text-sm font-extrabold text-white mt-2">{cs.client}</h4>
                <p className="text-xs text-stone-400 mt-1.5 leading-relaxed">{cs.summary}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Work-order intake — not a generic white lead card */}
      <div className="bg-[#E7E5E4] pb-16 pt-4 relative z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-12 gap-0 overflow-hidden rounded-[1.5rem] border border-[#0C0A09] bg-[#FAFAF9] shadow-[16px_16px_0_0_#D97706]">
            {/* Ticket stub */}
            <div className="lg:col-span-4 bg-[#0C0A09] text-white p-6 sm:p-8 flex flex-col justify-between gap-8 relative">
              <div className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-1/2 hidden lg:flex flex-col gap-3">
                {Array.from({ length: 8 }).map((_, i) => (
                  <span key={i} className="h-3 w-3 rounded-full bg-[#E7E5E4]" />
                ))}
              </div>
              <div className="space-y-4">
                <p className="font-mono text-[10px] tracking-[0.25em] uppercase text-amber-400">
                  Work order · FASTgo OPS
                </p>
                <h3 className="font-display text-3xl font-extrabold leading-tight">
                  Request a
                  <span className="block text-amber-300">site walkthrough</span>
                </h3>
                <p className="text-sm text-stone-400 leading-relaxed">
                  We bring the boom-barrier kit + live dashboard. You bring the property plans.
                </p>
              </div>
              <div className="space-y-3 border-t border-white/10 pt-4">
                <p className="text-[10px] uppercase tracking-widest text-stone-500">Site type</p>
                <div className="grid grid-cols-1 gap-1.5">
                  {(['Corporates', 'Societies', 'Malls/Hotels', 'Parking owners'] as const).map(
                    (seg, i) => (
                      <button
                        key={seg}
                        type="button"
                        onClick={() => setSegment(seg)}
                        className={`flex items-center gap-3 rounded-lg px-3 py-2.5 text-left text-xs font-bold transition cursor-pointer ${
                          segment === seg
                            ? 'bg-amber-400 text-[#0C0A09]'
                            : 'bg-white/5 text-stone-300 hover:bg-white/10'
                        }`}
                      >
                        <span className="font-mono opacity-60">0{i + 1}</span>
                        {seg}
                      </button>
                    )
                  )}
                </div>
              </div>
            </div>

            {/* Form body */}
            <div className="lg:col-span-8 p-6 sm:p-8">
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid sm:grid-cols-2 gap-5">
                  <label className="block space-y-1.5 sm:col-span-2">
                    <span className="text-[10px] font-bold uppercase tracking-[0.16em] text-stone-500">
                      Property name
                    </span>
                    <input
                      type="text"
                      required
                      value={companyName}
                      onChange={(e) => setCompanyName(e.target.value)}
                      placeholder="e.g. Horizon Tech Park"
                      className="w-full border-0 border-b-2 border-stone-300 bg-transparent px-0 py-2.5 text-sm font-semibold text-[#0C0A09] placeholder:text-stone-400 focus:border-[#D97706] focus:outline-none rounded-none"
                    />
                  </label>
                  <label className="block space-y-1.5">
                    <span className="text-[10px] font-bold uppercase tracking-[0.16em] text-stone-500">
                      Point of contact
                    </span>
                    <input
                      type="text"
                      required
                      value={contactName}
                      onChange={(e) => setContactName(e.target.value)}
                      placeholder="Full name"
                      className="w-full border-0 border-b-2 border-stone-300 bg-transparent px-0 py-2.5 text-sm font-semibold text-[#0C0A09] placeholder:text-stone-400 focus:border-[#D97706] focus:outline-none rounded-none"
                    />
                  </label>
                  <label className="block space-y-1.5">
                    <span className="text-[10px] font-bold uppercase tracking-[0.16em] text-stone-500">
                      Mobile
                    </span>
                    <input
                      type="tel"
                      required
                      maxLength={10}
                      value={phone}
                      onChange={(e) => setPhone(e.target.value.replace(/\D/g, ''))}
                      placeholder="10-digit number"
                      className="w-full border-0 border-b-2 border-stone-300 bg-transparent px-0 py-2.5 text-sm font-mono font-semibold text-[#0C0A09] placeholder:text-stone-400 focus:border-[#D97706] focus:outline-none rounded-none"
                    />
                  </label>
                  <label className="block space-y-1.5 sm:col-span-2">
                    <span className="text-[10px] font-bold uppercase tracking-[0.16em] text-stone-500">
                      Work email
                    </span>
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@company.in"
                      className="w-full border-0 border-b-2 border-stone-300 bg-transparent px-0 py-2.5 text-sm font-semibold text-[#0C0A09] placeholder:text-stone-400 focus:border-[#D97706] focus:outline-none rounded-none"
                    />
                  </label>
                </div>

                <div className="grid sm:grid-cols-2 gap-4 pt-2">
                  <label className="block space-y-1.5">
                    <span className="text-[10px] font-bold uppercase tracking-[0.16em] text-stone-500">
                      Module
                    </span>
                    <select
                      value={solution}
                      onChange={(e) => setSolution(e.target.value)}
                      className="w-full rounded-none border-2 border-[#0C0A09] bg-white px-3 py-2.5 text-xs font-bold text-[#0C0A09]"
                    >
                      {B2B_SOLUTIONS.map((s) => (
                        <option key={s.id} value={s.title}>
                          {s.title}
                        </option>
                      ))}
                    </select>
                  </label>
                  <label className="block space-y-1.5">
                    <span className="text-[10px] font-bold uppercase tracking-[0.16em] text-stone-500">
                      Bay count
                    </span>
                    <select
                      value={slotsCount}
                      onChange={(e) => setSlotsCount(e.target.value)}
                      className="w-full rounded-none border-2 border-[#0C0A09] bg-white px-3 py-2.5 text-xs font-bold text-[#0C0A09]"
                    >
                      <option>Under 100 Slots</option>
                      <option>100 - 500 Slots</option>
                      <option>500 - 2,000 Slots</option>
                      <option>2,000+ Enterprise</option>
                    </select>
                  </label>
                </div>

                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-4 border-t border-dashed border-stone-300">
                  <p className="text-[11px] text-stone-500 max-w-xs">
                    Submitting opens a demo ticket for <strong className="text-[#0C0A09]">{segment}</strong>{' '}
                    · <strong className="text-[#0C0A09]">{solution}</strong>
                  </p>
                  <button
                    type="submit"
                    className="inline-flex items-center justify-center gap-2 rounded-none bg-[#D97706] hover:bg-[#B45309] text-white px-6 py-3.5 text-sm font-extrabold uppercase tracking-wide cursor-pointer transition"
                  >
                    <Send className="h-4 w-4" />
                    File demo ticket
                  </button>
                </div>
              </form>

              {businessLeads.length > 0 && (
                <div className="mt-5 rounded-lg bg-[#0C0A09] text-amber-200 p-3 text-xs font-mono flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 text-emerald-400 shrink-0" />
                  <span>
                    TICKET {businessLeads[0].leadId} logged for {businessLeads[0].companyName}
                  </span>
                </div>
              )}
            </div>
          </div>

          <div className="mt-10 border-y border-stone-300 py-6 overflow-hidden">
            <p className="text-center text-xs font-bold uppercase tracking-widest text-stone-500 mb-4">
              Teams already running on Fastgo
            </p>
            <div className="overflow-hidden relative">
              <div className="animate-marquee flex items-center gap-8">
                {[...CLIENT_NAMES, ...CLIENT_NAMES].map((client, i) => (
                  <span
                    key={`${client}-${i}`}
                    className="text-sm sm:text-base font-extrabold text-stone-400 hover:text-[#D97706] transition whitespace-nowrap px-4 py-1.5 bg-[#FAFAF9] border border-stone-300"
                  >
                    {client}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
