/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Users, 
  MapPin, 
  Calendar, 
  Clock, 
  Plus, 
  Award, 
  SlidersHorizontal,
  ChevronDown,
  Sparkles,
  CheckCircle2,
  AlertCircle
} from 'lucide-react';
import { Match, Sport, SkillLevel, UserProfile, Venue } from '../types';

interface PlaypalsProps {
  matches: Match[];
  onJoinMatch: (matchId: string, playerName: string) => void;
  onLeaveMatch: (matchId: string, playerName: string) => void;
  onHostMatch: (newMatch: Match) => void;
  profile: UserProfile;
  venues: Venue[];
  activeSportFilter: Sport | 'All';
  setActiveSportFilter: (sport: Sport | 'All') => void;
}

export default function Playpals({
  matches,
  onJoinMatch,
  onLeaveMatch,
  onHostMatch,
  profile,
  venues,
  activeSportFilter,
  setActiveSportFilter
}: PlaypalsProps) {
  // Filter settings
  const [skillFilter, setSkillFilter] = useState<SkillLevel | 'All'>('All');
  
  // Modals / Creators
  const [showHostModal, setShowHostModal] = useState(false);
  const [hostSuccess, setHostSuccess] = useState(false);

  // New Match Creation Form states
  const [formSport, setFormSport] = useState<Sport>('Badminton');
  const [formFormat, setFormFormat] = useState<string>('Doubles (Friendly)');
  const [formVenueId, setFormVenueId] = useState<string>('');
  const [formDate, setFormDate] = useState<string>('May 22, 2026');
  const [formTime, setFormTime] = useState<string>('07:00 AM - 08:00 AM');
  const [formSpots, setFormSpots] = useState<number>(4);
  const [formSkill, setFormSkill] = useState<SkillLevel>('Intermediate');
  const [formPrice, setFormPrice] = useState<number>(100);
  const [formDesc, setFormDesc] = useState<string>('');

  // Synchronize formats based on Sport
  const availableFormats = useMemo(() => {
    if (formSport === 'Badminton') {
      return ['Singles League Practice', 'Doubles (Friendly)', 'Professional Sparring', 'Casual Mix Doubles'];
    } else {
      return ['11v11 Friendly T20', 'Gully Box Cricket (6v6)', 'Weekly Net Practice', 'Weekend Premium Match'];
    }
  }, [formSport]);

  const formSelectedVenueObj = useMemo(() => {
    return venues.find(v => v.id === formVenueId) || venues[0];
  }, [venues, formVenueId]);

  // Initializing default venue id for form
  React.useEffect(() => {
    const defaultVenue = venues.find(v => v.sport === formSport);
    if (defaultVenue) setFormVenueId(defaultVenue.id);
  }, [formSport, venues]);

  // Handle sport switch in creator, resets format as well
  const handleCreatorSportChange = (sport: Sport) => {
    setFormSport(sport);
    if (sport === 'Badminton') {
      setFormFormat('Doubles (Friendly)');
      setFormSpots(4);
    } else {
      setFormFormat('11v11 Friendly T20');
      setFormSpots(22);
    }
  };

  // Perform filtering
  const filteredMatches = useMemo(() => {
    return matches.filter((match) => {
      const matchesSport = activeSportFilter === 'All' || match.sport === activeSportFilter;
      const matchesSkill = skillFilter === 'All' || match.skillLevel === skillFilter;
      return matchesSport && matchesSkill;
    });
  }, [matches, activeSportFilter, skillFilter]);

  // Submission handler
  const handleCreateHostPost = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formVenueId) return;

    const chosenVenue = venues.find(v => v.id === formVenueId) || venues[0];

    // Create the match
    const newMatchItem: Match = {
      id: `match_${Date.now()}`,
      hostName: profile.name,
      hostAvatar: profile.avatar,
      hostKarma: profile.karmaPoints,
      sport: formSport,
      format: formFormat,
      venueName: chosenVenue.name,
      location: chosenVenue.location.split(',')[1]?.trim() || chosenVenue.location,
      date: formDate,
      time: formTime,
      spotsTotal: formSpots,
      spotsTaken: 1, // Host is automatic
      skillLevel: formSkill,
      splitPrice: Number(formPrice),
      description: formDesc || `Let's play ${formSport}! Bring standard gear. Shared pitch fee split.`,
      playersJoined: [profile.name], // Host already joined
      isMyCreated: true
    };

    onHostMatch(newMatchItem);
    setHostSuccess(true);
    
    setTimeout(() => {
      setShowHostModal(false);
      setHostSuccess(false);
      // Reset text inputs
      setFormDesc('');
    }, 1800);
  };

  return (
    <div id="playpals-viewport" className="space-y-6">
      {/* Search and Core Filter Title */}
      <div id="playpals-header-bar" className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div className="space-y-1">
          <h2 className="font-display text-2xl font-extrabold text-white md:text-3xl uppercase tracking-tight">Find Playbuddies</h2>
          <p className="text-xs text-slate-500 font-medium">Connect with local players, join organized matches, or host yours</p>
        </div>

        {/* Action Controls */}
        <div className="flex flex-wrap items-center gap-3">
          {/* Main Filter Pills */}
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

          {/* Skill Filter Dropdown */}
          <div className="relative">
            <SlidersHorizontal className="absolute left-3 top-2.5 h-4 w-4 text-slate-500 pointer-events-none" />
            <select
              value={skillFilter}
              onChange={(e) => setSkillFilter(e.target.value as SkillLevel | 'All')}
              className="appearance-none rounded-xl border border-white/5 bg-[#15171C] py-2 pl-9 pr-8 text-xs font-bold text-slate-300 focus:border-white/10 focus:outline-none cursor-pointer"
            >
              <option value="All" className="bg-[#0F1115] text-white">All Levels</option>
              <option value="Beginner" className="bg-[#0F1115] text-white">Beginner</option>
              <option value="Intermediate" className="bg-[#0F1115] text-white">Intermediate</option>
              <option value="Advanced" className="bg-[#0F1115] text-white">Advanced</option>
            </select>
            <ChevronDown className="absolute right-3 top-3 h-3 w-3 text-slate-500 pointer-events-none" />
          </div>

          {/* Host CTA button */}
          <button
            id="host-new-match-btn"
            onClick={() => setShowHostModal(true)}
            className="flex items-center gap-1.5 rounded-xl bg-white hover:bg-lime-400 px-4 py-2 text-xs font-extrabold text-black hover:scale-[1.02] transition-all cursor-pointer shadow-sm"
          >
            <Plus className="h-4 w-4 stroke-[3]" />
            Host Match
          </button>
        </div>
      </div>

      {/* List of active match postings */}
      <div id="matches-grid" className="grid gap-6 md:grid-cols-2">
        {filteredMatches.map((match) => {
          const spotsLeft = match.spotsTotal - match.spotsTaken;
          const isJoined = match.playersJoined.includes(profile.name);
          const isHost = match.hostName === profile.name;

          return (
            <div 
              key={match.id} 
              className={`rounded-3xl border p-5 shadow-lg shadow-black/10 flex flex-col justify-between transition-all duration-300 ${
                isJoined 
                  ? 'border-lime-400/30 bg-lime-400/5' 
                  : 'border-white/5 bg-[#15171C] hover:border-white/10'
              }`}
            >
              <div className="space-y-4">
                {/* Host information block */}
                <div className="flex items-start justify-between">
                  <div className="flex items-center gap-3">
                    <img 
                      referrerPolicy="no-referrer"
                      src={match.hostAvatar} 
                      alt={match.hostName} 
                      className="h-11 w-11 rounded-full border border-white/5 object-cover"
                    />
                    <div className="space-y-0.5">
                      <div className="flex items-center gap-1.5">
                        <span className="text-xs font-extrabold text-white leading-none">{match.hostName}</span>
                        {isHost && (
                          <span className="rounded-full bg-white/10 px-1.5 py-0.5 text-[8px] font-bold text-slate-300 uppercase tracking-wider border border-white/5">HOST</span>
                        )}
                      </div>
                      <div className="flex items-center gap-1 text-[9px] font-semibold text-slate-500">
                        <Award className="h-3 w-3 text-lime-400" />
                        <span>Karma Rating: {match.hostKarma} pts</span>
                      </div>
                    </div>
                  </div>

                  {/* Sport display tag */}
                  <div className="flex flex-col items-end gap-1.5">
                    <span className="rounded-full bg-white/5 px-2.5 py-1 text-[10px] font-bold text-slate-400 uppercase tracking-wide border border-white/5">
                      {match.sport}
                    </span>
                    <span className="rounded-md bg-white/5 px-2 py-0.5 text-[9px] font-bold text-slate-400 border border-white/5">
                      Skill: {match.skillLevel}
                    </span>
                  </div>
                </div>

                {/* Match title details */}
                <div className="space-y-1.5 pt-1">
                  <h3 className="font-display text-base font-extrabold text-white leading-snug uppercase tracking-tight">
                    {match.format} Setup
                  </h3>
                  <p className="text-xs font-medium text-slate-400 line-clamp-2 leading-relaxed">
                    {match.description}
                  </p>
                </div>

                {/* Logistics details: time, date, venue location */}
                <div className="rounded-2xl bg-[#1A1D24] border border-white/5 p-3.5 grid grid-cols-2 gap-3 text-xxs font-medium text-slate-400">
                  <div className="flex items-center gap-1.5">
                    <Calendar className="h-3.5 w-3.5 text-slate-500 shrink-0" />
                    <span>{match.date}</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <Clock className="h-3.5 w-3.5 text-slate-500 shrink-0" />
                    <span className="truncate">{match.time}</span>
                  </div>
                  <div className="col-span-2 flex items-start gap-1.5 border-t border-white/5 pt-2 pb-0.5">
                    <MapPin className="h-3.5 w-3.5 text-lime-400 shrink-0 mt-0.5" />
                    <span className="truncate text-slate-300 font-bold">{match.venueName} • {match.location}</span>
                  </div>
                </div>

                {/* Joined players visual avatar stack */}
                <div className="space-y-1.5">
                  <div className="flex justify-between text-xxs font-bold text-slate-500">
                    <span>PLAYERS REGISTERED ({match.spotsTaken}/{match.spotsTotal})</span>
                    <span>{spotsLeft} spot{spotsLeft !== 1 ? 's' : ''} remaining</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="flex -space-x-2.5 overflow-hidden">
                      {match.playersJoined.map((player, idx) => (
                        <div 
                          key={idx}
                          title={player}
                          className="h-7 w-7 rounded-full bg-[#15171C] border-2 border-[#15171C] text-slate-300 flex items-center justify-center font-bold text-xxs font-display shadow-xs uppercase shrink-0"
                        >
                          {player.charAt(0)}
                        </div>
                      ))}
                    </div>
                    {match.playersJoined.length > 5 && (
                      <span className="text-xxxs font-bold text-slate-500 font-sans">
                        +{match.playersJoined.length - 5} others
                      </span>
                    )}
                  </div>
                </div>
              </div>

              {/* Booking split cost & Join logic trigger action bottom */}
              <div className="flex items-center justify-between border-t border-white/5 pt-4 mt-5">
                <div className="space-y-0.5">
                  <span className="text-[9px] font-bold text-slate-500 uppercase tracking-widest block font-display">INDIVIDUAL SHARE</span>
                  <span className="font-display text-base font-black text-white">₹{match.splitPrice}</span>
                </div>

                <div className="flex items-center gap-2">
                  {isJoined ? (
                    <button
                      id={`match-join-btn-${match.id}`}
                      onClick={() => onLeaveMatch(match.id, profile.name)}
                      className="rounded-xl border border-rose-500/30 hover:bg-rose-500/10 px-4 py-2 text-xs font-bold text-rose-400 bg-rose-500/5 transition cursor-pointer"
                    >
                      {isHost ? 'Cancel Hosted Game' : 'Leave Match'}
                    </button>
                  ) : (
                    <button
                      id={`match-join-btn-${match.id}`}
                      disabled={spotsLeft <= 0}
                      onClick={() => onJoinMatch(match.id, profile.name)}
                      className="rounded-xl bg-white hover:bg-lime-400 disabled:bg-white/5 disabled:hover:bg-white/5 disabled:text-slate-600 disabled:cursor-not-allowed px-5 py-2 text-xs font-extrabold text-black transition-all cursor-pointer"
                    >
                      {spotsLeft <= 0 ? 'Full' : 'Join Game'}
                    </button>
                  )}
                </div>
              </div>
            </div>
          );
        })}

        {filteredMatches.length === 0 && (
          <div className="col-span-full flex flex-col items-center justify-center py-16 text-center space-y-4">
            <span className="text-5xl">🏸🙍💨🏏</span>
            <div className="space-y-1">
              <h3 className="font-display text-lg font-bold text-white">No Postings Match Your Selection</h3>
              <p className="text-xs font-semibold text-slate-500 max-w-sm">Be the pioneer! Create a recreational Badminton or Cricket matchup post for players to join.</p>
              <button
                onClick={() => setShowHostModal(true)}
                className="mt-3 inline-flex items-center gap-1 rounded-xl bg-white text-black hover:bg-lime-400 px-4 py-2.5 text-xs font-extrabold transition active:scale-95 cursor-pointer"
              >
                Host Match Now
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Host Match creator Form Overlay */}
      <AnimatePresence>
        {showHostModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-black/80 p-4 backdrop-blur-sm">
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="relative w-full max-w-xl rounded-2xl bg-[#0F1115] shadow-2xl overflow-hidden border border-white/10"
            >
              {hostSuccess ? (
                /* Successful posting feedback */
                <div id="host-post-success" className="flex flex-col items-center justify-center py-16 px-6 text-center space-y-4">
                  <div className="h-16 w-16 rounded-full bg-lime-400/10 text-lime-400 flex items-center justify-center animate-bounce border border-lime-400/25">
                    <CheckCircle2 className="h-8 w-8 stroke-[3]" />
                  </div>
                  <div className="space-y-1">
                    <h3 className="font-display text-2xl font-black text-white uppercase tracking-tight">Success! Match Hosted</h3>
                    <p className="text-slate-400 text-sm font-semibold">Ready to find playpals in Well Play dashboard.</p>
                  </div>
                  <p className="text-xs text-slate-500">Loading new activities stream...</p>
                </div>
              ) : (
                /* Creation form page layout */
                <form onSubmit={handleCreateHostPost}>
                  <div className="bg-slate-900 px-6 py-5 text-white flex items-center justify-between border-b border-white/5">
                    <div className="flex items-center gap-2">
                      <Sparkles className="h-4.5 w-4.5 text-lime-400" />
                      <h3 className="font-display font-black text-base md:text-lg uppercase tracking-tight">Host Matchup</h3>
                    </div>
                    <button
                      type="button"
                      onClick={() => setShowHostModal(false)}
                      className="rounded-full bg-white/10 hover:bg-white/20 p-2 text-xs font-bold cursor-pointer transition border border-white/5"
                    >
                      ✕
                    </button>
                  </div>

                  <div className="max-h-[70vh] overflow-y-auto p-6 space-y-5">
                    {/* Sport toggle visual */}
                    <div className="space-y-2">
                      <label className="text-xxs font-extrabold uppercase tracking-wider text-slate-500">Sport Discipline</label>
                      <div className="grid grid-cols-2 gap-3">
                        {(['Badminton', 'Cricket'] as const).map((sport) => (
                          <button
                            key={sport}
                            type="button"
                            onClick={() => handleCreatorSportChange(sport)}
                            className={`rounded-xl border py-2.5 px-3 flex items-center justify-center gap-2 text-xs font-bold cursor-pointer transition-all ${
                              formSport === sport
                                ? 'bg-[#1A1D24] border-lime-400 text-lime-400 shadow-sm'
                                : 'bg-[#15171C] border-white/5 hover:border-white/15 text-slate-400 hover:text-white'
                            }`}
                          >
                            <span>{sport === 'Badminton' ? '🏸' : '🏏'}</span>
                            {sport}
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* Format Selector */}
                    <div className="space-y-2">
                      <label className="text-xxs font-extrabold uppercase tracking-wider text-slate-500">Game Format</label>
                      <select
                        value={formFormat}
                        onChange={(e) => setFormFormat(e.target.value)}
                        className="w-full rounded-xl border border-white/5 bg-[#1A1D24] px-3 py-2.5 text-xs font-bold text-slate-200 focus:outline-none focus:border-white/25"
                      >
                        {availableFormats.map((fmt) => (
                          <option key={fmt} value={fmt} className="bg-[#0F1115] text-white">{fmt}</option>
                        ))}
                      </select>
                    </div>

                    {/* Venue Select option */}
                    <div className="space-y-2">
                      <label className="text-xxs font-extrabold uppercase tracking-wider text-slate-500 font-sans">Play Location (Verified Arena)</label>
                      <select
                        value={formVenueId}
                        onChange={(e) => setFormVenueId(e.target.value)}
                        className="w-full rounded-xl border border-white/5 bg-[#1A1D24] px-3 py-2.5 text-xs font-bold text-slate-200 focus:outline-none focus:border-white/25"
                      >
                        {venues.filter(v => v.sport === formSport).map((venue) => (
                          <option key={venue.id} value={venue.id} className="bg-[#0F1115] text-white">
                            {venue.name} (Hourly: ₹{venue.pricePerHour})
                          </option>
                        ))}
                      </select>
                    </div>

                    {/* Date and Time slots */}
                    <div className="grid gap-4 sm:grid-cols-2">
                      <div className="space-y-2">
                        <label className="text-xxs font-extrabold uppercase tracking-wider text-slate-500">Date Selection</label>
                        <select
                          value={formDate}
                          onChange={(e) => setFormDate(e.target.value)}
                          className="w-full rounded-xl border border-white/5 bg-[#1A1D24] px-3 py-2.5 text-xs font-bold text-slate-200"
                        >
                          <option value="May 22, 2026" className="bg-[#0F1115]">May 22, 2026 (Fri)</option>
                          <option value="May 23, 2026" className="bg-[#0F1115]">May 23, 2026 (Sat)</option>
                          <option value="May 24, 2026" className="bg-[#0F1115]">May 24, 2026 (Sun)</option>
                        </select>
                      </div>

                      <div className="space-y-2">
                        <label className="text-xxs font-extrabold uppercase tracking-wider text-slate-500">Time Band</label>
                        <input
                          type="text"
                          value={formTime}
                          onChange={(e) => setFormTime(e.target.value)}
                          placeholder="e.g. 07:00 AM - 08:00 AM"
                          required
                          className="w-full rounded-xl border border-white/5 bg-[#1A1D24] px-3 py-2.5 text-xs font-bold text-slate-200 focus:outline-none focus:border-white/25"
                        />
                      </div>
                    </div>

                    {/* Price & Max Spots limit */}
                    <div className="grid gap-4 sm:grid-cols-3">
                      <div className="space-y-2">
                        <label className="text-xxs font-extrabold uppercase tracking-wider text-slate-500">Split Share Fee (₹)</label>
                        <input
                          type="number"
                          value={formPrice}
                          onChange={(e) => setFormPrice(Number(e.target.value))}
                          min="0"
                          max="2000"
                          required
                          className="w-full rounded-xl border border-white/5 bg-[#1A1D24] px-3 py-2 text-xs font-bold text-slate-200"
                        />
                      </div>

                      <div className="space-y-2">
                        <label className="text-xxs font-extrabold uppercase tracking-wider text-slate-500">Max Players Spot</label>
                        <input
                          type="number"
                          value={formSpots}
                          onChange={(e) => setFormSpots(Number(e.target.value))}
                          min="2"
                          max="40"
                          required
                          className="w-full rounded-xl border border-white/5 bg-[#1A1D24] px-3 py-2 text-xs font-bold text-slate-200"
                        />
                      </div>

                      <div className="space-y-2">
                        <label className="text-xxs font-extrabold uppercase tracking-wider text-slate-500">Skill Preference</label>
                        <select
                          value={formSkill}
                          onChange={(e) => setFormSkill(e.target.value as SkillLevel)}
                          className="w-full rounded-xl border border-white/5 bg-[#1A1D24] px-3 py-2.5 text-xs font-bold text-slate-200 focus:outline-none"
                        >
                          <option value="All Levels" className="bg-[#0F1115]">All Levels</option>
                          <option value="Beginner" className="bg-[#0F1115]">Beginner Only</option>
                          <option value="Intermediate" className="bg-[#0F1115]">Intermediate</option>
                          <option value="Advanced" className="bg-[#0F1115]">Advanced Pro</option>
                        </select>
                      </div>
                    </div>

                    {/* Brief description text block */}
                    <div className="space-y-2">
                      <label className="text-xxs font-extrabold uppercase tracking-wider text-slate-500 block pb-1">Brief Setup Notes (Gear details, shuttle rule)</label>
                      <textarea
                        value={formDesc}
                        onChange={(e) => setFormDesc(e.target.value)}
                        placeholder="e.g. We will play with feather shuttlecocks. Please carry your own racket. Split pitch fee."
                        rows={3}
                        className="w-full rounded-xl border border-white/5 bg-[#1A1D24] p-3 text-xs font-medium text-slate-200 placeholder-slate-500 focus:outline-none focus:border-white/20"
                      />
                    </div>
                  </div>

                  {/* Submit buttons */}
                  <div className="border-t border-white/5 p-4 flex justify-end gap-3 bg-[#15171C]">
                    <button
                      type="button"
                      onClick={() => setShowHostModal(false)}
                      className="rounded-xl border border-white/10 bg-white/5 px-4 py-2.5 text-xs font-bold text-slate-400 hover:text-white transition cursor-pointer"
                    >
                      Cancel
                    </button>
                    <button
                      type="submit"
                      className="rounded-xl bg-white hover:bg-lime-400 hover:text-black px-6 py-2.5 text-xs font-extrabold text-black transition-all cursor-pointer flex items-center gap-1.5"
                    >
                      Publish Post
                    </button>
                  </div>
                </form>
              )}
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
