import React, { useState, useEffect } from 'react';
import {
  FileWarning,
  ParkingSquare,
  Car,
  Wrench,
  CheckCircle2,
  MapPin,
  Clock,
  Zap,
  Shield,
  Droplets,
  BadgeIndianRupee,
  Calendar,
  Search,
  Bell,
} from 'lucide-react';
import { useApp, ServiceHubTab } from '../context/AppContext';
import { normalizeRegNo } from '../data/mockData';

export const VehicleServicesHub: React.FC = () => {
  const {
    activeServiceTab,
    setActiveServiceTab,
    selectedRegNo,
    vehicles,
    challans,
    parkingLocations,
    parkingBookings,
    lookupOrCreateVehicle,
    payChallan,
    bookParking,
    bookCarService,
    addToast,
  } = useApp();

  // E-Challan state
  const [challanPlate, setChallanPlate] = useState(selectedRegNo);

  // Parking state
  const [cityFilter, setCityFilter] = useState<string>('All');
  const [selectedLocId, setSelectedLocId] = useState<string>(parkingLocations[0]?.id || 'pk-1');
  const [parkRegNo, setParkRegNo] = useState(selectedRegNo);
  const [parkDate, setParkDate] = useState('2026-12-03');
  const [parkTime, setParkTime] = useState('14:00');
  const [parkHours, setParkHours] = useState(2);
  const [parkPayMode, setParkPayMode] = useState<'FASTag Wallet' | 'UPI'>('FASTag Wallet');

  // RTO / Insurance state
  const [rtoPlate, setRtoPlate] = useState(selectedRegNo);
  const [insPlan, setInsPlan] = useState<'Comprehensive' | 'Third-Party' | 'Zero-Dep'>('Comprehensive');

  // Car Wash & Loan EMI state
  const [washPkg, setWashPkg] = useState<'Foam Exterior (₹299)' | 'Deep Interior + Exterior (₹599)' | 'Ceramic Polish Spa (₹1,199)'>('Deep Interior + Exterior (₹599)');
  const [washDate, setWashDate] = useState('2026-12-04');
  const [washMobile, setWashMobile] = useState('9876543210');
  const [loanAmount, setLoanAmount] = useState(800000);
  const [loanRate, setLoanRate] = useState(8.75);
  const [loanTenureYears, setLoanTenureYears] = useState(5);

  useEffect(() => {
    setChallanPlate(selectedRegNo);
    setParkRegNo(selectedRegNo);
    setRtoPlate(selectedRegNo);
  }, [selectedRegNo]);

  const filteredChallans = challans.filter((c) =>
    challanPlate.trim() ? c.regNo === normalizeRegNo(challanPlate) : true
  );

  const cities = ['All', ...Array.from(new Set(parkingLocations.map((l) => l.city)))];
  const visibleLocations =
    cityFilter === 'All'
      ? parkingLocations
      : parkingLocations.filter((l) => l.city === cityFilter);
  const selectedLocation =
    parkingLocations.find((l) => l.id === selectedLocId) || parkingLocations[0];

  const rtoVehicle = vehicles.find((v) => v.regNo === normalizeRegNo(rtoPlate)) || vehicles[0];

  // Car Loan EMI Formula: P * r * (1+r)^n / ((1+r)^n - 1)
  const monthlyRate = loanRate / 12 / 100;
  const totalMonths = loanTenureYears * 12;
  const emi = Math.round(
    (loanAmount * monthlyRate * Math.pow(1 + monthlyRate, totalMonths)) /
      (Math.pow(1 + monthlyRate, totalMonths) - 1)
  );
  const totalPayable = emi * totalMonths;
  const totalInterest = totalPayable - loanAmount;

  const tabs: { id: ServiceHubTab; label: string; icon: React.ComponentType<{ className?: string }> }[] = [
    { id: 'challan', label: 'Violation desk', icon: FileWarning },
    { id: 'parking', label: 'Bay booker', icon: ParkingSquare },
    { id: 'rto', label: 'Papers', icon: Car },
    { id: 'services', label: 'Care desk', icon: Wrench },
  ];

  const insPriceMap = {
    Comprehensive: 5499,
    'Third-Party': 2094,
    'Zero-Dep': 7899,
  };

  const washPriceMap = {
    'Foam Exterior (₹299)': 299,
    'Deep Interior + Exterior (₹599)': 599,
    'Ceramic Polish Spa (₹1,199)': 1199,
  };

  return (
    <section id="vehicle-services" className="bg-[#0C0A09] text-white border-y border-stone-800 py-14">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-6">
          <span className="font-mono text-xs font-bold uppercase tracking-[0.2em] text-amber-400">
            Road-life desk
          </span>
          <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-white mt-0.5">
            Clear violations, reserve a bay, check your papers, book a service slot
          </h2>
          <p className="text-sm text-stone-400 mt-1 max-w-3xl">
            Everything that comes after the toll gate, kept on one switchable board.
          </p>
        </div>

        <div className="bg-white rounded-none sm:rounded-[1.75rem] border border-stone-300/80 shadow-[8px_8px_0_0_#D97706] overflow-hidden lg:flex">
          {/* Tab rail: horizontal scroll on mobile, vertical rail on lg */}
          <div
            role="tablist"
            aria-label="Vehicle services"
            className="flex lg:flex-col overflow-x-auto lg:overflow-visible border-b lg:border-b-0 lg:border-r border-slate-200 bg-slate-50 px-2 py-2 lg:p-3 gap-1 lg:w-56 shrink-0"
          >
            {tabs.map((tab) => {
              const Icon = tab.icon;
              const active = activeServiceTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActiveServiceTab(tab.id)}
                  className={`flex items-center gap-2.5 px-3.5 py-2.5 text-xs sm:text-sm font-bold whitespace-nowrap text-left rounded-lg border-b-2 lg:border-b-0 lg:border-l-4 transition cursor-pointer ${
                    active
                      ? 'bg-white text-[#D97706] border-[#D97706] shadow-xs'
                      : 'text-slate-500 border-transparent hover:text-slate-900 hover:bg-white/70'
                  }`}
                >
                  <Icon className="h-4 w-4" />
                  {tab.label}
                </button>
              );
            })}
          </div>

          <div className="p-5 sm:p-8 flex-1 min-w-0">
            {/* TAB 1: E-CHALLAN */}
            {activeServiceTab === 'challan' && (
              <div className="space-y-6 animate-fade-in-up">
                <div className="flex flex-col sm:flex-row gap-3 items-stretch sm:items-center justify-between">
                  <form
                    onSubmit={(e) => {
                      e.preventDefault();
                      lookupOrCreateVehicle(challanPlate);
                    }}
                    className="flex gap-2 flex-1 max-w-md"
                  >
                    <input
                      type="text"
                      value={challanPlate}
                      onChange={(e) => setChallanPlate(e.target.value.toUpperCase())}
                      placeholder="Enter Vehicle Reg No"
                      className="flex-1 rounded-xl border border-slate-300 px-3.5 py-2.5 font-mono font-bold uppercase text-sm focus:border-[#D97706] focus:outline-none"
                    />
                    <button
                      type="submit"
                      className="rounded-xl bg-[#D97706] hover:bg-[#D97706] text-white px-4 py-2.5 text-xs font-bold flex items-center gap-1.5 cursor-pointer"
                    >
                      <Search className="h-4 w-4" />
                      Fetch
                    </button>
                  </form>
                  <div className="flex flex-wrap gap-1.5 text-xs">
                    <button
                      onClick={() => setChallanPlate('')}
                      className={`px-3 py-1.5 rounded-lg font-semibold border cursor-pointer ${
                        challanPlate === ''
                          ? 'bg-slate-900 text-white border-slate-900'
                          : 'bg-white text-slate-600 border-slate-200'
                      }`}
                    >
                      Show All ({challans.length})
                    </button>
                    {vehicles.slice(0, 3).map((v) => (
                      <button
                        key={v.regNo}
                        onClick={() => setChallanPlate(v.regNo)}
                        className={`px-3 py-1.5 rounded-lg font-mono font-semibold border cursor-pointer ${
                          normalizeRegNo(challanPlate) === v.regNo
                            ? 'bg-amber-50 text-[#D97706] border-amber-300'
                            : 'bg-white text-slate-600 border-slate-200'
                        }`}
                      >
                        {v.regNo}
                      </button>
                    ))}
                  </div>
                </div>

                {filteredChallans.length === 0 ? (
                  <div className="rounded-2xl border border-emerald-200 bg-emerald-50 p-8 text-center space-y-2">
                    <CheckCircle2 className="h-10 w-10 text-emerald-600 mx-auto" />
                    <h4 className="text-base font-extrabold text-emerald-900">
                      Zero Traffic Challans Found!
                    </h4>
                    <p className="text-xs text-emerald-700">
                      Clean driving record for {challanPlate || 'selected vehicles'}.
                    </p>
                  </div>
                ) : (
                  <div className="border border-slate-200 rounded-md overflow-hidden">
                    {/* Column header (md+) */}
                    <div className="hidden md:grid grid-cols-[9rem_1fr_7rem_9rem] gap-4 px-4 py-2 bg-slate-100 border-b border-slate-200 font-mono text-[10px] font-bold uppercase tracking-[0.16em] text-slate-500">
                      <span>Ticket</span>
                      <span>Violation</span>
                      <span className="text-right">Amount</span>
                      <span className="text-right">Settle</span>
                    </div>
                    <ul className="divide-y divide-slate-200">
                      {filteredChallans.map((c) => (
                        <li
                          key={c.id}
                          className={`grid md:grid-cols-[9rem_1fr_7rem_9rem] gap-x-4 gap-y-2 px-4 py-3.5 items-center border-l-4 ${
                            c.status === 'Pending'
                              ? 'border-l-rose-500 bg-white'
                              : 'border-l-emerald-500 bg-slate-50/60'
                          }`}
                        >
                          <div className="min-w-0">
                            <p className="font-mono text-xs font-bold text-slate-700 truncate">
                              #{c.id}
                            </p>
                            <p className="font-mono text-[11px] font-extrabold text-[#D97706] mt-0.5">
                              {c.regNo}
                            </p>
                          </div>

                          <div className="min-w-0">
                            <h4 className="text-sm font-bold text-slate-900">{c.violation}</h4>
                            <p className="text-xs text-slate-500 flex items-start gap-1.5 mt-0.5">
                              <MapPin className="h-3.5 w-3.5 shrink-0 mt-px" />
                              <span>
                                {c.location} • {c.date}
                                {c.courtStatus ? ` • ${c.courtStatus}` : ''}
                              </span>
                            </p>
                          </div>

                          <p className="font-mono text-base font-extrabold text-slate-900 md:text-right tabular-nums">
                            ₹{c.amount.toLocaleString('en-IN')}
                          </p>

                          <div className="md:text-right">
                            {c.status === 'Pending' ? (
                              <button
                                type="button"
                                onClick={() => payChallan(c.id, 'UPI Instant Settlement')}
                                className="inline-flex items-center rounded border border-[#D97706] text-[#B45309] hover:bg-amber-50 px-3 py-1.5 font-mono text-[11px] font-bold uppercase tracking-wider cursor-pointer transition"
                              >
                                Settle fine
                              </button>
                            ) : (
                              <span className="inline-flex items-center gap-1 text-xs font-bold text-emerald-700">
                                <CheckCircle2 className="h-4 w-4" />
                                Paid {c.paidAt}
                              </span>
                            )}
                          </div>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            )}

            {/* TAB 2: SMART PARKING */}
            {activeServiceTab === 'parking' && (
              <div className="grid lg:grid-cols-12 gap-8 items-start animate-fade-in-up">
                <div className="lg:col-span-7 space-y-4">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h3 className="text-base font-extrabold text-slate-900">
                      Real-Time Smart Parking Slots
                    </h3>
                    <div className="flex flex-wrap gap-1.5">
                      {cities.map((city) => (
                        <button
                          key={city}
                          onClick={() => setCityFilter(city)}
                          className={`px-3 py-1 rounded-full text-xs font-bold transition cursor-pointer ${
                            cityFilter === city
                              ? 'bg-[#D97706] text-white'
                              : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                          }`}
                        >
                          {city}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="grid sm:grid-cols-2 gap-3">
                    {visibleLocations.map((loc) => {
                      const active = selectedLocId === loc.id;
                      return (
                        <button
                          key={loc.id}
                          type="button"
                          onClick={() => setSelectedLocId(loc.id)}
                          className={`text-left rounded-xl border p-4 transition cursor-pointer ${
                            active
                              ? 'border-[#D97706] bg-amber-50/50 ring-2 ring-[#D97706]/20'
                              : 'border-slate-200 bg-white hover:border-slate-300'
                          }`}
                        >
                          <div className="flex items-start justify-between gap-2">
                            <span className="text-[10px] font-bold uppercase px-2 py-0.5 rounded bg-slate-100 text-slate-600">
                              {loc.type} • {loc.city}
                            </span>
                            <span className="text-xs font-extrabold text-[#D97706]">
                              ₹{loc.ratePerHour}/hr
                            </span>
                          </div>
                          <h4 className="text-sm font-bold text-slate-900 mt-2">{loc.name}</h4>
                          <div className="flex items-center justify-between mt-3 text-xs">
                            <span className="font-bold text-emerald-700">
                              {loc.availableSlots} slots free
                            </span>
                            <div className="flex items-center gap-1.5 text-[10px] text-slate-500">
                              {loc.fastagEnabled && (
                                <span className="bg-amber-50 text-[#D97706] px-1.5 py-0.5 rounded font-bold">
                                  FASTag
                                </span>
                              )}
                              {loc.evCharging && (
                                <span className="bg-emerald-50 text-emerald-700 px-1.5 py-0.5 rounded font-bold">
                                  EV
                                </span>
                              )}
                            </div>
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Right Booking Panel */}
                <div className="lg:col-span-5 space-y-4">
                  <div className="rounded-2xl border border-slate-200 bg-slate-50 p-5 space-y-4">
                    <div>
                      <span className="text-[10px] font-bold uppercase text-[#D97706]">
                        Reserve Instant Slot
                      </span>
                      <h4 className="text-base font-extrabold text-slate-900">
                        {selectedLocation?.name}
                      </h4>
                      <p className="text-xs text-slate-500">
                        {selectedLocation?.city} • 3-second Boom Barrier FASTag Entry
                      </p>
                    </div>

                    <div className="space-y-3">
                      <div>
                        <label className="block text-xs font-bold text-slate-600 mb-1">
                          Vehicle Number
                        </label>
                        <input
                          type="text"
                          value={parkRegNo}
                          onChange={(e) => setParkRegNo(e.target.value.toUpperCase())}
                          className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2 font-mono font-bold uppercase text-sm"
                        />
                      </div>

                      <div className="grid grid-cols-2 gap-2.5">
                        <div>
                          <label className="block text-xs font-bold text-slate-600 mb-1">
                            Date
                          </label>
                          <input
                            type="date"
                            value={parkDate}
                            onChange={(e) => setParkDate(e.target.value)}
                            className="w-full rounded-xl border border-slate-300 bg-white px-2.5 py-2 text-xs font-semibold"
                          />
                        </div>
                        <div>
                          <label className="block text-xs font-bold text-slate-600 mb-1">
                            Entry Time
                          </label>
                          <input
                            type="time"
                            value={parkTime}
                            onChange={(e) => setParkTime(e.target.value)}
                            className="w-full rounded-xl border border-slate-300 bg-white px-2.5 py-2 text-xs font-semibold"
                          />
                        </div>
                      </div>

                      <div>
                        <label className="block text-xs font-bold text-slate-600 mb-1">
                          Duration ({parkHours} hours)
                        </label>
                        <div className="grid grid-cols-4 gap-1.5">
                          {[1, 2, 4, 8].map((h) => (
                            <button
                              key={h}
                              type="button"
                              onClick={() => setParkHours(h)}
                              className={`py-1.5 rounded-lg text-xs font-bold border cursor-pointer ${
                                parkHours === h
                                  ? 'bg-[#D97706] text-white border-[#D97706]'
                                  : 'bg-white text-slate-700 border-slate-300'
                              }`}
                            >
                              {h} hr{h > 1 ? 's' : ''}
                            </button>
                          ))}
                        </div>
                      </div>

                      <div>
                        <label className="block text-xs font-bold text-slate-600 mb-1">
                          Pay Using
                        </label>
                        <div className="grid grid-cols-2 gap-2">
                          {(['FASTag Wallet', 'UPI'] as const).map((mode) => (
                            <button
                              key={mode}
                              type="button"
                              onClick={() => setParkPayMode(mode)}
                              className={`py-2 rounded-xl text-xs font-bold border cursor-pointer ${
                                parkPayMode === mode
                                  ? 'bg-amber-50 text-[#D97706] border-[#D97706]'
                                  : 'bg-white text-slate-600 border-slate-300'
                              }`}
                            >
                              {mode}
                            </button>
                          ))}
                        </div>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() =>
                        bookParking({
                          locationId: selectedLocation.id,
                          regNo: parkRegNo,
                          date: parkDate,
                          entryTime: parkTime,
                          durationHours: parkHours,
                          paymentMode: parkPayMode,
                        })
                      }
                      className="w-full rounded-xl bg-[#D97706] hover:bg-[#D97706] text-white py-3 text-sm font-bold shadow-md cursor-pointer"
                    >
                      Book Slot • ₹{(selectedLocation?.ratePerHour || 50) * parkHours}
                    </button>
                  </div>

                  {parkingBookings.length > 0 && (
                    <div className="rounded-xl border border-emerald-200 bg-emerald-50 p-4 space-y-2">
                      <p className="text-xs font-extrabold text-emerald-900">
                        Latest Active Parking Pass
                      </p>
                      <div className="text-xs text-emerald-800 space-y-1">
                        <p className="font-bold">
                          {parkingBookings[0].locationName} — Slot {parkingBookings[0].slotCode}
                        </p>
                        <p className="font-mono">
                          Pass ID: {parkingBookings[0].bookingId} • {parkingBookings[0].regNo}
                        </p>
                        <p className="flex items-center gap-1">
                          <Clock className="h-3.5 w-3.5" />
                          {parkingBookings[0].date} at {parkingBookings[0].entryTime} (
                          {parkingBookings[0].durationHours} hrs)
                        </p>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            )}

            {/* TAB 3: RTO & INSURANCE */}
            {activeServiceTab === 'rto' && (
              <div className="grid lg:grid-cols-12 gap-8 items-start animate-fade-in-up">
                <div className="lg:col-span-7 space-y-4">
                  <form
                    onSubmit={(e) => {
                      e.preventDefault();
                      lookupOrCreateVehicle(rtoPlate);
                    }}
                    className="flex gap-2"
                  >
                    <input
                      type="text"
                      value={rtoPlate}
                      onChange={(e) => setRtoPlate(e.target.value.toUpperCase())}
                      placeholder="Enter Vehicle Reg No"
                      className="flex-1 rounded-xl border border-slate-300 px-3.5 py-2.5 font-mono font-bold uppercase text-sm"
                    />
                    <button
                      type="submit"
                      className="rounded-xl bg-[#D97706] text-white px-5 py-2.5 text-xs font-bold cursor-pointer"
                    >
                      Fetch Vahan Details
                    </button>
                  </form>

                  {rtoVehicle && (
                    <div className="rounded-2xl border border-slate-200 bg-slate-50 p-5 space-y-4">
                      <div className="flex items-center justify-between border-b border-slate-200 pb-3">
                        <div>
                          <p className="font-mono text-lg font-extrabold text-slate-900">
                            {rtoVehicle.regNo}
                          </p>
                          <p className="text-xs text-slate-500">{rtoVehicle.makeModel}</p>
                        </div>
                        <span className="text-xs font-bold px-3 py-1 rounded-full bg-emerald-100 text-emerald-800">
                          RC Active
                        </span>
                      </div>

                      <div className="grid sm:grid-cols-2 gap-3 text-xs">
                        {[
                          { label: 'Masked Owner Name', val: rtoVehicle.ownerName },
                          { label: 'Registering Authority', val: rtoVehicle.rtoOffice },
                          { label: 'Fuel Type', val: rtoVehicle.fuelType },
                          { label: 'Vehicle Class', val: `${rtoVehicle.vehicleClass} (${rtoVehicle.vehicleClassCode})` },
                          { label: 'Registration Date', val: rtoVehicle.registrationDate },
                          { label: 'Fitness Valid Up To', val: rtoVehicle.fitnessValidUpto },
                          { label: 'Insurance Valid Up To', val: rtoVehicle.insuranceExpiry },
                          { label: 'PUCC Valid Up To', val: rtoVehicle.puccExpiry },
                        ].map((row) => (
                          <div
                            key={row.label}
                            className="bg-white rounded-xl p-3 border border-slate-200/80"
                          >
                            <span className="text-[10px] uppercase text-slate-400 font-semibold block">
                              {row.label}
                            </span>
                            <span className="font-bold text-slate-900 mt-0.5 block">{row.val}</span>
                          </div>
                        ))}
                      </div>

                      <button
                        type="button"
                        onClick={() =>
                          addToast(
                            'success',
                            'Renewal Reminders Enabled',
                            `WhatsApp & SMS alerts scheduled 15 days before Insurance (${rtoVehicle.insuranceExpiry}) & PUCC (${rtoVehicle.puccExpiry}) expiry.`
                          )
                        }
                        className="inline-flex items-center gap-2 rounded-xl border border-[#D97706] text-[#D97706] hover:bg-amber-50 px-4 py-2 text-xs font-bold cursor-pointer"
                      >
                        <Bell className="h-4 w-4" />
                        Enable Insurance & PUCC Renewal Alerts
                      </button>
                    </div>
                  )}
                </div>

                {/* Instant Car Insurance Quote */}
                <div className="lg:col-span-5 rounded-2xl border border-amber-200 bg-amber-50/50 p-5 space-y-4">
                  <div className="flex items-center gap-2 text-amber-900 font-extrabold text-sm">
                    <Shield className="h-5 w-5 text-amber-600" />
                    Instant Car Insurance Renewal Quote
                  </div>
                  <p className="text-xs text-slate-600">
                    Zero paperwork renewal for <strong className="font-mono">{rtoVehicle?.regNo}</strong>{' '}
                    with instant digital policy download.
                  </p>

                  <div className="space-y-2">
                    {(['Comprehensive', 'Third-Party', 'Zero-Dep'] as const).map((plan) => (
                      <button
                        key={plan}
                        type="button"
                        onClick={() => setInsPlan(plan)}
                        className={`w-full flex items-center justify-between p-3 rounded-xl border text-left transition cursor-pointer ${
                          insPlan === plan
                            ? 'bg-white border-amber-600 shadow-sm'
                            : 'bg-white/60 border-slate-200'
                        }`}
                      >
                        <div>
                          <p className="text-xs font-bold text-slate-900">{plan} Cover</p>
                          <p className="text-[11px] text-slate-500">
                            {plan === 'Zero-Dep'
                              ? '100% parts claim + Engine Protect + RSA'
                              : plan === 'Comprehensive'
                              ? 'Own Damage + Third-Party + ₹15L PA'
                              : 'Mandatory legal third-party liability'}
                          </p>
                        </div>
                        <span className="text-sm font-extrabold text-amber-700">
                          ₹{insPriceMap[plan].toLocaleString('en-IN')}
                        </span>
                      </button>
                    ))}
                  </div>

                  <button
                    type="button"
                    onClick={() =>
                      bookCarService({
                        serviceType: 'Insurance Renewal',
                        regNo: rtoVehicle?.regNo || rtoPlate,
                        customerName: 'Rohit Sharma',
                        mobile: '9876543210',
                        details: `${insPlan} Policy (1 Year)`,
                        scheduledDate: 'Instant Policy',
                        amount: insPriceMap[insPlan],
                      })
                    }
                    className="w-full rounded-xl bg-amber-700 hover:bg-amber-800 text-white py-3 text-xs font-bold shadow-sm cursor-pointer"
                  >
                    Lock Quote & Renew Policy (₹{insPriceMap[insPlan].toLocaleString('en-IN')})
                  </button>
                </div>
              </div>
            )}

            {/* TAB 4: CAR WASH & LOAN EMI */}
            {activeServiceTab === 'services' && (
              <div className="grid lg:grid-cols-2 gap-8 animate-fade-in-up">
                {/* Doorstep Car Wash */}
                <div className="rounded-2xl border border-slate-200 bg-slate-50 p-5 space-y-4">
                  <div className="flex items-center gap-2 text-slate-900 font-extrabold text-base">
                    <Droplets className="h-5 w-5 text-cyan-600" />
                    Doorstep Car Wash & Valet Booking
                  </div>
                  <div className="space-y-2">
                    {(
                      [
                        'Foam Exterior (₹299)',
                        'Deep Interior + Exterior (₹599)',
                        'Ceramic Polish Spa (₹1,199)',
                      ] as const
                    ).map((pkg) => (
                      <button
                        key={pkg}
                        type="button"
                        onClick={() => setWashPkg(pkg)}
                        className={`w-full text-left px-3.5 py-2.5 rounded-xl border text-xs font-bold cursor-pointer ${
                          washPkg === pkg
                            ? 'bg-cyan-50 border-cyan-500 text-cyan-900'
                            : 'bg-white border-slate-200 text-slate-700'
                        }`}
                      >
                        {pkg}
                      </button>
                    ))}
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block text-[11px] font-bold text-slate-600 mb-1">
                        Preferred Date
                      </label>
                      <div className="relative">
                        <Calendar className="h-3.5 w-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                        <input
                          type="date"
                          value={washDate}
                          onChange={(e) => setWashDate(e.target.value)}
                          className="w-full pl-8 pr-2 py-2 rounded-xl border border-slate-300 bg-white text-xs font-semibold"
                        />
                      </div>
                    </div>
                    <div>
                      <label className="block text-[11px] font-bold text-slate-600 mb-1">
                        Contact Mobile
                      </label>
                      <input
                        type="tel"
                        maxLength={10}
                        value={washMobile}
                        onChange={(e) => setWashMobile(e.target.value.replace(/\D/g, ''))}
                        className="w-full px-3 py-2 rounded-xl border border-slate-300 bg-white text-xs font-mono font-bold"
                      />
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() =>
                      bookCarService({
                        serviceType: 'Car Wash',
                        regNo: selectedRegNo,
                        customerName: 'Rohit Sharma',
                        mobile: washMobile,
                        details: washPkg,
                        scheduledDate: washDate,
                        amount: washPriceMap[washPkg],
                      })
                    }
                    className="w-full rounded-xl bg-cyan-700 hover:bg-cyan-800 text-white py-3 text-xs font-bold cursor-pointer"
                  >
                    Book Doorstep Wash for {selectedRegNo} (₹{washPriceMap[washPkg]})
                  </button>
                </div>

                {/* Car Loan EMI Calculator */}
                <div className="rounded-2xl border border-slate-200 bg-slate-50 p-5 space-y-4">
                  <div className="flex items-center gap-2 text-slate-900 font-extrabold text-base">
                    <BadgeIndianRupee className="h-5 w-5 text-orange-600" />
                    Car Loan EMI & Eligibility Calculator
                  </div>

                  <div className="space-y-3">
                    <div>
                      <div className="flex justify-between text-xs font-semibold mb-1">
                        <span>Loan Amount</span>
                        <span className="font-bold text-[#D97706]">
                          ₹{loanAmount.toLocaleString('en-IN')}
                        </span>
                      </div>
                      <input
                        type="range"
                        min={100000}
                        max={3000000}
                        step={50000}
                        value={loanAmount}
                        onChange={(e) => setLoanAmount(Number(e.target.value))}
                        className="w-full accent-[#D97706]"
                      />
                    </div>
                    <div>
                      <div className="flex justify-between text-xs font-semibold mb-1">
                        <span>Interest Rate (p.a.)</span>
                        <span className="font-bold text-[#D97706]">{loanRate}%</span>
                      </div>
                      <input
                        type="range"
                        min={7.5}
                        max={14}
                        step={0.25}
                        value={loanRate}
                        onChange={(e) => setLoanRate(Number(e.target.value))}
                        className="w-full accent-[#D97706]"
                      />
                    </div>
                    <div>
                      <div className="flex justify-between text-xs font-semibold mb-1">
                        <span>Tenure</span>
                        <span className="font-bold text-[#D97706]">{loanTenureYears} Years</span>
                      </div>
                      <input
                        type="range"
                        min={1}
                        max={7}
                        value={loanTenureYears}
                        onChange={(e) => setLoanTenureYears(Number(e.target.value))}
                        className="w-full accent-[#D97706]"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-3 gap-2 text-center bg-white rounded-xl p-3 border border-slate-200">
                    <div>
                      <p className="text-[10px] text-slate-500 uppercase font-semibold">Monthly EMI</p>
                      <p className="text-base font-extrabold text-[#D97706]">
                        ₹{emi.toLocaleString('en-IN')}
                      </p>
                    </div>
                    <div>
                      <p className="text-[10px] text-slate-500 uppercase font-semibold">Total Interest</p>
                      <p className="text-xs font-bold text-slate-800 mt-1">
                        ₹{totalInterest.toLocaleString('en-IN')}
                      </p>
                    </div>
                    <div>
                      <p className="text-[10px] text-slate-500 uppercase font-semibold">Total Payable</p>
                      <p className="text-xs font-bold text-slate-800 mt-1">
                        ₹{totalPayable.toLocaleString('en-IN')}
                      </p>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() =>
                      bookCarService({
                        serviceType: 'Car Loan Inquiry',
                        regNo: selectedRegNo,
                        customerName: 'Rohit Sharma',
                        mobile: washMobile,
                        details: `Loan ₹${loanAmount.toLocaleString('en-IN')} @ ${loanRate}% for ${loanTenureYears} yrs (EMI ₹${emi})`,
                        scheduledDate: 'Callback in 30 mins',
                        amount: 0,
                      })
                    }
                    className="w-full rounded-xl bg-[#D97706] hover:bg-[#1C1917] text-white py-3 text-xs font-bold cursor-pointer flex items-center justify-center gap-1.5"
                  >
                    <Zap className="h-4 w-4" />
                    Check Instant Pre-Approved Offer
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
