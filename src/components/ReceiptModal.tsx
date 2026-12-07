import React from 'react';
import { CheckCircle2, Download, Printer, ShieldCheck, X } from 'lucide-react';
import { useApp } from '../context/AppContext';

export const ReceiptModal: React.FC = () => {
  const { activeReceipt, setActiveReceipt } = useApp();

  if (!activeReceipt) return null;

  const handleDownload = () => {
    const content = [
      '============================================',
      '        FASTPAY NETC FASTAG RECEIPT         ',
      '============================================',
      `Transaction ID : ${activeReceipt.id}`,
      `UTR / Ref No   : ${activeReceipt.utr}`,
      `Status         : ${activeReceipt.status}`,
      `Type           : ${activeReceipt.type}`,
      `Vehicle Reg No : ${activeReceipt.regNo}`,
      `Amount Paid    : INR ${activeReceipt.amount.toLocaleString('en-IN')}.00`,
      `Payment Method : ${activeReceipt.method}`,
      `Description    : ${activeReceipt.description}`,
      `Date & Time    : ${activeReceipt.timestamp}`,
      '============================================',
      '24x7 Support: 1800-120-1243 | NHAI: 1033',
      'Thank you for using Fastgo NETC Portal.',
    ].join('\n');

    const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `Fastgo_Receipt_${activeReceipt.id}.txt`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 backdrop-blur-sm p-4">
      <div className="animate-fade-in-up bg-white rounded-2xl shadow-2xl max-w-md w-full overflow-hidden border border-slate-200">
        <div className="bg-gradient-to-r from-[#D97706] to-[#1D4ED8] px-6 py-5 text-white relative">
          <button
            onClick={() => setActiveReceipt(null)}
            className="absolute right-4 top-4 text-white/75 hover:text-white p-1 rounded-lg hover:bg-white/10 transition"
            aria-label="Close receipt"
          >
            <X className="h-5 w-5" />
          </button>
          <div className="flex items-center gap-3">
            <div className="h-11 w-11 rounded-full bg-emerald-400/20 border border-emerald-300/40 flex items-center justify-center">
              <CheckCircle2 className="h-6 w-6 text-emerald-300" />
            </div>
            <div>
              <p className="text-xs uppercase tracking-wider text-blue-100 font-semibold">
                Payment Confirmed
              </p>
              <h3 className="text-lg font-bold">{activeReceipt.type} Receipt</h3>
            </div>
          </div>
          <div className="mt-4 flex items-baseline justify-between border-t border-white/15 pt-3">
            <span className="text-xs text-blue-100">Amount Paid</span>
            <span className="text-2xl font-extrabold">
              ₹{activeReceipt.amount.toLocaleString('en-IN')}.00
            </span>
          </div>
        </div>

        <div className="p-6 space-y-3 text-sm">
          <div className="flex justify-between py-1.5 border-b border-slate-100">
            <span className="text-slate-500">Transaction ID</span>
            <span className="font-mono font-semibold text-slate-900">{activeReceipt.id}</span>
          </div>
          <div className="flex justify-between py-1.5 border-b border-slate-100">
            <span className="text-slate-500">UTR / Reference</span>
            <span className="font-mono text-slate-800">{activeReceipt.utr}</span>
          </div>
          <div className="flex justify-between py-1.5 border-b border-slate-100">
            <span className="text-slate-500">Vehicle Number</span>
            <span className="font-bold text-[#D97706] bg-amber-50 px-2 py-0.5 rounded">
              {activeReceipt.regNo}
            </span>
          </div>
          <div className="flex justify-between py-1.5 border-b border-slate-100">
            <span className="text-slate-500">Payment Mode</span>
            <span className="font-medium text-slate-800">{activeReceipt.method}</span>
          </div>
          <div className="flex justify-between py-1.5 border-b border-slate-100">
            <span className="text-slate-500">Date & Time</span>
            <span className="text-slate-800">{activeReceipt.timestamp}</span>
          </div>
          <div className="pt-1">
            <span className="text-slate-500 text-xs block mb-1">Details</span>
            <p className="text-slate-800 font-medium bg-slate-50 p-2.5 rounded-lg border border-slate-200/70 text-xs">
              {activeReceipt.description}
            </p>
          </div>

          <div className="flex items-center gap-2 text-xs text-emerald-700 bg-emerald-50 p-2.5 rounded-lg border border-emerald-200">
            <ShieldCheck className="h-4 w-4 shrink-0" />
            <span>NPCI NETC Verified • Instant SMS & Email confirmation sent.</span>
          </div>

          <div className="grid grid-cols-2 gap-3 pt-2">
            <button
              onClick={handleDownload}
              className="flex items-center justify-center gap-2 rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-50 transition cursor-pointer"
            >
              <Download className="h-4 w-4" />
              Download
            </button>
            <button
              onClick={() => window.print()}
              className="flex items-center justify-center gap-2 rounded-xl bg-[#D97706] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#1C1917] transition cursor-pointer"
            >
              <Printer className="h-4 w-4" />
              Print Receipt
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
