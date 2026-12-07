import React from 'react';
import { ShieldCheck } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { FastgoLogo } from './FastgoLogo';

export const Footer: React.FC = () => {
  const { jumpToFastagTab, jumpToServiceTab, setIsPortalOpen } = useApp();

  return (
    <footer className="bg-[#0C0A09] text-stone-300 border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
          <div className="space-y-3">
            <FastgoLogo variant="dark" size="sm" />
            <p className="text-xs text-slate-400 leading-relaxed">
              Unified NETC FASTag, E-Challan, Smart Parking & Vahan Vehicle Services super-portal
              for Indian car owners and enterprise fleets.
            </p>
            <div className="inline-flex items-center gap-1.5 text-[11px] text-emerald-300 font-semibold">
              <ShieldCheck className="h-4 w-4" />
              256-Bit SSL Encrypted • NPCI NETC Compliant
            </div>
          </div>

          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-white mb-3">
              FASTag Services
            </h4>
            <ul className="space-y-2 text-xs">
              <li>
                <button onClick={() => jumpToFastagTab('recharge')} className="hover:text-white cursor-pointer">
                  Quick FASTag Recharge
                </button>
              </li>
              <li>
                <button onClick={() => jumpToFastagTab('apply')} className="hover:text-white cursor-pointer">
                  Buy / Apply New FASTag
                </button>
              </li>
              <li>
                <button onClick={() => jumpToFastagTab('annual-pass')} className="hover:text-white cursor-pointer">
                  NHAI ₹3,000 Annual Pass
                </button>
              </li>
              <li>
                <button onClick={() => jumpToFastagTab('auto-recharge')} className="hover:text-white cursor-pointer">
                  Auto-Recharge Mandate
                </button>
              </li>
              <li>
                <button onClick={() => jumpToFastagTab('kyc')} className="hover:text-white cursor-pointer">
                  Video-KYC & Unblock FASTag
                </button>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-white mb-3">
              Car Owner Suite
            </h4>
            <ul className="space-y-2 text-xs">
              <li>
                <button onClick={() => jumpToServiceTab('challan')} className="hover:text-white cursor-pointer">
                  E-Challan Check & Pay
                </button>
              </li>
              <li>
                <button onClick={() => jumpToServiceTab('parking')} className="hover:text-white cursor-pointer">
                  Smart Mall & Airport Parking
                </button>
              </li>
              <li>
                <button onClick={() => jumpToServiceTab('rto')} className="hover:text-white cursor-pointer">
                  Vehicle Owner & RTO Details
                </button>
              </li>
              <li>
                <button onClick={() => jumpToServiceTab('services')} className="hover:text-white cursor-pointer">
                  Car Wash & Loan EMI Calculator
                </button>
              </li>
              <li>
                <button onClick={() => setIsPortalOpen(true)} className="hover:text-white cursor-pointer">
                  Customer Self-Service Portal
                </button>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-white mb-3">
              Support & Helplines
            </h4>
            <ul className="space-y-2 text-xs text-slate-400">
              <li>
                Toll-Free Support: <strong className="text-white">1800-120-1243</strong>
              </li>
              <li>
                Missed Call Balance: <strong className="text-white">720-805-3999</strong>
              </li>
              <li>
                WhatsApp Recharge: <strong className="text-white">70-700-222-22</strong>
              </li>
              <li>
                NHAI Toll Helpline: <strong className="text-amber-300">1033 (24×7)</strong>
              </li>
              <li>
                Email: <strong className="text-white">support@fastgo.in</strong>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-2 text-[11px] text-slate-400">
          <p>© {new Date().getFullYear()} Fastgo NETC Auto Portal. All rights reserved.</p>
          <p>Built for Indian car owners — NETC FASTag, parking & RTO tools.</p>
        </div>
      </div>
    </footer>
  );
};
