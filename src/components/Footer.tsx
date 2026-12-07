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
              Fastgo keeps toll tags funded, fines cleared and parking sorted, so everyday drivers
              and fleet desks spend less time on admin and more time on the road.
            </p>
            <div className="inline-flex items-center gap-1.5 text-[11px] text-emerald-300 font-semibold">
              <ShieldCheck className="h-4 w-4" />
              Encrypted sessions • NETC-aligned processes
            </div>
          </div>

          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-white mb-3">
              Toll Tag Tools
            </h4>
            <ul className="space-y-2 text-xs">
              <li>
                <button onClick={() => jumpToFastagTab('recharge')} className="hover:text-white cursor-pointer">
                  Top up a tag
                </button>
              </li>
              <li>
                <button onClick={() => jumpToFastagTab('apply')} className="hover:text-white cursor-pointer">
                  Order a new tag
                </button>
              </li>
              <li>
                <button onClick={() => jumpToFastagTab('annual-pass')} className="hover:text-white cursor-pointer">
                  ₹3,000 yearly highway pass
                </button>
              </li>
              <li>
                <button onClick={() => jumpToFastagTab('auto-recharge')} className="hover:text-white cursor-pointer">
                  Wallet autopilot
                </button>
              </li>
              <li>
                <button onClick={() => jumpToFastagTab('kyc')} className="hover:text-white cursor-pointer">
                  KYC desk & tag unblock
                </button>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-white mb-3">
              Driver Toolkit
            </h4>
            <ul className="space-y-2 text-xs">
              <li>
                <button onClick={() => jumpToServiceTab('challan')} className="hover:text-white cursor-pointer">
                  Challan lookup & payment
                </button>
              </li>
              <li>
                <button onClick={() => jumpToServiceTab('parking')} className="hover:text-white cursor-pointer">
                  Mall & airport parking
                </button>
              </li>
              <li>
                <button onClick={() => jumpToServiceTab('rto')} className="hover:text-white cursor-pointer">
                  RC & registration details
                </button>
              </li>
              <li>
                <button onClick={() => jumpToServiceTab('services')} className="hover:text-white cursor-pointer">
                  Car care & EMI planner
                </button>
              </li>
              <li>
                <button onClick={() => setIsPortalOpen(true)} className="hover:text-white cursor-pointer">
                  My Desk (account)
                </button>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-white mb-3">
              Reach Us
            </h4>
            <ul className="space-y-2 text-xs text-slate-400">
              <li>
                Toll-free line: <strong className="text-white">1800-120-1243</strong>
              </li>
              <li>
                Missed-call balance: <strong className="text-white">720-805-3999</strong>
              </li>
              <li>
                WhatsApp top-up: <strong className="text-white">70-700-222-22</strong>
              </li>
              <li>
                Highway helpline: <strong className="text-amber-300">1033 (24×7)</strong>
              </li>
              <li>
                Write to us: <strong className="text-white">support@fastgo.in</strong>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-2 text-[11px] text-slate-400">
          <p>© {new Date().getFullYear()} Fastgo. All rights reserved.</p>
          <p>Made for Indian roads: tolls, parking and paperwork, simplified.</p>
        </div>
      </div>
    </footer>
  );
};
