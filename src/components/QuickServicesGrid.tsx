import React from 'react';
import {
  Zap,
  FileWarning,
  ParkingSquare,
  Car,
  Sparkles,
  Shield,
  BadgeIndianRupee,
  Droplets,
  KeyRound,
  RefreshCw,
} from 'lucide-react';
import { useApp } from '../context/AppContext';

export const QuickServicesGrid: React.FC = () => {
  const { jumpToFastagTab, jumpToServiceTab } = useApp();

  const tiles = [
    {
      title: 'Wallet credit',
      hint: 'UPI · QR · Card',
      tone: 'bg-amber-400 text-[#0C0A09]',
      icon: Zap,
      onClick: () => jumpToFastagTab('recharge'),
      wide: true,
    },
    {
      title: 'Year pass',
      hint: '₹3,000 / 200 trips',
      tone: 'bg-[#1C1917] text-amber-200',
      icon: Sparkles,
      onClick: () => jumpToFastagTab('annual-pass'),
      wide: false,
    },
    {
      title: 'Autopilot refill',
      hint: 'Never hit blacklist',
      tone: 'bg-white text-[#0C0A09] border border-stone-300',
      icon: RefreshCw,
      onClick: () => jumpToFastagTab('auto-recharge'),
      wide: false,
    },
    {
      title: 'Fine desk',
      hint: 'Find & settle',
      tone: 'bg-rose-600 text-white',
      icon: FileWarning,
      onClick: () => jumpToServiceTab('challan'),
      wide: false,
    },
    {
      title: 'RC vault',
      hint: 'Fitness · PUCC',
      tone: 'bg-stone-200 text-[#0C0A09]',
      icon: Car,
      onClick: () => jumpToServiceTab('rto'),
      wide: false,
    },
    {
      title: 'Policy quote',
      hint: 'Motor cover options',
      tone: 'bg-[#292524] text-stone-100',
      icon: Shield,
      onClick: () => jumpToServiceTab('rto'),
      wide: false,
    },
    {
      title: 'Bay hold',
      hint: 'Malls & airports',
      tone: 'bg-white text-[#0C0A09] border border-amber-300',
      icon: ParkingSquare,
      onClick: () => jumpToServiceTab('parking'),
      wide: true,
    },
    {
      title: 'Foam wash',
      hint: 'From ₹299',
      tone: 'bg-sky-700 text-white',
      icon: Droplets,
      onClick: () => jumpToServiceTab('services'),
      wide: false,
    },
    {
      title: 'Valet call',
      hint: 'Events & hotels',
      tone: 'bg-stone-800 text-amber-100',
      icon: KeyRound,
      onClick: () => jumpToServiceTab('services'),
      wide: false,
    },
    {
      title: 'EMI sketch',
      hint: 'Loan planner',
      tone: 'bg-orange-100 text-orange-950',
      icon: BadgeIndianRupee,
      onClick: () => jumpToServiceTab('services'),
      wide: false,
    },
  ];

  return (
    <section className="relative py-16 bg-[#F5F5F4] overflow-hidden">
      <div className="pointer-events-none absolute inset-y-0 right-0 w-1/3 bg-[radial-gradient(circle_at_top_right,rgba(217,119,6,0.12),transparent_55%)]" />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-4 mb-8">
          <div>
            <p className="font-mono text-[11px] font-bold tracking-[0.2em] uppercase text-[#D97706]">
              // switchboard
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-[#0C0A09] mt-1 max-w-lg leading-tight">
              Tap a tile. Land on the exact workflow.
            </h2>
          </div>
          <p className="text-sm text-[#78716C] max-w-sm lg:text-right">
            No menus to hunt through — each tile scrolls you to the live form already waiting above.
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 auto-rows-[140px]">
          {tiles.map((tile) => {
            const Icon = tile.icon;
            return (
              <button
                key={tile.title}
                type="button"
                onClick={tile.onClick}
                className={`group relative overflow-hidden rounded-2xl p-4 text-left transition hover:-translate-y-1 hover:shadow-xl cursor-pointer ${
                  tile.wide ? 'md:col-span-2' : ''
                } ${tile.tone}`}
              >
                <Icon className="h-7 w-7 opacity-80 mb-auto" />
                <div className="absolute bottom-4 left-4 right-4">
                  <p className="font-display text-base sm:text-lg font-extrabold leading-tight">
                    {tile.title}
                  </p>
                  <p className="text-[11px] sm:text-xs mt-1 opacity-80">{tile.hint}</p>
                </div>
                <span className="absolute top-3 right-3 text-[10px] font-bold uppercase tracking-wider opacity-0 group-hover:opacity-70 transition">
                  Open →
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
};
