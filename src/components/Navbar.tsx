import React, { useState } from 'react';
import {
  ShieldCheck,
  PhoneCall,
  UserCircle2,
  Menu,
  X,
  Building2,
  User,
  Wallet,
  Sparkles,
  LogOut,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { FastgoLogo } from './FastgoLogo';

export const Navbar: React.FC = () => {
  const {
    accountMode,
    setAccountMode,
    session,
    setIsPortalOpen,
    logoutSession,
    jumpToFastagTab,
    jumpToServiceTab,
    vehicles,
  } = useApp();

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const totalBalance = vehicles.reduce((sum, v) => sum + v.walletBalance, 0);

  const scrollTo = (id: string) => {
    setMobileMenuOpen(false);
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <header className="sticky top-0 z-40 w-full">
      <div className="bg-[#0C0A09] text-stone-200 text-xs border-b border-white/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-9 flex items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <div className="inline-flex rounded-full bg-white/8 p-0.5 border border-white/10">
              <button
                onClick={() => setAccountMode('retail')}
                className={`flex items-center gap-1 px-3 py-0.5 rounded-full text-[11px] font-semibold transition cursor-pointer ${
                  accountMode === 'retail'
                    ? 'bg-amber-400 text-[#0C0A09] shadow-sm'
                    : 'text-stone-300 hover:text-white'
                }`}
              >
                <User className="h-3 w-3" />
                Retail
              </button>
              <button
                onClick={() => setAccountMode('corporate')}
                className={`flex items-center gap-1 px-3 py-0.5 rounded-full text-[11px] font-semibold transition cursor-pointer ${
                  accountMode === 'corporate'
                    ? 'bg-amber-400 text-[#0C0A09] shadow-sm'
                    : 'text-stone-300 hover:text-white'
                }`}
              >
                <Building2 className="h-3 w-3" />
                Corporate Fleet
              </button>
            </div>
            <span className="hidden md:inline-flex items-center gap-1 text-amber-300 font-medium ml-2">
              <ShieldCheck className="h-3.5 w-3.5" />
              NETC & NPCI Certified Portal
            </span>
          </div>

          <div className="flex items-center gap-4 text-[11px]">
            <span className="hidden sm:inline text-stone-300">
              Missed Call Balance: <strong className="text-white">720-805-3999</strong>
            </span>
            <span className="hidden lg:inline text-stone-300">
              WhatsApp: <strong className="text-white">70-700-222-22</strong>
            </span>
            <a
              href="#support"
              onClick={(e) => {
                e.preventDefault();
                scrollTo('fees-faq');
              }}
              className="inline-flex items-center gap-1 text-amber-300 hover:text-amber-200 font-semibold"
            >
              <PhoneCall className="h-3 w-3" />
              NHAI 1033
            </a>
          </div>
        </div>
      </div>

      <div className="bg-white/90 backdrop-blur-xl border-b border-[#E7E5E4] shadow-[0_8px_30px_rgba(12,10,9,0.04)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-[68px] flex items-center justify-between gap-4">
          <a
            href="#top"
            onClick={(e) => {
              e.preventDefault();
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="shrink-0"
            aria-label="Fastgo Home"
          >
            <FastgoLogo variant="light" size="md" />
          </a>

          <nav className="hidden lg:flex items-center gap-0.5 text-sm font-semibold text-[#44403C]">
            <button
              onClick={() => jumpToFastagTab('recharge')}
              className="px-3 py-2 rounded-lg hover:bg-amber-50 hover:text-[#D97706] transition cursor-pointer"
            >
              Recharge
            </button>
            <button
              onClick={() => jumpToFastagTab('apply')}
              className="px-3 py-2 rounded-lg hover:bg-amber-50 hover:text-[#D97706] transition cursor-pointer"
            >
              Apply FASTag
            </button>
            <button
              onClick={() => jumpToFastagTab('annual-pass')}
              className="px-3 py-2 rounded-lg hover:bg-amber-50 hover:text-amber-700 transition flex items-center gap-1 cursor-pointer"
            >
              <Sparkles className="h-3.5 w-3.5 text-amber-500" />
              Annual Pass
            </button>
            <button
              onClick={() => jumpToServiceTab('challan')}
              className="px-3 py-2 rounded-lg hover:bg-amber-50 hover:text-[#D97706] transition cursor-pointer"
            >
              E-Challan
            </button>
            <button
              onClick={() => jumpToServiceTab('parking')}
              className="px-3 py-2 rounded-lg hover:bg-amber-50 hover:text-[#D97706] transition cursor-pointer"
            >
              Smart Parking
            </button>
            <button
              onClick={() => jumpToFastagTab('track')}
              className="px-3 py-2 rounded-lg hover:bg-amber-50 hover:text-[#D97706] transition cursor-pointer"
            >
              Track & KYC
            </button>
            <button
              onClick={() => scrollTo('business')}
              className="px-3 py-2 rounded-lg hover:bg-amber-50 hover:text-[#D97706] transition cursor-pointer"
            >
              For Business
            </button>
            <button
              onClick={() => scrollTo('fees-faq')}
              className="px-3 py-2 rounded-lg hover:bg-amber-50 hover:text-[#D97706] transition cursor-pointer"
            >
              Fees & FAQs
            </button>
          </nav>

          <div className="flex items-center gap-2.5">
            {session.isLoggedIn ? (
              <div className="flex items-center gap-2">
                <button
                  onClick={() => setIsPortalOpen(true)}
                  className="flex items-center gap-2 rounded-xl bg-amber-50 border border-amber-200 px-3 py-2 text-xs sm:text-sm font-semibold text-[#D97706] hover:bg-amber-100 transition cursor-pointer"
                >
                  <Wallet className="h-4 w-4 text-[#D97706]" />
                  <span className="hidden sm:inline">{session.name.split(' ')[0]}</span>
                  <span className="bg-[#D97706] text-white text-xs px-2 py-0.5 rounded-md font-bold">
                    ₹{totalBalance.toLocaleString('en-IN')}
                  </span>
                </button>
                <button
                  onClick={logoutSession}
                  className="p-2 rounded-lg text-stone-500 hover:text-rose-600 hover:bg-rose-50 transition cursor-pointer"
                  title="Sign Out"
                >
                  <LogOut className="h-4 w-4" />
                </button>
              </div>
            ) : (
              <button
                onClick={() => setIsPortalOpen(true)}
                className="flex items-center gap-2 rounded-xl bg-[#D97706] hover:bg-[#B45309] text-white px-4 py-2.5 text-sm font-semibold shadow-md shadow-amber-900/15 transition cursor-pointer"
              >
                <UserCircle2 className="h-4 w-4" />
                <span>Portal Login</span>
              </button>
            )}

            <button
              onClick={() => setMobileMenuOpen((v) => !v)}
              className="lg:hidden p-2 rounded-lg text-[#44403C] hover:bg-amber-50"
              aria-label="Toggle Menu"
            >
              {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </div>

      {mobileMenuOpen && (
        <div className="lg:hidden bg-white border-b border-[#E7E5E4] shadow-lg px-4 py-3 space-y-1 animate-fade-in-up">
          {[
            { label: 'Quick Recharge', action: () => jumpToFastagTab('recharge') },
            { label: 'Apply New FASTag', action: () => jumpToFastagTab('apply') },
            { label: 'Activate Annual Pass (₹3,000)', action: () => jumpToFastagTab('annual-pass') },
            { label: 'Auto-Recharge Setup', action: () => jumpToFastagTab('auto-recharge') },
            { label: 'Track Dispatch & Video-KYC', action: () => jumpToFastagTab('track') },
            { label: 'E-Challan Check & Pay', action: () => jumpToServiceTab('challan') },
            { label: 'Smart Parking Booking', action: () => jumpToServiceTab('parking') },
            { label: 'Park+ for Business', action: () => scrollTo('business') },
            { label: 'Fees, FAQs & Support', action: () => scrollTo('fees-faq') },
          ].map((item) => (
            <button
              key={item.label}
              onClick={() => {
                setMobileMenuOpen(false);
                item.action();
              }}
              className="w-full text-left px-3 py-2.5 rounded-lg text-sm font-medium text-[#44403C] hover:bg-amber-50 hover:text-[#D97706]"
            >
              {item.label}
            </button>
          ))}
        </div>
      )}
    </header>
  );
};
