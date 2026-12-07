import React, { useState } from 'react';
import {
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

  const navItems: { label: string; action: () => void; highlight?: boolean }[] = [
    { label: 'Top-up', action: () => jumpToFastagTab('recharge') },
    { label: 'New Tag', action: () => jumpToFastagTab('apply') },
    { label: 'Annual Pass', action: () => jumpToFastagTab('annual-pass'), highlight: true },
    { label: 'Challans', action: () => jumpToServiceTab('challan') },
    { label: 'Parking', action: () => jumpToServiceTab('parking') },
    { label: 'KYC Desk', action: () => jumpToFastagTab('track') },
    { label: 'Business', action: () => scrollTo('business') },
    { label: 'Fees', action: () => scrollTo('fees-faq') },
  ];

  const mobileItems: { label: string; action: () => void }[] = [
    { label: 'Top-up a tag', action: () => jumpToFastagTab('recharge') },
    { label: 'Order a new tag', action: () => jumpToFastagTab('apply') },
    { label: 'Annual Pass (₹3,000)', action: () => jumpToFastagTab('annual-pass') },
    { label: 'Wallet autopilot', action: () => jumpToFastagTab('auto-recharge') },
    { label: 'Delivery tracker & KYC desk', action: () => jumpToFastagTab('track') },
    { label: 'Challans', action: () => jumpToServiceTab('challan') },
    { label: 'Parking', action: () => jumpToServiceTab('parking') },
    { label: 'Fastgo for Business', action: () => scrollTo('business') },
    { label: 'Fees, FAQs & help', action: () => scrollTo('fees-faq') },
  ];

  const modes: { id: 'retail' | 'corporate'; label: string; icon: React.ComponentType<{ className?: string }> }[] = [
    { id: 'retail', label: 'Personal', icon: User },
    { id: 'corporate', label: 'Business', icon: Building2 },
  ];

  return (
    <header className="sticky top-0 z-40 w-full bg-white/92 backdrop-blur-xl border-b border-[#E7E5E4] shadow-[0_6px_24px_rgba(12,10,9,0.05)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-3">
        <div className="flex items-center gap-3 shrink-0">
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

          <div
            className="hidden sm:inline-flex rounded-lg bg-[#F5F5F4] p-0.5 border border-[#E7E5E4]"
            role="group"
            aria-label="Account type"
          >
            {modes.map((m) => {
              const Icon = m.icon;
              const active = accountMode === m.id;
              return (
                <button
                  key={m.id}
                  type="button"
                  onClick={() => setAccountMode(m.id)}
                  aria-pressed={active}
                  className={`flex items-center gap-1 px-2.5 py-1 rounded-md text-[11px] font-bold transition cursor-pointer ${
                    active
                      ? 'bg-[#0C0A09] text-white shadow-sm'
                      : 'text-[#57534E] hover:text-[#0C0A09]'
                  }`}
                >
                  <Icon className="h-3 w-3" />
                  {m.label}
                </button>
              );
            })}
          </div>
        </div>

        <nav className="hidden xl:flex items-center gap-0.5 text-[13px] font-semibold text-[#44403C]">
          {navItems.map((item) => (
            <button
              key={item.label}
              onClick={item.action}
              className="px-2.5 py-2 rounded-lg hover:bg-amber-50 hover:text-[#B45309] transition flex items-center gap-1 cursor-pointer"
            >
              {item.highlight && <Sparkles className="h-3.5 w-3.5 text-amber-500" />}
              {item.label}
            </button>
          ))}
        </nav>

        <div className="flex items-center gap-2.5">
          <div className="hidden 2xl:flex flex-col leading-tight text-[10px] text-[#78716C] text-right">
            <span>
              Missed call: <strong className="text-[#0C0A09]">720-805-3999</strong>
            </span>
            <span>
              WhatsApp: <strong className="text-[#0C0A09]">70-700-222-22</strong>
            </span>
          </div>
          <a
            href="#support"
            onClick={(e) => {
              e.preventDefault();
              scrollTo('fees-faq');
            }}
            className="hidden xl:inline-flex items-center gap-1 text-xs font-bold text-[#B45309] hover:text-[#D97706]"
            title="Highway helpline"
          >
            <PhoneCall className="h-3.5 w-3.5" />
            1033
          </a>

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
              className="flex items-center gap-2 rounded-xl bg-[#D97706] hover:bg-[#B45309] text-white px-4 py-2 text-sm font-semibold shadow-md shadow-amber-900/15 transition cursor-pointer"
            >
              <UserCircle2 className="h-4 w-4" />
              <span>My Desk</span>
            </button>
          )}

          <button
            onClick={() => setMobileMenuOpen((v) => !v)}
            className="xl:hidden p-2 rounded-lg text-[#44403C] hover:bg-amber-50"
            aria-label="Toggle Menu"
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <div className="xl:hidden bg-white border-t border-[#E7E5E4] shadow-lg px-4 py-3 space-y-1 animate-fade-in-up">
          <div className="sm:hidden flex gap-1.5 pb-2" role="group" aria-label="Account type">
            {modes.map((m) => {
              const Icon = m.icon;
              const active = accountMode === m.id;
              return (
                <button
                  key={m.id}
                  type="button"
                  onClick={() => setAccountMode(m.id)}
                  aria-pressed={active}
                  className={`flex-1 flex items-center justify-center gap-1.5 py-2 rounded-lg text-xs font-bold border transition cursor-pointer ${
                    active
                      ? 'bg-[#0C0A09] text-white border-[#0C0A09]'
                      : 'bg-[#F5F5F4] text-[#57534E] border-[#E7E5E4]'
                  }`}
                >
                  <Icon className="h-3.5 w-3.5" />
                  {m.label}
                </button>
              );
            })}
          </div>

          {mobileItems.map((item) => (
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

          <div className="mt-2 pt-3 border-t border-[#E7E5E4] px-3 text-[11px] text-[#78716C] space-y-0.5">
            <p>
              Need a hand? Missed call for balance:{' '}
              <strong className="text-[#0C0A09]">720-805-3999</strong>
            </p>
            <p>
              WhatsApp us: <strong className="text-[#0C0A09]">70-700-222-22</strong> · Highway helpline:{' '}
              <strong className="text-[#B45309]">1033</strong>
            </p>
          </div>
        </div>
      )}
    </header>
  );
};
