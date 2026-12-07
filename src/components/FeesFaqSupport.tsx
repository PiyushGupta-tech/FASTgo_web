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
        <div className="space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-[#D97706]">
                Transparent Banking Tariffs
              </span>
              <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-[#0C0A09] mt-0.5 flex items-center gap-2">
                <FileSpreadsheet className="h-6 w-6 text-[#D97706]" />
                NETC FASTag Fees & Security Deposit Schedule
              </h2>
            </div>
            <p className="text-xs text-slate-500">
              Security deposit is 100% refundable upon tag closure. Zero annual maintenance fee.
            </p>
          </div>

          <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-x-auto">
            <table className="w-full text-left text-xs sm:text-sm">
              <thead className="bg-[#0C0A09] text-white text-xs uppercase">
                <tr>
                  <th className="px-4 py-3.5">Class</th>
                  <th className="px-4 py-3.5">Vehicle Category</th>
                  <th className="px-4 py-3.5">Tag Color</th>
                  <th className="px-4 py-3.5 text-right">Issuance Fee</th>
                  <th className="px-4 py-3.5 text-right">Security Deposit</th>
                  <th className="px-4 py-3.5 text-right">Min. Initial Balance</th>
                  <th className="px-4 py-3.5 text-center">Channel</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                {VEHICLE_CLASS_FEES.map((row) => (
                  <tr key={row.code} className="hover:bg-slate-50 transition">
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
                    <td className="px-4 py-3 text-right font-semibold">₹{row.issuanceFee}</td>
                    <td className="px-4 py-3 text-right font-semibold">₹{row.securityDeposit}</td>
                    <td className="px-4 py-3 text-right font-bold text-emerald-700">
                      ₹{row.minBalance}
                    </td>
                    <td className="px-4 py-3 text-center">
                      <span
                        className={`text-[11px] font-bold px-2.5 py-0.5 rounded-full ${
                          row.onlineEligible
                            ? 'bg-emerald-100 text-emerald-800'
                            : 'bg-slate-100 text-slate-600'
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
        </div>

        {/* FAQs + Grievance Support Split */}
        <div className="grid lg:grid-cols-12 gap-8 items-start">
          {/* Searchable FAQs */}
          <div className="lg:col-span-7 space-y-4">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-[#D97706]">
                Find Answers
              </span>
              <h3 className="font-display text-2xl font-extrabold text-[#0C0A09] mt-0.5">
                Frequently Asked Questions
              </h3>
            </div>

            <div className="flex flex-col sm:flex-row gap-2">
              <div className="relative flex-1">
                <Search className="h-4 w-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={faqQuery}
                  onChange={(e) => setFaqQuery(e.target.value)}
                  placeholder="Search KYC, Paytm migration, Annual Pass, balance..."
                  className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-300 bg-white text-sm focus:border-[#D97706] focus:outline-none"
                />
              </div>
            </div>

            <div className="flex flex-wrap gap-1.5">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setFaqCategory(cat)}
                  className={`px-3 py-1 rounded-full text-xs font-bold cursor-pointer transition ${
                    faqCategory === cat
                      ? 'bg-[#D97706] text-white'
                      : 'bg-white border border-slate-200 text-slate-600 hover:bg-slate-50'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            <div className="space-y-2.5">
              {filteredFaqs.map((faq, idx) => {
                const isOpen = openFaqIdx === idx;
                return (
                  <div
                    key={faq.q}
                    className="bg-white rounded-xl border border-slate-200 overflow-hidden"
                  >
                    <button
                      type="button"
                      onClick={() => setOpenFaqIdx(isOpen ? null : idx)}
                      className="w-full flex items-center justify-between gap-3 px-4 py-3.5 text-left cursor-pointer hover:bg-slate-50 transition"
                    >
                      <span className="text-sm font-bold text-slate-900">{faq.q}</span>
                      <ChevronDown
                        className={`h-4 w-4 text-slate-500 shrink-0 transition-transform ${
                          isOpen ? 'rotate-180' : ''
                        }`}
                      />
                    </button>
                    {isOpen && (
                      <div className="px-4 pb-4 text-xs sm:text-sm text-slate-600 leading-relaxed border-t border-slate-100 pt-3">
                        {faq.a}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {/* 24x7 Support & Grievance Redressal */}
          <div id="support" className="lg:col-span-5 space-y-5">
            <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-5 space-y-4">
              <div className="flex items-center gap-2 text-slate-900 font-extrabold text-base">
                <AlertTriangle className="h-5 w-5 text-[#EA580C]" />
                Raise a FASTag Grievance / Dispute
              </div>
              <form onSubmit={handleGrievanceSubmit} className="space-y-3">
                <div className="grid grid-cols-2 gap-3">
                  <input
                    type="text"
                    required
                    value={grvRegNo}
                    onChange={(e) => setGrvRegNo(e.target.value.toUpperCase())}
                    placeholder="Vehicle Reg No"
                    className="w-full rounded-xl border border-slate-300 px-3 py-2 text-xs font-mono font-bold uppercase"
                  />
                  <input
                    type="tel"
                    required
                    maxLength={10}
                    value={grvMobile}
                    onChange={(e) => setGrvMobile(e.target.value.replace(/\D/g, ''))}
                    placeholder="Mobile Number"
                    className="w-full rounded-xl border border-slate-300 px-3 py-2 text-xs font-mono"
                  />
                </div>
                <select
                  value={grvCategory}
                  onChange={(e) => setGrvCategory(e.target.value)}
                  className="w-full rounded-xl border border-slate-300 px-3 py-2.5 text-xs font-semibold bg-white"
                >
                  <option>Wrong / Double Toll Deduction</option>
                  <option>Tag Blacklisted Despite Sufficient Balance</option>
                  <option>Toll Plaza Not Accepting / Reading FASTag</option>
                  <option>Wallet Closure & Security Deposit Refund</option>
                  <option>Monthly / Annual Pass Not Applied</option>
                </select>
                <input
                  type="text"
                  value={grvPlaza}
                  onChange={(e) => setGrvPlaza(e.target.value)}
                  placeholder="Toll Plaza Name (optional)"
                  className="w-full rounded-xl border border-slate-300 px-3 py-2 text-xs"
                />
                <textarea
                  rows={3}
                  required
                  value={grvDesc}
                  onChange={(e) => setGrvDesc(e.target.value)}
                  placeholder="Describe your issue with date & transaction reference..."
                  className="w-full rounded-xl border border-slate-300 px-3 py-2 text-xs"
                />
                <button
                  type="submit"
                  className="w-full rounded-xl bg-[#D97706] hover:bg-[#1C1917] text-white py-2.5 text-xs font-bold shadow-sm cursor-pointer"
                >
                  Submit Grievance Ticket
                </button>
              </form>

              {grievances.length > 0 && (
                <div className="rounded-xl bg-emerald-50 border border-emerald-200 p-3 text-xs text-emerald-800 flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0" />
                  <span>
                    Active Ticket: <strong>{grievances[0].ticketId}</strong> ({grievances[0].status})
                  </span>
                </div>
              )}
            </div>

            {/* Official Helplines Card */}
            <div className="rounded-2xl bg-[#0C0A09] text-white p-5 space-y-3">
              <h4 className="text-sm font-extrabold">24×7 Official Helplines</h4>
              <div className="space-y-2.5 text-xs">
                <div className="flex items-center justify-between py-1.5 border-b border-white/10">
                  <span className="flex items-center gap-2 text-slate-300">
                    <PhoneCall className="h-4 w-4 text-amber-300" />
                    NHAI Toll Plaza Helpline
                  </span>
                  <span className="font-mono font-extrabold text-amber-300 text-sm">1033</span>
                </div>
                <div className="flex items-center justify-between py-1.5 border-b border-white/10">
                  <span className="flex items-center gap-2 text-slate-300">
                    <PhoneCall className="h-4 w-4 text-sky-300" />
                    Missed Call Balance Check
                  </span>
                  <span className="font-mono font-bold">720-805-3999</span>
                </div>
                <div className="flex items-center justify-between py-1.5 border-b border-white/10">
                  <span className="flex items-center gap-2 text-slate-300">
                    <MessageCircle className="h-4 w-4 text-emerald-400" />
                    WhatsApp ChatBanking
                  </span>
                  <span className="font-mono font-bold">70-700-222-22</span>
                </div>
                <div className="flex items-center justify-between py-1.5">
                  <span className="flex items-center gap-2 text-slate-300">
                    <Mail className="h-4 w-4 text-amber-300" />
                    Toll-Free & Email Support
                  </span>
                  <span className="font-mono font-bold">1800-120-1243</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
