import React, { useState } from 'react';
import {
  Building2,
  Camera,
  ShieldCheck,
  Zap,
  Navigation,
  CheckCircle2,
  ArrowUpRight,
  Send,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { CLIENT_NAMES } from '../data/mockData';
import { BusinessLead } from '../types';

const B2B_SOLUTIONS = [
  {
    id: 'smart-parking',
    title: 'Smart Parking Solution',
    speed: '3-Sec Entry',
    icon: Building2,
    desc: 'Automated boom barriers with FASTag & UPI payments, tenant-level slot allocation, and real-time occupancy dashboards.',
  },
  {
    id: 'access-mgmt',
    title: 'Access Management System',
    speed: '5-Sec Resident Entry',
    icon: ShieldCheck,
    desc: 'Seamless RFID access for gated societies & corporate parks with flat-level vehicle inventory and live visitor logs.',
  },
  {
    id: 'fastag-charging',
    title: 'FASTag Charging Solution',
    speed: '100% Cashless',
    icon: Zap,
    desc: 'Accept FASTag, UPI, cards, and digital passes with automated toll-grade reconciliation and zero leakage.',
  },
  {
    id: 'guidance',
    title: 'Parking Guidance System',
    speed: 'Live Bay Sensors',
    icon: Navigation,
    desc: 'Ultrasonic & LED bay indicators guiding drivers straight to open spots across malls, airports, and IT parks.',
  },
  {
    id: 'anpr',
    title: 'ANPR Number Plate AI',
    speed: '99.4% OCR Accuracy',
    icon: Camera,
    desc: 'High-resolution Automatic Number Plate Recognition cameras for barrier-free entry, enforcement, and fleet analytics.',
  },
];

const CASE_STUDIES = [
  {
    client: 'Phoenix Marketcity Mall',
    metric: '62% Faster Entry',
    summary: 'Eliminated weekend entry queues across 1,200+ bays using FASTag-enabled boom barriers and dynamic guidance.',
  },
  {
    client: 'Axalta Corporate Campus',
    metric: '100% Live Visibility',
    summary: 'Delivered real-time employee parking slot visibility and automated visitor access passes.',
  },
  {
    client: 'Emaar Palm Drive',
    metric: 'Zero Unauthorized Entry',
    summary: 'Automated resident vehicle access with RFID tags and instant security alerts for 1,500+ flats.',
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
    <section id="business" className="py-14 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-14">
      {/* Impact Stats Banner */}
      <div className="rounded-3xl bg-gradient-to-r from-[#0C0A09] via-[#1C1917] to-[#B45309] text-white p-8 sm:p-10 shadow-xl">
        <div className="text-center max-w-2xl mx-auto mb-8">
          <span className="text-xs font-bold uppercase tracking-widest text-sky-300">
            6+ Years • Pan-India Scale
          </span>
          <h2 className="text-2xl sm:text-3xl font-extrabold mt-1">
            Multitude of Solutions. Countless Happy Car Owners.
          </h2>
        </div>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 text-center">
          {[
            { num: '20 Million+', label: 'Cars Listed & Active' },
            { num: '100 Million+', label: 'FASTag Transactions' },
            { num: '50 Million+', label: 'Trusted Users' },
            { num: '1 Million+', label: 'Smart Parking Locations' },
          ].map((stat) => (
            <div key={stat.label} className="bg-white/10 backdrop-blur-sm rounded-2xl p-5 border border-white/15">
              <p className="text-2xl sm:text-3xl font-black text-white">{stat.num}</p>
              <p className="text-xs text-amber-200 mt-1 font-medium">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Park+ for Business Solutions + Interactive Demo Form */}
      <div className="grid lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-7 space-y-5">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-[#D97706]">
              Fastgo for Business
            </span>
            <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-[#0C0A09] mt-0.5">
              Enterprise Parking, ANPR & FASTag Access Control
            </h2>
            <p className="text-sm text-slate-500 mt-1">
              Trusted by Corporates, Gated Societies, Malls, Hotels, Airports, and Fleet Operators.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 gap-3.5">
            {B2B_SOLUTIONS.map((sol) => {
              const Icon = sol.icon;
              const selected = solution === sol.title;
              return (
                <button
                  key={sol.id}
                  type="button"
                  onClick={() => setSolution(sol.title)}
                  className={`text-left rounded-2xl border p-4 transition cursor-pointer ${
                    selected
                      ? 'border-[#D97706] bg-amber-50/50 shadow-sm'
                      : 'border-slate-200 bg-white hover:border-slate-300'
                  }`}
                >
                  <div className="flex items-center justify-between mb-2.5">
                    <div className="h-9 w-9 rounded-xl bg-amber-100 text-[#D97706] flex items-center justify-center">
                      <Icon className="h-5 w-5" />
                    </div>
                    <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-slate-100 text-slate-700">
                      {sol.speed}
                    </span>
                  </div>
                  <h3 className="text-sm font-extrabold text-slate-900">{sol.title}</h3>
                  <p className="text-xs text-slate-600 mt-1 leading-relaxed">{sol.desc}</p>
                </button>
              );
            })}
          </div>

          {/* Case Studies Strip */}
          <div className="grid sm:grid-cols-3 gap-3 pt-2">
            {CASE_STUDIES.map((cs) => (
              <div
                key={cs.client}
                className="rounded-xl border border-slate-200 bg-slate-50 p-3.5 space-y-1.5"
              >
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-extrabold uppercase text-emerald-700 bg-emerald-100 px-2 py-0.5 rounded">
                    {cs.metric}
                  </span>
                  <ArrowUpRight className="h-3.5 w-3.5 text-slate-400" />
                </div>
                <h4 className="text-xs font-extrabold text-slate-900">{cs.client}</h4>
                <p className="text-[11px] text-slate-600 leading-relaxed">{cs.summary}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Right Enterprise Lead Form */}
        <div className="lg:col-span-5 bg-white rounded-2xl border border-slate-200 shadow-lg p-6 space-y-4">
          <div>
            <h3 className="text-lg font-extrabold text-slate-900">
              Let Us Solve Your Parking & Fleet Needs
            </h3>
            <p className="text-xs text-slate-500 mt-0.5">
              Schedule a live hardware + dashboard demo for your property.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-1.5">
            {(['Corporates', 'Societies', 'Malls/Hotels', 'Parking owners'] as const).map((seg) => (
              <button
                key={seg}
                type="button"
                onClick={() => setSegment(seg)}
                className={`py-2 rounded-lg text-xs font-bold border transition cursor-pointer ${
                  segment === seg
                    ? 'bg-[#0C0A09] text-white border-[#0C0A09]'
                    : 'bg-slate-50 text-slate-600 border-slate-200 hover:bg-slate-100'
                }`}
              >
                {seg}
              </button>
            ))}
          </div>

          <form onSubmit={handleSubmit} className="space-y-3">
            <input
              type="text"
              required
              value={companyName}
              onChange={(e) => setCompanyName(e.target.value)}
              placeholder="Organization / Society / Mall Name"
              className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm focus:border-[#D97706] focus:outline-none"
            />
            <div className="grid grid-cols-2 gap-3">
              <input
                type="text"
                required
                value={contactName}
                onChange={(e) => setContactName(e.target.value)}
                placeholder="Your Full Name"
                className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm focus:border-[#D97706] focus:outline-none"
              />
              <input
                type="tel"
                required
                maxLength={10}
                value={phone}
                onChange={(e) => setPhone(e.target.value.replace(/\D/g, ''))}
                placeholder="Phone (10 digits)"
                className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm font-mono focus:border-[#D97706] focus:outline-none"
              />
            </div>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Work Email Address"
              className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm focus:border-[#D97706] focus:outline-none"
            />
            <div className="grid grid-cols-2 gap-3">
              <select
                value={solution}
                onChange={(e) => setSolution(e.target.value)}
                className="w-full rounded-xl border border-slate-300 px-3 py-2.5 text-xs font-semibold bg-white"
              >
                {B2B_SOLUTIONS.map((s) => (
                  <option key={s.id} value={s.title}>
                    {s.title}
                  </option>
                ))}
              </select>
              <select
                value={slotsCount}
                onChange={(e) => setSlotsCount(e.target.value)}
                className="w-full rounded-xl border border-slate-300 px-3 py-2.5 text-xs font-semibold bg-white"
              >
                <option>Under 100 Slots</option>
                <option>100 - 500 Slots</option>
                <option>500 - 2,000 Slots</option>
                <option>2,000+ Enterprise</option>
              </select>
            </div>

            <button
              type="submit"
              className="w-full rounded-xl bg-[#D97706] hover:bg-[#D97706] text-white py-3 text-sm font-bold shadow-md flex items-center justify-center gap-2 cursor-pointer transition"
            >
              <Send className="h-4 w-4" />
              Request Enterprise Demo
            </button>
          </form>

          {businessLeads.length > 0 && (
            <div className="rounded-xl bg-emerald-50 border border-emerald-200 p-3 text-xs text-emerald-800 flex items-center gap-2">
              <CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0" />
              <span>
                Latest Inquiry: <strong>{businessLeads[0].leadId}</strong> ({businessLeads[0].companyName})
              </span>
            </div>
          )}
        </div>
      </div>

      {/* Trusted Clients Marquee */}
      <div className="border-y border-slate-200 py-6 overflow-hidden">
        <p className="text-center text-xs font-bold uppercase tracking-widest text-slate-400 mb-4">
          Trusted by India&apos;s Leading Enterprises & Developers
        </p>
        <div className="overflow-hidden relative">
          <div className="animate-marquee flex items-center gap-8">
            {[...CLIENT_NAMES, ...CLIENT_NAMES].map((client, i) => (
              <span
                key={`${client}-${i}`}
                className="text-sm sm:text-base font-extrabold text-slate-400 hover:text-[#D97706] transition whitespace-nowrap px-4 py-1.5 rounded-lg bg-white border border-slate-200/70"
              >
                {client}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
