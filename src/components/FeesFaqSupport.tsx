import React, { useState } from 'react';
import {
  ChevronDown,
  Search,
  PhoneCall,
  MessageCircle,
  Mail,
  AlertTriangle,
  CheckCircle2,
  FileSpreadsheet,
} from 'lucide-react';
import { VEHICLE_CLASS_FEES, FAQ_ITEMS } from '../data/mockData';
import { useApp } from '../context/AppContext';

export const FeesFaqSupport: React.FC = () => {
  const { submitGrievance, grievances, selectedRegNo } = useApp();

  const [faqQuery, setFaqQuery] = useState('');
  const [faqCategory, setFaqCategory] = useState('All');
  const [openFaqIdx, setOpenFaqIdx] = useState<number | null>(0);

  // Grievance form
  const [grvRegNo, setGrvRegNo] = useState(selectedRegNo);
  const [grvMobile, setGrvMobile] = useState('9876543210');
  const [grvCategory, setGrvCategory] = useState('Wrong / Double Toll Deduction');
  const [grvPlaza, setGrvPlaza] = useState('');
  const [grvDesc, setGrvDesc] = useState('');

  const categories = ['All', ...Array.from(new Set(FAQ_ITEMS.map((f) => f.category)))];

  const filteredFaqs = FAQ_ITEMS.filter((item) => {
    const matchesCat = faqCategory === 'All' || item.category === faqCategory;
    const q = faqQuery.trim().toLowerCase();
    const matchesQuery =
      !q || item.q.toLowerCase().includes(q) || item.a.toLowerCase().includes(q);
    return matchesCat && matchesQuery;
  });

  const handleGrievanceSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!grvRegNo.trim() || !grvDesc.trim()) return;
    submitGrievance({
      regNo: grvRegNo,
      mobile: grvMobile,
      category: grvCategory,
      tollPlaza: grvPlaza,
      description: grvDesc,
    });
    setGrvPlaza('');
    setGrvDesc('');
  };

  return (
    <section id="fees-faq" className="bg-[#FAFAF9]/80 border-t border-[#E7E5E4] py-14">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-14">
        {/* Schedule of Fees & Charges */}
        <div className="space-y-5">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
            <div>
              <p className="font-mono text-[10px] tracking-[0.22em] uppercase text-[#D97706]">
                // billing matrix
              </p>
              <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-[#0C0A09] mt-1.5 flex items-center gap-2">
                <FileSpreadsheet className="h-6 w-6 text-[#D97706]" />
                NETC tag issuance and deposit schedule
              </h2>
            </div>
            <div className="rounded-xl border border-amber-200 bg-amber-50 px-3 py-2 max-w-sm">
              <p className="text-[11px] text-amber-900 leading-relaxed">
                Security deposit is refundable at closure. No annual maintenance fee is charged.
              </p>
            </div>
          </div>

          <div className="bg-white rounded-2xl border border-stone-300 shadow-sm overflow-x-auto">
            <table className="w-full text-left text-xs sm:text-sm">
              <thead className="bg-[#0C0A09] text-white text-[11px] uppercase tracking-wide">
                <tr>
                  <th className="px-4 py-3.5">Class Code</th>
                  <th className="px-4 py-3.5">Vehicle Category</th>
                  <th className="px-4 py-3.5">Tag Band</th>
                  <th className="px-4 py-3.5 text-right">Issuance</th>
                  <th className="px-4 py-3.5 text-right">Security Deposit</th>
                  <th className="px-4 py-3.5 text-right">Starting Balance</th>
                  <th className="px-4 py-3.5 text-center">Fulfilment</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-stone-200">
                {VEHICLE_CLASS_FEES.map((row) => (
                  <tr key={row.code} className="hover:bg-amber-50/30 transition">
                    <td className="px-4 py-3 font-mono font-bold text-[#D97706]">{row.code}</td>
                    <td className="px-4 py-3">
                      <p className="font-bold text-slate-900">{row.name}</p>
                      <p className="text-[11px] text-slate-500">{row.examples}</p>
                    </td>
                    <td className="px-4 py-3">
                      <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-700">
                        <span
                          className="h-3 w-3 rounded-full border border-black/10"
                          style={{ backgroundColor: row.colorHex }}
                        />
                        {row.tagColor}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-right font-semibold text-[#0C0A09]">₹{row.issuanceFee}</td>
                    <td className="px-4 py-3 text-right font-semibold text-[#0C0A09]">₹{row.securityDeposit}</td>
                    <td className="px-4 py-3 text-right font-bold text-emerald-700">
                      ₹{row.minBalance}
                    </td>
                    <td className="px-4 py-3 text-center">
                      <span
                        className={`text-[11px] font-bold px-2.5 py-0.5 rounded-full ${
                          row.onlineEligible
                            ? 'bg-emerald-100 text-emerald-800'
                            : 'bg-stone-100 text-stone-600'
                        }`}
                      >
                        {row.onlineEligible ? 'Online + Branch' : 'Branch / Fleet'}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-[11px] text-stone-500">
            Indicative schedule for demo purposes. Issuer-bank or regulatory updates may revise fee slabs.
          </p>
        </div>

        {/* Knowledge base + dispute intake */}
        <div className="rounded-[1.75rem] border border-[#0C0A09] overflow-hidden bg-[#0C0A09] shadow-[12px_12px_0_0_#D97706]">
          <div className="grid lg:grid-cols-12">
            <div className="lg:col-span-4 border-b lg:border-b-0 lg:border-r border-white/10 p-6 sm:p-7 space-y-6">
              <div>
                <p className="font-mono text-[10px] tracking-[0.22em] uppercase text-amber-400">
                  // knowledge base
                </p>
                <h3 className="font-display text-2xl sm:text-3xl font-extrabold text-white mt-2 leading-tight">
                  Field notes for
                  <span className="block text-amber-300">everyday drivers</span>
                </h3>
                <p className="text-xs text-stone-400 mt-2 leading-relaxed">
                  Filter by topic or type a keyword. Answers open inline — no popup maze.
                </p>
              </div>

              <div className="relative">
                <Search className="h-4 w-4 text-stone-500 absolute left-0 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={faqQuery}
                  onChange={(e) => setFaqQuery(e.target.value)}
                  placeholder="Filter: KYC, pass, wallet…"
                  className="w-full border-0 border-b border-white/20 bg-transparent pl-7 pr-2 py-2.5 text-sm text-white placeholder:text-stone-500 focus:border-amber-400 focus:outline-none rounded-none"
                />
              </div>

              <div className="space-y-1">
                {categories.map((cat, i) => (
                  <button
                    key={cat}
                    onClick={() => {
                      setFaqCategory(cat);
                      setOpenFaqIdx(0);
                    }}
                    className={`w-full flex items-center gap-3 rounded-lg px-3 py-2.5 text-left text-xs font-bold transition cursor-pointer ${
                      faqCategory === cat
                        ? 'bg-amber-400 text-[#0C0A09]'
                        : 'text-stone-300 hover:bg-white/5'
                    }`}
                  >
                    <span className="font-mono opacity-60 w-5">
                      {cat === 'All' ? '••' : String(i).padStart(2, '0')}
                    </span>
                    {cat}
                  </button>
                ))}
              </div>
            </div>

            <div className="lg:col-span-8 bg-[#FAFAF9] p-5 sm:p-7">
              {filteredFaqs.length === 0 ? (
                <p className="text-sm text-stone-500 py-10 text-center">
                  Nothing matched that filter. Try another keyword.
                </p>
              ) : (
                <ol className="divide-y divide-stone-200">
                  {filteredFaqs.map((faq, idx) => {
                    const isOpen = openFaqIdx === idx;
                    return (
                      <li key={faq.q}>
                        <button
                          type="button"
                          onClick={() => setOpenFaqIdx(isOpen ? null : idx)}
                          className="w-full flex items-start gap-4 py-4 text-left cursor-pointer group"
                        >
                          <span className="font-mono text-xs font-bold text-amber-600 mt-0.5 w-7 shrink-0">
                            {String(idx + 1).padStart(2, '0')}
                          </span>
                          <span className="flex-1 min-w-0">
                            <span className="flex items-start justify-between gap-3">
                              <span className="font-display text-sm sm:text-base font-bold text-[#0C0A09] group-hover:text-[#B45309] transition">
                                {faq.q}
                              </span>
                              <ChevronDown
                                className={`h-4 w-4 text-stone-400 shrink-0 transition-transform mt-1 ${
                                  isOpen ? 'rotate-180 text-amber-600' : ''
                                }`}
                              />
                            </span>
                            <span className="mt-1 inline-block text-[10px] font-bold uppercase tracking-wider text-stone-400">
                              {faq.category}
                            </span>
                            {isOpen && (
                              <span className="mt-3 block text-sm text-stone-600 leading-relaxed border-l-2 border-amber-400 pl-3">
                                {faq.a}
                              </span>
                            )}
                          </span>
                        </button>
                      </li>
                    );
                  })}
                </ol>
              )}
            </div>
          </div>
        </div>

        {/* Dispute desk + helplines */}
        <div id="support" className="grid lg:grid-cols-12 gap-6 items-start">
          <div className="lg:col-span-7 rounded-2xl border-2 border-[#0C0A09] bg-white p-5 sm:p-6 space-y-4">
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="font-mono text-[10px] tracking-[0.2em] uppercase text-[#D97706]">
                  // dispute desk
                </p>
                <h4 className="font-display text-xl font-extrabold text-[#0C0A09] mt-1">
                  Log a plaza issue
                </h4>
              </div>
              <AlertTriangle className="h-5 w-5 text-[#EA580C] shrink-0" />
            </div>
            <form onSubmit={handleGrievanceSubmit} className="space-y-4">
              <div className="grid sm:grid-cols-2 gap-4">
                <label className="block space-y-1">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-stone-500">
                    Plate
                  </span>
                  <input
                    type="text"
                    required
                    value={grvRegNo}
                    onChange={(e) => setGrvRegNo(e.target.value.toUpperCase())}
                    placeholder="MH12DE1433"
                    className="w-full border-0 border-b-2 border-stone-300 bg-transparent px-0 py-2 text-sm font-mono font-bold uppercase focus:border-[#D97706] focus:outline-none rounded-none"
                  />
                </label>
                <label className="block space-y-1">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-stone-500">
                    Mobile
                  </span>
                  <input
                    type="tel"
                    required
                    maxLength={10}
                    value={grvMobile}
                    onChange={(e) => setGrvMobile(e.target.value.replace(/\D/g, ''))}
                    placeholder="10 digits"
                    className="w-full border-0 border-b-2 border-stone-300 bg-transparent px-0 py-2 text-sm font-mono focus:border-[#D97706] focus:outline-none rounded-none"
                  />
                </label>
              </div>
              <label className="block space-y-1">
                <span className="text-[10px] font-bold uppercase tracking-wider text-stone-500">
                  Issue type
                </span>
                <select
                  value={grvCategory}
                  onChange={(e) => setGrvCategory(e.target.value)}
                  className="w-full border-2 border-[#0C0A09] bg-white px-3 py-2.5 text-xs font-bold rounded-none"
                >
                  <option>Wrong / Double Toll Deduction</option>
                  <option>Tag Blacklisted Despite Sufficient Balance</option>
                  <option>Toll Plaza Not Accepting / Reading FASTag</option>
                  <option>Wallet Closure & Security Deposit Refund</option>
                  <option>Monthly / Annual Pass Not Applied</option>
                </select>
              </label>
              <label className="block space-y-1">
                <span className="text-[10px] font-bold uppercase tracking-wider text-stone-500">
                  Plaza (optional)
                </span>
                <input
                  type="text"
                  value={grvPlaza}
                  onChange={(e) => setGrvPlaza(e.target.value)}
                  placeholder="e.g. Khalapur"
                  className="w-full border-0 border-b-2 border-stone-300 bg-transparent px-0 py-2 text-sm focus:border-[#D97706] focus:outline-none rounded-none"
                />
              </label>
              <label className="block space-y-1">
                <span className="text-[10px] font-bold uppercase tracking-wider text-stone-500">
                  What happened
                </span>
                <textarea
                  rows={3}
                  required
                  value={grvDesc}
                  onChange={(e) => setGrvDesc(e.target.value)}
                  placeholder="Date, amount, UTR if you have it…"
                  className="w-full border-2 border-stone-300 bg-stone-50 px-3 py-2 text-xs focus:border-[#D97706] focus:outline-none rounded-none"
                />
              </label>
              <button
                type="submit"
                className="rounded-none bg-[#0C0A09] hover:bg-[#292524] text-amber-300 px-5 py-3 text-xs font-extrabold uppercase tracking-wide cursor-pointer"
              >
                File dispute ticket
              </button>
            </form>

            {grievances.length > 0 && (
              <div className="bg-[#0C0A09] text-amber-200 p-3 text-xs font-mono flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 text-emerald-400 shrink-0" />
                <span>
                  {grievances[0].ticketId} · {grievances[0].status}
                </span>
              </div>
            )}
          </div>

          <div className="lg:col-span-5 rounded-2xl bg-[#1C1917] text-white p-5 sm:p-6 space-y-4">
            <h4 className="font-display text-lg font-extrabold">Always-on lines</h4>
            <ul className="space-y-3 text-xs">
              <li className="flex items-center justify-between gap-3 border-b border-white/10 pb-3">
                <span className="flex items-center gap-2 text-stone-300">
                  <PhoneCall className="h-4 w-4 text-amber-300" />
                  NHAI plaza
                </span>
                <span className="font-mono font-extrabold text-amber-300 text-sm">1033</span>
              </li>
              <li className="flex items-center justify-between gap-3 border-b border-white/10 pb-3">
                <span className="flex items-center gap-2 text-stone-300">
                  <PhoneCall className="h-4 w-4 text-sky-300" />
                  Missed-call balance
                </span>
                <span className="font-mono font-bold">720-805-3999</span>
              </li>
              <li className="flex items-center justify-between gap-3 border-b border-white/10 pb-3">
                <span className="flex items-center gap-2 text-stone-300">
                  <MessageCircle className="h-4 w-4 text-emerald-400" />
                  WhatsApp top-up
                </span>
                <span className="font-mono font-bold">70-700-222-22</span>
              </li>
              <li className="flex items-center justify-between gap-3">
                <span className="flex items-center gap-2 text-stone-300">
                  <Mail className="h-4 w-4 text-amber-300" />
                  Toll-free desk
                </span>
                <span className="font-mono font-bold">1800-120-1243</span>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
};
