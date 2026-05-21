/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Star, 
  MapPin, 
  Car, 
  Zap, 
  Droplet, 
  Flame, 
  Search, 
  Check, 
  Calendar, 
  Clock, 
  ChevronRight, 
  Info,
  DollarSign,
  Briefcase
} from 'lucide-react';
import { Venue, Sport, Booking, UserProfile } from '../types';

interface BookVenuesProps {
  venues: Venue[];
  activeSportFilter: Sport | 'All';
  setActiveSportFilter: (sport: Sport | 'All') => void;
  onAddBooking: (booking: Booking) => void;
  profile: UserProfile;
}

export default function BookVenues({
  venues,
  activeSportFilter,
  setActiveSportFilter,
  onAddBooking,
  profile
}: BookVenuesProps) {
  // Search state
  const [searchQuery, setSearchQuery] = useState('');
  
  // Selected Venue for active booking modal
  const [selectedVenue, setSelectedVenue] = useState<Venue | null>(null);
  
  // Booking Form States
  const [bookingDate, setBookingDate] = useState<string>('May 22, 2026');
  const [selectedSlot, setSelectedSlot] = useState<string>('');
  const [selectedCourt, setSelectedCourt] = useState<number>(1);
  const [payMode, setPayMode] = useState<'full' | 'split'>('full');
  const [splitCount, setSplitCount] = useState<number>(4);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [bookingSuccess, setBookingSuccess] = useState(false);

  // Filter properties
  const filteredVenues = useMemo(() => {
    return venues.filter((venue) => {
      const matchesSport = activeSportFilter === 'All' || venue.sport === activeSportFilter;
      const matchesSearch = venue.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                            venue.location.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesSport && matchesSearch;
    });
  }, [venues, activeSportFilter, searchQuery]);

  // Static Date options for the scheduler
  const dates = [
    { label: 'Fri, May 22', value: 'May 22, 2026', desc: 'Tomorrow' },
    { label: 'Sat, May 23', value: 'May 23, 2026', desc: 'Weekend' },
    { label: 'Sun, May 24', value: 'May 24, 2026', desc: 'Weekend' },
    { label: 'Mon, May 25', value: 'May 25, 2026', desc: 'Weekday' },
    { label: 'Tue, May 26', value: 'May 26, 2026', desc: 'Weekday' },
  ];

  // Static Time slots
  const timeSlots = [
    { time: '06:00 AM - 07:00 AM', status: 'available' },
    { time: '07:00 AM - 08:00 AM', status: 'available' },
    { time: '08:00 AM - 09:00 AM', status: 'booked' },
    { time: '09:00 AM - 10:00 AM', status: 'available' },
    { time: '04:00 PM - 05:00 PM', status: 'booked' },
    { time: '05:00 PM - 06:00 PM', status: 'available' },
    { time: '06:00 PM - 07:00 PM', status: 'available' },
    { time: '07:00 PM - 08:00 PM', status: 'available' },
    { time: '08:00 PM - 09:00 PM', status: 'available' },
    { time: '09:00 PM - 10:00 PM', status: 'booked' },
  ];

  const handleOpenBooking = (venue: Venue) => {
    setSelectedVenue(venue);
    setSelectedSlot('');
    setSelectedCourt(1);
    setPayMode('full');
    setBookingSuccess(false);
  };

  const handleCloseBooking = () => {
    setSelectedVenue(null);
    setSelectedSlot('');
  };

  const handleConfirmBooking = () => {
    if (!selectedVenue || !selectedSlot) return;

    setIsSubmitting(true);
    
    // Simulate payment process
    setTimeout(() => {
      const price = selectedVenue.pricePerHour;
      const finalPaid = payMode === 'full' ? price : Math.round(price / splitCount);

      const newB: Booking = {
        id: `bk_${Date.now()}`,
        venueId: selectedVenue.id,
        venueName: selectedVenue.name,
        venueImage: selectedVenue.image,
        sport: selectedVenue.sport,
        courtNumber: selectedCourt,
        date: bookingDate,
        timeSlot: selectedSlot,
        totalPaid: finalPaid,
        isSplit: payMode === 'split'
      };

      onAddBooking(newB);
      setIsSubmitting(false);
      setBookingSuccess(true);
      
      // Auto close modal after positive reinforcement
      setTimeout(() => {
        setSelectedVenue(null);
        setBookingSuccess(false);
      }, 2000);
    }, 1500);
  };

  // Maps amenity to custom text labels
  const getAmenityIcon = (amenity: string) => {
    if (amenity.toLowerCase().includes('parking')) return <Car className="h-4 w-4" />;
    if (amenity.toLowerCase().includes('power')) return <Zap className="h-4 w-4" />;
    if (amenity.toLowerCase().includes('water')) return <Droplet className="h-4 w-4" />;
    if (amenity.toLowerCase().includes('rental')) return <Briefcase className="h-4 w-4" />;
    return <Check className="h-4 w-4" />;
  };

  return (
    <div id="booking-viewport" className="space-y-6">
      {/* Top filter section */}
      <div id="booking-header-bar" className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div className="space-y-1">
          <h2 className="font-display text-2xl font-extrabold text-white md:text-3xl uppercase tracking-tight">Find & Book Arena</h2>
          <p className="text-xs text-slate-500 font-medium">Verified professional courts and net lanes in Bengaluru</p>
        </div>

        {/* Sport pills + query search */}
        <div className="flex flex-wrap items-center gap-3">
          <div className="inline-flex rounded-xl bg-white/5 p-1 border border-white/5">
            {(['All', 'Badminton', 'Cricket'] as const).map((sport) => (
              <button
                key={sport}
                onClick={() => setActiveSportFilter(sport)}
                className={`rounded-lg px-4 py-1.5 text-xs font-bold transition-all cursor-pointer ${
                  activeSportFilter === sport 
                    ? 'bg-white text-black shadow-sm' 
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                {sport === 'All' ? 'All Sports' : sport}
              </button>
            ))}
          </div>

          <div className="relative w-full max-w-xs md:w-64">
            <Search className="absolute left-3.5 top-2.5 h-4 w-4 text-slate-500" />
            <input
              id="venue-search-input"
              type="text"
              placeholder="Search venue or location..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full rounded-xl border border-white/5 bg-[#15171C] py-2 pl-10 pr-4 text-xs font-medium text-slate-200 placeholder-slate-500 focus:border-lime-400/30 focus:outline-none focus:ring-0"
            />
          </div>
        </div>
      </div>

      {/* Grid of Available Venues */}
      <div id="venues-grid" className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {filteredVenues.map((venue) => (
          <div 
            key={venue.id} 
            className="group overflow-hidden rounded-3xl border border-white/5 bg-[#15171C] shadow-lg shadow-black/15 transition duration-300 hover:-translate-y-1 hover:border-lime-400/25"
          >
            {/* Cover image with tags */}
            <div className="relative h-48 overflow-hidden bg-[#0A0B0D]">
              <img 
                referrerPolicy="no-referrer"
                src={venue.image} 
                alt={venue.name} 
                className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
              />
              <div className="absolute right-3 top-3 rounded-full bg-[#0A0B0D]/80 px-2.5 py-1 text-[10px] font-bold text-white uppercase tracking-widest backdrop-blur-xs border border-white/10">
                {venue.sport}
              </div>
              {venue.rating >= 4.8 && (
                <div className="absolute left-3 top-3 flex items-center gap-1 rounded-full bg-amber-500 px-2.5 py-1 text-[10px] font-extrabold text-white">
                  <Flame className="h-3.5 w-3.5 fill-white" />
                  <span>PREMIUM</span>
                </div>
              )}
            </div>

            {/* Venue Specs */}
            <div className="p-5 space-y-4">
              <div className="space-y-1">
                <div className="flex items-start justify-between gap-1">
                  <h3 className="font-display font-extrabold text-white tracking-tight group-hover:text-lime-400 transition uppercase text-sm md:text-base">
                    {venue.name}
                  </h3>
                  <div className="flex items-center gap-1 shrink-0 bg-white/5 px-1.5 py-0.5 rounded-md border border-white/5">
                    <Star className="h-3 w-3 fill-[#facc15] text-[#facc15]" />
                    <span className="text-xxs font-extrabold text-slate-300">{venue.rating}</span>
                  </div>
                </div>
                <p className="flex items-center gap-1 font-sans text-xxs font-semibold text-slate-400">
                  <MapPin className="h-3 w-3 inline shrink-0" />
                  {venue.location}
                </p>
              </div>

              {/* Court info & feature pill */}
              <div className="flex flex-wrap gap-1.5">
                {venue.features.slice(0, 2).map((feat, idx) => (
                  <span key={idx} className="rounded-md bg-lime-400/10 px-2 py-0.5 text-[10px] font-bold text-lime-400 border border-lime-400/20 uppercase tracking-tight">
                    {feat}
                  </span>
                ))}
                <span className="rounded-md bg-white/5 px-2 py-0.5 text-[10px] font-bold text-slate-400 border border-white/5">
                  {venue.courtsCount} courts
                </span>
              </div>

              {/* Pricing & Booking CTA */}
              <div className="flex items-center justify-between border-t border-white/5 pt-4">
                <div className="space-y-0.5">
                  <span className="text-[10px] font-semibold text-slate-500 uppercase tracking-wider block">HOURLY COST</span>
                  <span className="font-display text-lg font-black text-white">₹{venue.pricePerHour}</span>
                </div>
                <button
                  id={`venue-book-btn-${venue.id}`}
                  onClick={() => handleOpenBooking(venue)}
                  className="flex items-center gap-1.5 rounded-2xl bg-white hover:bg-lime-400 hover:text-black hover:scale-[1.02] px-4 py-2.5 text-xs font-extrabold text-black transition-all shadow-md cursor-pointer"
                >
                  Book Slots
                  <ChevronRight className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
          </div>
        ))}

        {filteredVenues.length === 0 && (
          <div className="col-span-full flex flex-col items-center justify-center py-16 text-center space-y-4">
            <span className="text-5xl">🏸🔍💬</span>
            <div className="space-y-1">
              <h3 className="font-display text-lg font-bold text-white">No Venues Found</h3>
              <p className="text-xs font-semibold text-slate-500 max-w-sm">No arenas match your filters. Try selecting "All Sports" or refining your search words.</p>
            </div>
          </div>
        )}
      </div>

      {/* Booking Dialog Modal */}
      <AnimatePresence>
        {selectedVenue && (
          <div className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-black/80 p-4 backdrop-blur-sm">
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="relative w-full max-w-2xl rounded-3xl bg-[#0F1115] shadow-2xl overflow-hidden border border-white/10"
            >
              {bookingSuccess ? (
                /* Booking Confirmed success feedback state */
                <div id="booking-success-anim" className="flex flex-col items-center justify-center py-16 px-6 text-center space-y-4">
                  <div className="h-16 w-16 rounded-full bg-lime-400/10 text-lime-400 flex items-center justify-center animate-bounce border border-lime-400/25">
                    <Check className="h-8 w-8 stroke-[3]" />
                  </div>
                  <div className="space-y-1">
                    <h3 className="font-display text-2xl font-black text-white uppercase tracking-tight">Well Play!</h3>
                    <p className="text-slate-400 text-sm font-semibold">Your {selectedVenue.sport} booking is confirmed.</p>
                  </div>
                  <div className="rounded-2xl bg-[#15171C] border border-white/5 px-5 py-3 text-slate-200 text-xs font-bold space-y-1">
                    <p>{selectedVenue.name}</p>
                    <p className="text-xxs text-lime-400 font-sans font-normal">
                      Court {selectedCourt} • {bookingDate} • {selectedSlot}
                    </p>
                  </div>
                </div>
              ) : (
                /* Active Interactive Booking Form */
                <>
                  {/* Target Hero details */}
                  <div className="relative h-44 bg-slate-900 px-6 py-6 text-white md:px-8">
                    <div className="absolute inset-0 bg-cover bg-center opacity-40" style={{ backgroundImage: `url(${selectedVenue.image})` }} />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0F1115] to-[#0F1115]/20" />
                    
                    <button
                      onClick={handleCloseBooking}
                      className="absolute right-4 top-4 rounded-full bg-black/60 hover:bg-black/80 p-1.5 text-white backdrop-blur-md cursor-pointer border border-white/10"
                    >
                      <span className="block px-1.5 text-xs font-bold leading-none">✕</span>
                    </button>

                    <div className="absolute bottom-6 left-6 right-6 space-y-1">
                      <span className="text-[10px] uppercase font-bold tracking-widest text-lime-400">{selectedVenue.sport} Arena</span>
                      <h3 className="font-display text-lg font-black leading-tight md:text-xl text-white uppercase tracking-tight">
                        {selectedVenue.name}
                      </h3>
                      <p className="text-slate-400 text-xxs font-normal flex items-center gap-0.5">
                        <MapPin className="h-3 w-3 inline" /> {selectedVenue.location}
                      </p>
                    </div>
                  </div>

                  {/* Form fields */}
                  <div className="max-h-[70vh] overflow-y-auto p-6 md:p-8 space-y-6">
                    {/* Step 1: Select Booking Date */}
                    <div className="space-y-2.5">
                      <span className="text-xs font-extrabold text-white flex items-center gap-1.5 uppercase tracking-wide">
                        <Calendar className="h-4 w-4 text-lime-400" />
                        1. Select Booking Date
                      </span>
                      <div className="flex gap-2.5 overflow-x-auto pb-1">
                        {dates.map((dt) => (
                          <button
                            key={dt.value}
                            onClick={() => { setBookingDate(dt.value); setSelectedSlot(''); }}
                            className={`flex flex-col items-center justify-center shrink-0 min-w-[100px] border rounded-xl p-2.5 text-center transition cursor-pointer ${
                              bookingDate === dt.value
                                ? 'bg-lime-400 border-lime-400 text-black font-extrabold shadow-md shadow-lime-400/10'
                                : 'bg-[#1A1D24] border-white/5 text-slate-400 hover:border-white/15 hover:text-white'
                            }`}
                          >
                            <span className="text-xxs font-bold opacity-80 block">{dt.desc}</span>
                            <span className="text-xs font-extrabold font-display leading-snug mt-0.5">{dt.label.split(',')[1]}</span>
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* Step 2: Choose Interactive Time Slot */}
                    <div className="space-y-3">
                      <span className="text-xs font-extrabold text-white flex items-center gap-1.5 uppercase tracking-wide">
                        <Clock className="h-4 w-4 text-lime-400" />
                        2. Pick Hourly Court Slot
                      </span>
                      <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
                        {timeSlots.map((ts) => {
                          const isBooked = ts.status === 'booked';
                          const isSelected = selectedSlot === ts.time;
                          return (
                            <button
                              key={ts.time}
                              disabled={isBooked}
                              onClick={() => setSelectedSlot(ts.time)}
                              className={`rounded-xl border py-2 px-2.5 text-center text-xxs font-bold transition duration-200 cursor-pointer ${
                                isBooked
                                  ? 'bg-red-500/5 border-red-500/10 text-red-500/30 line-through cursor-not-allowed'
                                  : isSelected
                                    ? 'bg-lime-400 border-lime-400 text-black font-extrabold shadow-md shadow-lime-400/10'
                                    : 'bg-[#1A1D24] border-white/5 text-slate-300 hover:border-lime-400/30 hover:text-white'
                              }`}
                            >
                              {ts.time}
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    {/* Step 3: Choose Court Lane */}
                    <div className="grid gap-6 md:grid-cols-2">
                      <div className="space-y-2.5">
                        <label className="text-xs font-extrabold text-white block uppercase tracking-wide">3. Select Court Lane</label>
                        <select
                          value={selectedCourt}
                          onChange={(e) => setSelectedCourt(Number(e.target.value))}
                          className="w-full rounded-xl border border-white/5 bg-[#1A1D24] px-3 py-2.5 text-xs font-bold text-slate-200 focus:border-white/20 focus:outline-none"
                        >
                          {Array.from({ length: selectedVenue.courtsCount }, (_, i) => i + 1).map((n) => (
                            <option key={n} value={n} className="bg-[#0F1115] text-white">
                              Court #{n} ({selectedVenue.sport === 'Badminton' ? 'Synthentic' : 'Main Center'})
                            </option>
                          ))}
                        </select>
                      </div>

                      {/* Display Info Badge */}
                      <div className="rounded-xl bg-[#1A1D24] border border-white/5 p-3.5 flex items-start gap-2">
                        <Info className="h-4 w-4 text-slate-500 shrink-0 mt-0.5" />
                        <div className="space-y-1">
                          <span className="text-[10px] font-bold text-slate-300 uppercase tracking-widest block">Venue Guarantee</span>
                          <p className="text-[10px] text-slate-500 leading-normal font-sans">
                            Grip rentals, shuttlecocks, and standard cricket balls are available directly at the billing desk.
                          </p>
                        </div>
                      </div>
                    </div>

                    {/* Step 4: Split Bill Configuration */}
                    <div className="rounded-2xl border border-white/5 bg-[#15171C] p-4 space-y-4">
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-extrabold text-white uppercase tracking-wide">4. Payment Split Config (In-App)</span>
                        <div className="inline-flex rounded-lg bg-white/5 p-0.5 border border-white/5 text-[10px] font-bold">
                          <button
                            onClick={() => setPayMode('full')}
                            className={`rounded-md px-2 py-1 cursor-pointer transition ${payMode === 'full' ? 'bg-white/10 text-white font-extrabold' : 'text-slate-500 hover:text-slate-300'}`}
                          >
                            Single Pay
                          </button>
                          <button
                            onClick={() => setPayMode('split')}
                            className={`rounded-md px-2 py-1 cursor-pointer transition ${payMode === 'split' ? 'bg-white/10 text-white font-extrabold' : 'text-slate-500 hover:text-slate-300'}`}
                          >
                            Split Booking
                          </button>
                        </div>
                      </div>

                      {payMode === 'split' ? (
                        <div className="space-y-3">
                          <div className="flex items-center justify-between">
                            <span className="text-xxs font-semibold text-slate-400">Number of buddies to share cost:</span>
                            <div className="flex items-center gap-2">
                              {[2, 3, 4, 5].map((n) => (
                                <button
                                  key={n}
                                  onClick={() => setSplitCount(n)}
                                  className={`h-7 w-7 rounded-lg text-xs font-extrabold border flex items-center justify-center cursor-pointer transition ${
                                    splitCount === n
                                      ? 'bg-lime-400 border-lime-400 text-black shadow-sm'
                                      : 'bg-[#1A1D24] border-white/5 text-slate-400 hover:border-white/15 hover:text-white'
                                  }`}
                                >
                                  {n}
                                </button>
                              ))}
                            </div>
                          </div>
                          
                          <div className="rounded-xl border border-dashed border-lime-400/20 bg-lime-400/5 p-3 flex justify-between items-center">
                            <span className="text-xxs text-lime-400 font-bold">Shared Playo-Split Pricing:</span>
                            <span className="text-xs font-sans font-bold text-white border-none">
                              ₹{Math.round(selectedVenue.pricePerHour / splitCount)} <span className="text-xxxs text-slate-500 font-normal">per friend</span>
                            </span>
                          </div>
                        </div>
                      ) : (
                        <p className="text-xxs text-slate-500 font-medium leading-relaxed">
                          You will pay the total booking cost right now. Earn <span className="text-lime-400 font-bold">+10 Karma reputation points</span> on check-in.
                        </p>
                      )}
                    </div>
                  </div>

                  {/* Summary & Checkout Button */}
                  <div className="flex items-center justify-between border-t border-white/5 bg-[#15171C] p-6 md:px-8">
                    <div className="space-y-0.5">
                      <span className="text-[10px] font-bold text-slate-500 uppercase tracking-widest block">GRAND TOTAL</span>
                      <div className="flex items-baseline gap-1">
                        <span className="font-display text-xl font-black text-white">
                          ₹{payMode === 'full' ? selectedVenue.pricePerHour : Math.round(selectedVenue.pricePerHour / splitCount)}
                        </span>
                        {payMode === 'split' && (
                          <span className="text-[10px] font-semibold text-slate-500 font-sans">
                            (Split / {splitCount})
                          </span>
                        )}
                      </div>
                    </div>

                    <div className="flex items-center gap-3">
                      <button
                        onClick={handleCloseBooking}
                        className="rounded-2xl border border-white/10 hover:border-white/20 bg-white/5 px-4 py-2.5 text-xs font-bold text-slate-400 hover:text-white transition cursor-pointer"
                      >
                        Cancel
                      </button>
                      <button
                        id="booking-confirm-pay-btn"
                        disabled={!selectedSlot || isSubmitting}
                        onClick={handleConfirmBooking}
                        className="rounded-2xl bg-white hover:bg-lime-400 disabled:opacity-40 disabled:hover:bg-white text-black font-extrabold px-6 py-2.5 text-xs tracking-wide shadow-md transition-all cursor-pointer flex items-center gap-2"
                      >
                        {isSubmitting ? (
                          <>
                            <span className="h-3 w-3 animate-spin rounded-full border-2 border-black border-t-transparent" />
                            Processing...
                          </>
                        ) : selectedSlot ? (
                          `Confirm & Play`
                        ) : (
                          'Pick a Spot first'
                        )}
                      </button>
                    </div>
                  </div>
                </>
              )}
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
