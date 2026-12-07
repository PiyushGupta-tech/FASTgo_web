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
  ArrowRight,
} from 'lucide-react';
import { useApp } from '../context/AppContext';

interface ShortcutItem {
  title: string;
  subtitle: string;
  badge: string;
  icon: React.ComponentType<{ className?: string }>;
  onClick: () => void;
}

interface ShortcutGroup {
  id: string;
  heading: string;
  blurb: string;
  items: ShortcutItem[];
}

export const QuickServicesGrid: React.FC = () => {
  const { jumpToFastagTab, jumpToServiceTab } = useApp();

  const groups: ShortcutGroup[] = [
    {
      id: 'on-the-road',
      heading: 'On the road',
      blurb: 'Tolls, fines and paperwork that follow you while you drive.',
      items: [
        {
          title: 'Fund your tag',
          subtitle: 'Add balance through UPI, QR or card in a few taps',
          badge: 'Same minute',
          icon: Zap,
          onClick: () => jumpToFastagTab('recharge'),
        },
        {
          title: 'Yearly highway pass',
          subtitle: 'One ₹3,000 payment covers up to 200 trips',
          badge: 'Save on tolls',
          icon: Sparkles,
          onClick: () => jumpToFastagTab('annual-pass'),
        },
        {
          title: 'Wallet autopilot',
          subtitle: 'Refill automatically when your balance runs low',
          badge: 'Set & forget',
          icon: RefreshCw,
          onClick: () => jumpToFastagTab('auto-recharge'),
        },
        {
          title: 'Challan lookup',
          subtitle: 'Search pending fines by plate number and settle them',
          badge: 'Pay online',
          icon: FileWarning,
          onClick: () => jumpToServiceTab('challan'),
        },
        {
          title: 'Registration snapshot',
          subtitle: 'RC, fitness and pollution certificate validity',
          badge: 'Records',
          icon: Car,
          onClick: () => jumpToServiceTab('rto'),
        },
        {
          title: 'Cover quote',
          subtitle: 'Compare motor insurance options for your car',
          badge: 'Quotes',
          icon: Shield,
          onClick: () => jumpToServiceTab('rto'),
        },
      ],
    },
    {
      id: 'at-the-property',
      heading: 'At the property',
      blurb: 'Parking bays, car care and financing once you have arrived.',
      items: [
        {
          title: 'Reserve a bay',
          subtitle: 'Hold a spot at malls, airports and tech parks ahead of time',
          badge: 'Pre-book',
          icon: ParkingSquare,
          onClick: () => jumpToServiceTab('parking'),
        },
        {
          title: 'Doorstep wash',
          subtitle: 'Waterless foam clean at your parking slot',
          badge: 'From ₹299',
          icon: Droplets,
          onClick: () => jumpToServiceTab('services'),
        },
        {
          title: 'Valet on call',
          subtitle: 'Trained drivers for events, hotels and busy venues',
          badge: 'Vetted crew',
          icon: KeyRound,
          onClick: () => jumpToServiceTab('services'),
        },
        {
          title: 'EMI planner',
          subtitle: 'Estimate monthly instalments before you buy a car',
          badge: 'Calculator',
          icon: BadgeIndianRupee,
          onClick: () => jumpToServiceTab('services'),
        },
      ],
    },
  ];

  let runningIndex = 0;

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
      <div className="mb-8 max-w-2xl">
        <span className="text-xs font-bold uppercase tracking-[0.16em] text-[#D97706]">
          Shortcut Index
        </span>
        <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-[#0C0A09] mt-1">
          Pick a task, we will open the right desk
        </h2>
        <p className="text-sm text-[#78716C] mt-1.5">
          Each line below jumps straight to the matching workflow higher up the page.
        </p>
      </div>

      <div className="space-y-10">
        {groups.map((group) => (
          <div key={group.id} className="grid lg:grid-cols-12 gap-4 lg:gap-8">
            <div className="lg:col-span-3">
              <h3 className="font-display text-lg font-bold text-[#0C0A09] border-l-4 border-[#D97706] pl-3">
                {group.heading}
              </h3>
              <p className="text-xs text-[#78716C] mt-2 pl-4 leading-relaxed">{group.blurb}</p>
            </div>

            <ul className="lg:col-span-9 divide-y divide-[#E7E5E4] rounded-2xl border border-[#E7E5E4] bg-white overflow-hidden">
              {group.items.map((item) => {
                runningIndex += 1;
                const Icon = item.icon;
                const indexLabel = String(runningIndex).padStart(2, '0');
                return (
                  <li key={item.title}>
                    <button
                      type="button"
                      onClick={item.onClick}
                      className="group w-full flex items-center gap-4 px-4 py-3.5 text-left hover:bg-amber-50/60 transition cursor-pointer"
                    >
                      <span className="font-display text-sm font-bold text-[#A8A29E] group-hover:text-[#D97706] w-7 shrink-0 tabular-nums">
                        {indexLabel}
                      </span>
                      <span className="h-9 w-9 shrink-0 rounded-lg bg-[#F5F5F4] text-[#44403C] flex items-center justify-center group-hover:bg-[#D97706] group-hover:text-white transition">
                        <Icon className="h-4 w-4" />
                      </span>
                      <span className="flex-1 min-w-0">
                        <span className="block text-sm font-bold text-[#0C0A09]">{item.title}</span>
                        <span className="block text-xs text-[#78716C] mt-0.5">{item.subtitle}</span>
                      </span>
                      <span className="hidden sm:inline-block text-[10px] font-bold uppercase tracking-wide px-2.5 py-1 rounded-md border border-[#E7E5E4] text-[#57534E] group-hover:border-amber-300 group-hover:text-[#B45309] transition">
                        {item.badge}
                      </span>
                      <ArrowRight className="h-4 w-4 shrink-0 text-[#A8A29E] group-hover:text-[#D97706] group-hover:translate-x-0.5 transition" />
                    </button>
                  </li>
                );
              })}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
};
