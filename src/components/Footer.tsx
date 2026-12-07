import React from 'react';
import { ShieldCheck } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { FastgoLogo } from './FastgoLogo';

export const Footer: React.FC = () => {
  const { jumpToFastagTab, jumpToServiceTab, setIsPortalOpen } = useApp();

  return (
    <footer className="bg-[#0C0A09] text-stone-300 border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
          <div className="space-y-4">
            <FastgoLogo variant="dark" size="sm" />
            <p className="text-sm text-stone-400 leading-relaxed">
              Fastgo keeps toll tags funded, fines settled, and parking moving — so drivers and
              fleet teams spend less time on operations overhead.
            </p>
            <div className="inline-flex items-center gap-1.5 text-[11px] text-emerald-300 font-semibold bg-emerald-500/10 border border-emerald-400/20 rounded-full px-3 py-1">
              <ShieldCheck className="h-4 w-4" />
              Encrypted sessions • NETC-aligned process flow
            </div>
          </div>

          <div>
            <h4 className="text-[11px] font-bold uppercase tracking-[0.18em] text-amber-300 mb-3">
              Toll Tag Suite
            </h4>
            <ul className="space-y-2.5 text-sm">
              <li>
                <button onClick={() => jumpToFastagTab('recharge')} className="text-stone-300 hover:text-white cursor-pointer">
                  Wallet top-up
                </button>
              </li>
              <li>
                <button onClick={() => jumpToFastagTab('apply')} className="text-stone-300 hover:text-white cursor-pointer">
                  New tag issuance
                </button>
              </li>
              <li>
                <button onClick={() => jumpToFastagTab('annual-pass')} className="text-stone-300 hover:text-white cursor-pointer">
                  ₹3,000 annual highway pass
                </button>
              </li>
              <li>
                <button onClick={() => jumpToFastagTab('auto-recharge')} className="text-stone-300 hover:text-white cursor-pointer">
                  Auto top-up rules
                </button>
              </li>
              <li>
                <button onClick={() => jumpToFastagTab('kyc')} className="text-stone-300 hover:text-white cursor-pointer">
                  KYC desk & unfreeze
                </button>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-[11px] font-bold uppercase tracking-[0.18em] text-amber-300 mb-3">
              Driver Desk
            </h4>
            <ul className="space-y-2.5 text-sm">
              <li>
                <button onClick={() => jumpToServiceTab('challan')} className="text-stone-300 hover:text-white cursor-pointer">
                  Challan search & payment
                </button>
              </li>
              <li>
                <button onClick={() => jumpToServiceTab('parking')} className="text-stone-300 hover:text-white cursor-pointer">
                  Mall / airport parking
                </button>
              </li>
              <li>
                <button onClick={() => jumpToServiceTab('rto')} className="text-stone-300 hover:text-white cursor-pointer">
                  RC & registration records
                </button>
              </li>
              <li>
                <button onClick={() => jumpToServiceTab('services')} className="text-stone-300 hover:text-white cursor-pointer">
                  Car care & EMI planner
                </button>
              </li>
              <li>
                <button onClick={() => setIsPortalOpen(true)} className="text-stone-300 hover:text-white cursor-pointer">
                  My Desk account
                </button>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-[11px] font-bold uppercase tracking-[0.18em] text-amber-300 mb-3">
              Contact Grid
            </h4>
            <ul className="space-y-2.5 text-sm text-stone-400">
              <li>
                Toll-free: <strong className="text-white">1800-120-1243</strong>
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
                Email: <strong className="text-white">support@fastgo.in</strong>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-2 text-[11px] text-stone-500">
          <p>© {new Date().getFullYear()} FASTgo Mobility Systems Pvt. Ltd.</p>
          <p>Built for Indian roads — tolls, parking, and compliance in one flow.</p>
        </div>
      </div>
    </footer>
  );
};
