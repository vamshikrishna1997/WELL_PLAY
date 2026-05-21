/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { motion } from 'motion/react';
import { 
  Trophy, 
  Users, 
  Calendar, 
  Clock, 
  ArrowRight, 
  TrendingUp, 
  Sparkles, 
  Activity,
  MapPin,
  CheckCircle2,
  Award
} from 'lucide-react';
import { Match, Sport, UserProfile, Booking } from '../types';

interface DashboardProps {
  onTabChange: (tab: string) => void;
  activeSportFilter: Sport | 'All';
  setActiveSportFilter: (sport: Sport | 'All') => void;
  profile: UserProfile;
  bookings: Booking[];
  matches: Match[];
}

export default function Dashboard({
  onTabChange,
  activeSportFilter,
  setActiveSportFilter,
  profile,
  bookings,
  matches
}: DashboardProps) {
  // Stats calculations
  const totalMatchesJoined = matches.filter(m => m.playersJoined.includes(profile.name)).length;
  
  // Quick Filter Handler
  const handleSportCardClick = (sport: Sport) => {
    setActiveSportFilter(sport);
    onTabChange('book'); // Go to bookings directly
  };

  const handleMatchCardClick = (sport: Sport) => {
    setActiveSportFilter(sport);
    onTabChange('play'); // Go to playpals
  };

  // Upcomings
  const upcomingBookings = bookings.slice(0, 2);
  const playpalMatches = matches.filter(m => m.sport === (activeSportFilter === 'All' ? m.sport : activeSportFilter)).slice(0, 2);

  return (
    <div id="dashboard-viewport" className="space-y-8 animate-fade-in">
      {/* Hero Header Card */}
      <div 
        id="dashboard-hero-card"
        className="relative overflow-hidden rounded-3xl bg-[#15171C] px-6 py-10 text-white md:p-12 shadow-xl border border-white/5"
      >
        <div className="absolute right-0 bottom-0 top-0 opacity-15 pointer-events-none w-1/2">
          {/* Subtle stylized background pattern */}
          <div className="w-full h-full bg-[radial-gradient(circle_at_bottom_right,var(--color-brand-primary),transparent_60%)]" />
        </div>

        <div className="relative z-10 max-w-2xl space-y-4">
          <div className="inline-flex items-center gap-1.5 rounded-full bg-lime-400/10 px-3 py-1 text-xs font-semibold text-lime-400 border border-lime-400/20 italic">
            <Sparkles className="h-3.5 w-3.5" />
            <span>Welcome to India's Elite Court Booking Network</span>
          </div>
          <h1 className="font-display text-3xl font-extrabold tracking-tighter md:text-5xl uppercase">
            Let's book a court & <span className="text-lime-400">Well Play</span> today
          </h1>
          <p className="text-slate-400 text-sm md:text-base font-normal max-w-lg leading-relaxed">
            Find premium Badminton courts and Cricket turf grounds. Meet similar-skilled playpals and host T20 blockbusters or quick singles practice.
          </p>
          
          <div className="flex flex-wrap gap-4 pt-2">
            <button
              id="hero-book-now-btn"
              onClick={() => { setActiveSportFilter('All'); onTabChange('book'); }}
              className="flex items-center gap-2 rounded-2xl bg-white text-black font-bold px-6 py-3.5 transition hover:bg-lime-400 cursor-pointer shadow-xl shadow-white/5"
            >
              Book Venue
              <ArrowRight className="h-4 w-4" />
            </button>
            <button
              id="hero-find-playpals-btn"
              onClick={() => { setActiveSportFilter('All'); onTabChange('play'); }}
              className="flex items-center gap-2 rounded-2xl bg-white/5 hover:bg-white/10 px-6 py-3.5 font-bold text-white transition border border-white/10 cursor-pointer"
            >
              Join Players
            </button>
          </div>
        </div>
      </div>

      {/* Grid: Karma + Stats Meter */}
      <div id="stats-grid" className="grid gap-6 md:grid-cols-3">
        {/* Playo Karma Points Meter */}
        <div id="karma-card" className="flex flex-col justify-between rounded-3xl border border-white/5 bg-[#15171C] p-6 shadow-lg">
          <div className="flex items-center justify-between">
            <div className="space-y-1">
              <span className="text-xs font-bold text-[#facc15] uppercase tracking-widest">Wellplay Karma</span>
              <h3 className="font-display text-lg font-bold text-white">My Karma Rating</h3>
            </div>
            <div className="rounded-xl bg-lime-400/10 p-2.5 text-lime-400 border border-lime-400/20">
              <Award className="h-6 w-6" />
            </div>
          </div>
          
          <div className="my-4 flex items-baseline gap-2">
            <span className="font-display text-4xl font-extrabold text-white">{profile.karmaPoints}</span>
            <span className="text-xs font-bold text-lime-400 uppercase tracking-wider">Level 4: Super Host</span>
          </div>

          <div className="space-y-2">
            <div className="h-1.5 w-full rounded-full bg-white/5 overflow-hidden">
              <div className="h-full bg-lime-400 rounded-full" style={{ width: '75%' }} />
            </div>
            <div className="flex justify-between text-[10px] font-semibold text-slate-500">
              <span>Next Level: 150 pts</span>
              <span>Earned 15 pts this week</span>
            </div>
          </div>
        </div>

        {/* Matches Metrics */}
        <div id="matches-metric-card" className="flex flex-col justify-between rounded-3xl border border-white/5 bg-[#15171C] p-6 shadow-lg">
          <div className="flex items-center justify-between">
            <div className="space-y-1">
              <span className="text-xs font-bold text-slate-400 uppercase tracking-widest">Activities Tracker</span>
              <h3 className="font-display text-lg font-bold text-white">Games Played</h3>
            </div>
            <div className="rounded-xl bg-white/5 p-2.5 text-slate-300 border border-white/10">
              <Activity className="h-6 w-6" />
            </div>
          </div>

          <div className="my-4 flex items-baseline gap-2">
            <span className="font-display text-4xl font-extrabold text-white">{totalMatchesJoined}</span>
            <span className="text-xs font-semibold text-slate-400">Badminton & Cricket</span>
          </div>

          <p className="text-xs font-medium text-slate-400 leading-normal">
            You are in top <span className="font-bold text-white">12%</span> of active court players in your city. Keep smacking!
          </p>
        </div>

        {/* Bookings Tracker */}
        <div id="bookings-metric-card" className="flex flex-col justify-between rounded-3xl border border-white/5 bg-[#15171C] p-6 shadow-lg">
          <div className="flex items-center justify-between">
            <div className="space-y-1">
              <span className="text-xs font-bold text-slate-400 uppercase tracking-widest">Reservations</span>
              <h3 className="font-display text-lg font-bold text-white">Total Bookings</h3>
            </div>
            <div className="rounded-xl bg-white/5 p-2.5 text-slate-300 border border-white/10">
              <Trophy className="h-6 w-6" />
            </div>
          </div>

          <div className="my-4 flex items-baseline gap-2">
            <span className="font-display text-4xl font-extrabold text-white">{bookings.length}</span>
            <span className="text-[10px] px-2 py-0.5 rounded-full bg-[#1A1D24] text-lime-400 font-bold border border-white/5 uppercase tracking-wide">
              {bookings.length > 0 ? 'Active Courts Scheduled' : 'No Active Courts'}
            </span>
          </div>

          <p className="text-xs font-medium text-slate-400 leading-normal">
            Each court booking contributes <span className="font-bold text-lime-400">+10 Karma pts</span> on check-in.
          </p>
        </div>
      </div>

      {/* Select Sport Quick Booking */}
      <div id="sport-selector-container" className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="font-display text-xl font-extrabold text-white uppercase tracking-tight md:text-2xl">⚡ Fast Play Selection</h2>
          <span className="text-xs font-medium text-slate-500">Choose a physical sport to book venues</span>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          {/* Badminton Card */}
          <div 
            id="badminton-quick-card"
            onClick={() => handleSportCardClick('Badminton')}
            className="group relative overflow-hidden rounded-3xl bg-[#15171C] border border-white/5 p-8 text-slate-200 transition-all hover:-translate-y-1 hover:border-lime-400/30 hover:shadow-xl hover:shadow-lime-400/5 cursor-pointer flex flex-col justify-between"
          >
            <div className="absolute inset-0 bg-gradient-to-tr from-lime-400/0 via-lime-400/0 to-lime-400/5 opacity-0 group-hover:opacity-100 transition-opacity" />
            <div className="relative z-10 space-y-6">
              <div className="flex items-center justify-between">
                <span className="text-5xl">🏸</span>
                <span className="px-3 py-1 bg-lime-400/10 text-lime-400 text-[10px] font-bold tracking-[0.2em] uppercase rounded border border-lime-400/20 italic">Fast Paced</span>
              </div>
              <div className="space-y-2">
                <h3 className="font-display text-2xl font-extrabold text-white uppercase tracking-tight">BADMINTON COURT</h3>
                <p className="text-slate-400 text-xs leading-relaxed">Indoor wooden floor court setups, synthetic Yonex mats, high clear spaces.</p>
              </div>
              <div className="flex items-center gap-1.5 text-xs font-semibold text-lime-400 group-hover:underline">
                View 3 Venues Nearby
                <ArrowRight className="h-3 w-3 transition transform group-hover:translate-x-1" />
              </div>
            </div>
          </div>

          {/* Cricket Card */}
          <div 
            id="cricket-quick-card"
            onClick={() => handleSportCardClick('Cricket')}
            className="group relative overflow-hidden rounded-3xl bg-[#15171C] border border-white/5 p-8 text-slate-200 transition-all hover:-translate-y-1 hover:border-orange-500/30 hover:shadow-xl hover:shadow-orange-500/5 cursor-pointer flex flex-col justify-between"
          >
            <div className="absolute inset-0 bg-gradient-to-tr from-orange-500/0 via-orange-500/0 to-orange-500/5 opacity-0 group-hover:opacity-100 transition-opacity" />
            <div className="relative z-10 space-y-6">
              <div className="flex items-center justify-between">
                <span className="text-5xl">🏏</span>
                <span className="px-3 py-1 bg-orange-500/10 text-orange-500 text-[10px] font-bold tracking-[0.2em] uppercase rounded border border-orange-500/20 italic">Team Spirit</span>
              </div>
              <div className="space-y-2">
                <h3 className="font-display text-2xl font-extrabold text-white uppercase tracking-tight">BOX CRICKET FIELD</h3>
                <p className="text-slate-400 text-xs leading-relaxed">Premium Box-Cricket fields, leather net lanes, automatic bowling machine cages.</p>
              </div>
              <div className="flex items-center gap-1.5 text-xs font-semibold text-orange-400 group-hover:underline">
                View 3 Venues Nearby
                <ArrowRight className="h-3 w-3 transition transform group-hover:translate-x-1" />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Grid: Upcoming Agenda + Suggested Playpals matches */}
      <div id="dashboard-agenda-sections" className="grid gap-6 md:grid-cols-2">
        {/* Column 1: My Upcoming Agenda */}
        <div id="agenda-reservations" className="space-y-4 rounded-3xl border border-white/5 bg-[#15171C] p-6 shadow-lg">
          <div className="flex items-center justify-between">
            <h3 className="font-display font-bold uppercase tracking-wide text-white text-sm">Upcoming Reservs</h3>
            <button 
              onClick={() => onTabChange('profile')} 
              className="text-xs font-bold text-lime-400 hover:text-lime-300 cursor-pointer"
            >
              See All Bookings
            </button>
          </div>

          {upcomingBookings.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-10 text-center space-y-3">
              <span className="text-3xl">🗓️</span>
              <p className="text-xs font-semibold text-slate-500">No courts booked yet. Ready for badminton singles or cricket turf booking?</p>
              <button 
                onClick={() => onTabChange('book')}
                className="text-xs font-bold rounded-xl bg-white/5 text-lime-400 px-4 py-2 hover:bg-white/10 cursor-pointer border border-white/5"
              >
                Find Venues
              </button>
            </div>
          ) : (
            <div className="space-y-3">
              {upcomingBookings.map((bk) => (
                <div key={bk.id} className="group relative flex items-center justify-between rounded-xl bg-[#1A1D24] p-4 border border-white/5 transition hover:border-lime-400/20">
                  <div className="flex items-center gap-3">
                    <span className="text-2xl">{bk.sport === 'Badminton' ? '🏸' : '🏏'}</span>
                    <div className="space-y-1">
                      <h4 className="font-display text-sm font-bold text-slate-100">{bk.venueName}</h4>
                      <div className="flex flex-wrap items-center gap-x-2 text-xxs font-normal text-slate-500">
                        <span className="flex items-center gap-1"><Calendar className="h-3 w-3 text-slate-500" />{bk.date}</span>
                        <span className="inline-block h-1 w-1 bg-white/5 rounded-full" />
                        <span className="flex items-center gap-0.5"><Clock className="h-3 w-3 text-slate-500" />{bk.timeSlot}</span>
                      </div>
                    </div>
                  </div>
                  <div className="text-right">
                    <span className="text-xs font-bold text-lime-400">Court {bk.courtNumber}</span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Column 2: Suggested PlayMatchups */}
        <div id="suggested-playpals" className="space-y-4 rounded-3xl border border-white/5 bg-[#15171C] p-6 shadow-lg">
          <div className="flex items-center justify-between">
            <h3 className="font-display font-bold uppercase tracking-wide text-white text-sm">Matches Open Join</h3>
            <button 
              onClick={() => onTabChange('play')} 
              className="text-xs font-bold text-lime-400 hover:text-lime-300 cursor-pointer"
            >
              See All Matchups
            </button>
          </div>

          <div className="space-y-3">
            {playpalMatches.map((match) => {
              const spotsLeft = match.spotsTotal - match.spotsTaken;
              const isJoined = match.playersJoined.includes(profile.name);
              
              return (
                <div 
                  key={match.id} 
                  onClick={() => handleMatchCardClick(match.sport)}
                  className="group flex flex-col justify-between rounded-xl bg-[#1A1D24] p-4 border border-white/5 transition hover:border-white/10 hover:bg-[#1C2029] cursor-pointer"
                >
                  <div className="flex items-start justify-between">
                    <div className="flex items-center gap-3">
                      <img 
                        referrerPolicy="no-referrer"
                        src={match.hostAvatar} 
                        alt={match.hostName}
                        className="h-9 w-9 rounded-full border border-white/10 object-cover" 
                      />
                      <div className="space-y-0.5 mt-0.5">
                        <h4 className="font-display text-sm font-bold text-white leading-tight">
                          {match.sport === 'Badminton' ? '🏸 Badminton' : '🏏 Cricket'} • {match.format}
                        </h4>
                        <p className="text-slate-400 text-xxs font-normal flex items-center gap-0.5">
                          <MapPin className="h-3 w-3" /> {match.venueName} ({match.location})
                        </p>
                      </div>
                    </div>

                    <div className="text-right">
                      {isJoined ? (
                        <span className="rounded-md bg-lime-400/10 px-2 py-0.5 text-xxs font-bold text-lime-400 border border-lime-400/20">
                          Joined
                        </span>
                      ) : (
                        <span className={`rounded-md px-2 py-0.5 text-xxs font-bold ${spotsLeft <= 3 ? 'bg-rose-500/10 text-rose-400 border border-rose-500/20' : 'bg-white/5 text-slate-400 border border-white/5'}`}>
                          {spotsLeft} spot{spotsLeft !== 1 ? 's' : ''} free
                        </span>
                      )}
                    </div>
                  </div>

                  <div className="mt-3 flex items-center justify-between border-t border-white/5 pt-2.5">
                    <div className="flex items-center gap-1.5 text-slate-400 font-sans text-xxs">
                      <Clock className="h-3 w-3" />
                      <span>{match.date} • {match.time}</span>
                    </div>
                    <span className="text-xxs font-bold text-white bg-white/5 px-2 py-0.5 rounded-md border border-white/5">
                      ₹{match.splitPrice}/player
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
