/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useMemo } from 'react';
import { motion } from 'motion/react';
import { 
  User, 
  Phone, 
  Award, 
  MapPin, 
  Calendar, 
  Clock, 
  Edit2, 
  Check, 
  X, 
  Grid,
  TrendingUp,
  Shield,
  Star,
  Zap,
  Info
} from 'lucide-react';
import { UserProfile, Booking, Match, SkillLevel } from '../types';

interface ProfilePageProps {
  profile: UserProfile;
  onUpdateProfile: (updatedProfile: UserProfile) => void;
  bookings: Booking[];
  matches: Match[];
  onCancelBooking: (bookingId: string) => void;
  onLeaveMatch: (matchId: string, playerName: string) => void;
}

export default function ProfilePage({
  profile,
  onUpdateProfile,
  bookings,
  matches,
  onCancelBooking,
  onLeaveMatch
}: ProfilePageProps) {
  // Editing states
  const [isEditing, setIsEditing] = useState(false);
  const [editName, setEditName] = useState(profile.name);
  const [editPhone, setEditPhone] = useState(profile.phone);
  const [editBio, setEditBio] = useState(profile.bio);
  const [editBadmintonLevel, setEditBadmintonLevel] = useState<SkillLevel>(profile.badmintonLevel);
  const [editCricketLevel, setEditCricketLevel] = useState<SkillLevel>(profile.cricketLevel);

  // Users hosted/joined matches
  const joinedMatches = useMemo(() => {
    return matches.filter(m => m.playersJoined.includes(profile.name));
  }, [matches, profile.name]);

  const saveProfileHandler = (e: React.FormEvent) => {
    e.preventDefault();
    onUpdateProfile({
      ...profile,
      name: editName,
      phone: editPhone,
      bio: editBio,
      badmintonLevel: editBadmintonLevel,
      cricketLevel: editCricketLevel
    });
    setIsEditing(false);
  };

  // Badge unlock evaluations
  const badgeStatus = useMemo(() => {
    const hostedCount = matches.filter(m => m.hostName === profile.name).length;
    const isEarlyBird = bookings.some(b => b.timeSlot.includes('06:00 AM') || b.timeSlot.includes('07:00 AM'));
    const isSixerKing = joinedMatches.some(m => m.sport === 'Cricket');
    const isFairPlay = profile.karmaPoints >= 100;

    return {
      earlyBird: isEarlyBird,
      superHost: hostedCount > 0,
      sixerKing: isSixerKing,
      fairPlay: isFairPlay
    };
  }, [bookings, matches, joinedMatches, profile]);

  return (
    <div id="profile-viewport" className="space-y-6">
      <div className="grid gap-6 lg:grid-cols-12">
        
        {/* LEFT COLUMN: Profile info & stats */}
        <div className="lg:col-span-4 space-y-6">
          <div className="rounded-3xl border border-white/5 bg-[#15171C] p-6 shadow-lg shadow-black/10 space-y-6">
            
            {/* Header with Edit CTA */}
            <div className="flex items-center justify-between">
              <span className="text-xxs font-extrabold uppercase tracking-widest text-slate-500">Player Card</span>
              {!isEditing && (
                <button
                  onClick={() => setIsEditing(true)}
                  className="rounded-lg p-1.5 hover:bg-white/5 text-slate-500 hover:text-white transition cursor-pointer"
                >
                  <Edit2 className="h-4 w-4" />
                </button>
              )}
            </div>

            {isEditing ? (
              /* Profile Editor layout */
              <form onSubmit={saveProfileHandler} className="space-y-4">
                <div className="flex flex-col items-center pb-2">
                  <img 
                    referrerPolicy="no-referrer"
                    src={profile.avatar} 
                    alt="avatar" 
                    className="h-16 w-16 rounded-full border-2 border-white/5 object-cover" 
                  />
                  <span className="text-xxs font-bold text-slate-500 font-sans mt-1">Well Play Verified Avatar</span>
                </div>

                <div className="space-y-3">
                  <div>
                    <label className="text-xxxs font-extrabold text-slate-500 uppercase tracking-wider block mb-1">Full Name</label>
                    <input
                      type="text"
                      value={editName}
                      onChange={(e) => setEditName(e.target.value)}
                      required
                      className="w-full rounded-xl border border-white/5 bg-[#0F1115] px-3 py-2 text-xs font-bold text-slate-200 focus:outline-none focus:border-white/10"
                    />
                  </div>

                  <div>
                    <label className="text-xxxs font-extrabold text-slate-500 uppercase tracking-wider block mb-1">Phone Number</label>
                    <input
                      type="text"
                      value={editPhone}
                      onChange={(e) => setEditPhone(e.target.value)}
                      required
                      className="w-full rounded-xl border border-white/5 bg-[#0F1115] px-3 py-2 text-xs font-bold text-slate-200 focus:outline-none focus:border-white/10"
                    />
                  </div>

                  <div>
                    <label className="text-xxxs font-extrabold text-slate-500 uppercase tracking-wider block mb-1">Badminton Skill Level</label>
                    <select
                      value={editBadmintonLevel}
                      onChange={(e) => setEditBadmintonLevel(e.target.value as SkillLevel)}
                      className="w-full rounded-xl border border-white/5 bg-[#0F1115] px-3 py-2 text-xs font-bold text-slate-200 focus:outline-none focus:border-white/10"
                    >
                      <option value="Beginner" className="bg-[#0F1115] text-white font-sans mt-1">Beginner</option>
                      <option value="Intermediate" className="bg-[#0F1115] text-white font-sans mt-1">Intermediate</option>
                      <option value="Advanced" className="bg-[#0F1115] text-white font-sans mt-1">Advanced</option>
                    </select>
                  </div>

                  <div>
                    <label className="text-xxxs font-extrabold text-slate-500 uppercase tracking-wider block mb-1">Cricket Skill Level</label>
                    <select
                      value={editCricketLevel}
                      onChange={(e) => setEditCricketLevel(e.target.value as SkillLevel)}
                      className="w-full rounded-xl border border-white/5 bg-[#0F1115] px-3 py-2 text-xs font-bold text-slate-200 focus:outline-none focus:border-white/10"
                    >
                      <option value="Beginner" className="bg-[#0F1115] text-white font-sans mt-1">Beginner</option>
                      <option value="Intermediate" className="bg-[#0F1115] text-white font-sans mt-1">Intermediate</option>
                      <option value="Advanced" className="bg-[#0F1115] text-white font-sans mt-1">Advanced</option>
                    </select>
                  </div>

                  <div>
                    <label className="text-xxxs font-extrabold text-slate-500 uppercase tracking-wider block mb-1">Sports Biography</label>
                    <textarea
                      value={editBio}
                      onChange={(e) => setEditBio(e.target.value)}
                      rows={3}
                      className="w-full rounded-xl border border-white/5 bg-[#0F1115] p-2.5 text-xs font-medium text-slate-200 focus:outline-none focus:border-white/10"
                    />
                  </div>
                </div>

                <div className="flex gap-2 pt-2">
                  <button
                    type="submit"
                    className="flex-1 rounded-xl bg-white hover:bg-[#a3e635] text-black font-extrabold py-2 text-xs cursor-pointer transition-all flex items-center justify-center gap-1 hover:scale-[1.02]"
                  >
                    <Check className="h-4 w-4 stroke-[3]" /> Save
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setEditName(profile.name);
                      setEditPhone(profile.phone);
                      setEditBio(profile.bio);
                      setIsEditing(false);
                    }}
                    className="rounded-xl border border-white/10 hover:bg-white/5 px-3.5 py-2 text-xs font-bold text-slate-400 cursor-pointer"
                  >
                    Cancel
                  </button>
                </div>
              </form>
            ) : (
              /* Standard Static Profile display block */
              <div className="space-y-5 text-center flex flex-col items-center">
                <img 
                  referrerPolicy="no-referrer"
                  src={profile.avatar} 
                  alt={profile.name} 
                  className="h-20 w-20 rounded-full border-4 border-white/5 bg-[#1A1D24] object-cover shadow-sm select-none"
                />
                
                <div className="space-y-1">
                  <h3 className="font-display text-lg font-black text-white leading-none uppercase tracking-tight">{profile.name}</h3>
                  <p className="text-xxs font-semibold text-slate-500 flex items-center gap-1 justify-center">
                    <Phone className="h-3 w-3" /> {profile.phone}
                  </p>
                </div>

                <p className="text-xs font-medium text-slate-400 leading-relaxed italic max-w-xs px-2">
                  "{profile.bio}"
                </p>

                {/* Individual sports index ratings */}
                <div className="w-full grid grid-cols-2 gap-3 pt-2 text-left">
                  <div className="rounded-xl bg-lime-400/5 border border-lime-400/10 p-3 space-y-1">
                    <span className="text-[9px] font-extrabold text-lime-400 uppercase tracking-widest block font-display">Badminton</span>
                    <span className="text-xs font-black text-white font-display block">{profile.badmintonLevel}</span>
                  </div>
                  <div className="rounded-xl bg-yellow-400/5 border border-yellow-400/10 p-3 space-y-1">
                    <span className="text-[9px] font-extrabold text-yellow-400 uppercase tracking-widest block font-display">Cricket</span>
                    <span className="text-xs font-black text-white font-display block">{profile.cricketLevel}</span>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Earned Badges Showcase */}
          <div className="rounded-3xl border border-white/5 bg-[#15171C] p-6 shadow-lg shadow-black/10 space-y-4">
            <h4 className="font-display font-extrabold text-xs text-slate-500 uppercase tracking-wider">Unlocked Achievements</h4>
            
            <div className="grid grid-cols-2 gap-3.5">
              {/* Early Bird Badge */}
              <div className={`rounded-xl border p-3 flex flex-col items-center text-center space-y-1.5 ${
                badgeStatus.earlyBird 
                  ? 'border-lime-400/20 bg-lime-400/5 text-slate-200' 
                  : 'border-white/5 bg-[#1A1D24]/50 text-[#3A3F4C]'
              }`}>
                <span className={`text-2xl ${badgeStatus.earlyBird ? '' : 'grayscale opacity-20'}`}>🌅</span>
                <div className="space-y-0.5">
                  <span className="text-[9px] font-extrabold tracking-wide block">Early Bird</span>
                  <span className="text-[8px] font-normal leading-tight block text-slate-500">Court booked before 7:30 AM</span>
                </div>
              </div>

              {/* Super Host Badge */}
              <div className={`rounded-xl border p-3 flex flex-col items-center text-center space-y-1.5 ${
                badgeStatus.superHost 
                  ? 'border-amber-400/20 bg-amber-400/5 text-slate-200' 
                  : 'border-white/5 bg-[#1A1D24]/50 text-[#3A3F4C]'
              }`}>
                <span className={`text-2xl ${badgeStatus.superHost ? '' : 'grayscale opacity-20'}`}>🏆</span>
                <div className="space-y-0.5">
                  <span className="text-[9px] font-extrabold tracking-wide block">Super Host</span>
                  <span className="text-[8px] font-normal leading-tight block text-slate-500">Host a match for buddy search</span>
                </div>
              </div>

              {/* Sixer King Badge */}
              <div className={`rounded-xl border p-3 flex flex-col items-center text-center space-y-1.5 ${
                badgeStatus.sixerKing 
                  ? 'border-cyan-400/20 bg-cyan-400/5 text-slate-200' 
                  : 'border-white/5 bg-[#1A1D24]/50 text-[#3A3F4C]'
              }`}>
                <span className={`text-2xl ${badgeStatus.sixerKing ? '' : 'grayscale opacity-20'}`}>💥</span>
                <div className="space-y-0.5">
                  <span className="text-[9px] font-extrabold tracking-wide block">Sixer King</span>
                  <span className="text-[8px] font-normal leading-tight block text-slate-500">Join playing Cricket match</span>
                </div>
              </div>

              {/* Fair Play Legend Badge */}
              <div className={`rounded-xl border p-3 flex flex-col items-center text-center space-y-1.5 ${
                badgeStatus.fairPlay 
                  ? 'border-violet-400/20 bg-violet-400/5 text-slate-200' 
                  : 'border-white/5 bg-[#1A1D24]/50 text-[#3A3F4C]'
              }`}>
                <span className={`text-2xl ${badgeStatus.fairPlay ? '' : 'grayscale opacity-20'}`}>🛡️</span>
                <div className="space-y-0.5">
                  <span className="text-[9px] font-extrabold tracking-wide block">Fair Play</span>
                  <span className="text-[8px] font-normal leading-tight block text-slate-500">Earn over 100 Karma points</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* RIGHT COLUMN: Active scheduled items */}
        <div className="lg:col-span-8 space-y-6">
          
          {/* Section A: My Court Bookings */}
          <div className="rounded-3xl border border-white/5 bg-[#15171C] p-6 shadow-lg shadow-black/10 space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="font-display font-extrabold text-white text-sm md:text-base uppercase tracking-tight">My Scheduled Court Bookings</h3>
              <span className="rounded-lg bg-white/5 px-2.5 py-1 text-xxs font-bold text-slate-400 border border-white/5">{bookings.length} reservations</span>
            </div>

            {bookings.length === 0 ? (
              <div className="flex flex-col items-center justify-center py-12 text-center space-y-2 border border-dashed border-white/5 bg-white/5 rounded-2xl">
                <span className="text-3xl">🗓️ Empty</span>
                <p className="text-xs font-semibold text-slate-500">No active bookings found. Select premium courts on the "Book Arena" tab.</p>
              </div>
            ) : (
              <div className="grid gap-4 sm:grid-cols-2">
                {bookings.map((bk) => (
                  <div key={bk.id} className="relative rounded-2xl border border-white/5 bg-[#1A1D24] p-4 space-y-4 shadow-sm">
                    <button
                      onClick={() => onCancelBooking(bk.id)}
                      title="Cancel Booking"
                      className="absolute right-3 top-3 rounded-full hover:bg-white/5 p-1 text-slate-500 hover:text-rose-400 transition cursor-pointer border border-transparent"
                    >
                      <X className="h-3.5 w-3.5" />
                    </button>

                    <div className="flex items-center gap-3">
                      <span className="text-3xl select-none">{bk.sport === 'Badminton' ? '🏸' : '🏏'}</span>
                      <div className="space-y-0.5 min-w-0 pr-4">
                        <h4 className="font-display text-xs font-black text-white truncate uppercase tracking-tight">{bk.venueName}</h4>
                        <span className="text-[10px] font-extrabold text-slate-500">Lane Court #{bk.courtNumber}</span>
                      </div>
                    </div>

                    <div className="rounded-lg bg-[#0F1115] p-2.5 space-y-1 text-xxs font-medium text-slate-400">
                      <div className="flex items-center gap-1.5">
                        <Calendar className="h-3.5 w-3.5 text-slate-500 shrink-0" />
                        <span>{bk.date}</span>
                      </div>
                      <div className="flex items-center gap-1.5">
                        <Clock className="h-3.5 w-3.5 text-slate-500 shrink-0" />
                        <span className="truncate">{bk.timeSlot}</span>
                      </div>
                    </div>

                    <div className="flex items-center justify-between border-t border-white/5 pt-2.5">
                      <span className="text-[9px] font-bold text-slate-500">PAID TOTAL</span>
                      <span className="text-xs font-sans font-extrabold text-white flex items-center">
                        ₹{bk.totalPaid} {bk.isSplit && <span className="text-xxs text-lime-400 font-bold ml-1 font-display">(Split Match)</span>}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Section B: My Active Matches */}
          <div className="rounded-3xl border border-white/5 bg-[#15171C] p-6 shadow-lg shadow-black/10 space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="font-display font-extrabold text-white text-sm md:text-base uppercase tracking-tight">My Registered Matches</h3>
              <span className="rounded-lg bg-white/5 px-2.5 py-1 text-xxs font-bold text-slate-400 border border-white/5">{joinedMatches.length} fixtures</span>
            </div>

            {joinedMatches.length === 0 ? (
              <div className="flex flex-col items-center justify-center py-12 text-center space-y-2 border border-dashed border-white/5 bg-white/5 rounded-2xl">
                <span className="text-3xl">⚔️ Empty</span>
                <p className="text-xs font-semibold text-slate-500">No registered matches yet. Seek playpals on the "Find Playpals" tab.</p>
              </div>
            ) : (
              <div className="space-y-3.5">
                {joinedMatches.map((match) => {
                  const isHost = match.hostName === profile.name;
                  
                  return (
                    <div 
                      key={match.id} 
                      className="group flex flex-col justify-between sm:flex-row sm:items-center rounded-2xl border border-white/5 p-4 bg-[#1A1D24] hover:border-lime-400/20 transition-all duration-300 gap-4"
                    >
                      <div className="flex items-start gap-3">
                        <span className="text-2xl select-none shrink-0 mt-1">
                          {match.sport === 'Badminton' ? '🏸' : '🏏'}
                        </span>
                        <div className="space-y-1">
                          <div className="flex items-center gap-1.5">
                            <h4 className="font-display text-sm font-extrabold text-white truncate uppercase tracking-tight">
                              {match.format}
                            </h4>
                            {isHost ? (
                              <span className="rounded-full bg-white text-black px-1.5 py-0.5 text-[8px] font-extrabold inline uppercase tracking-wider">HOSTED</span>
                            ) : (
                              <span className="rounded-full bg-lime-400/10 text-lime-400 border border-lime-400/20 px-1.5 py-0.5 text-[8px] font-bold inline uppercase tracking-wider">PLAYPAL</span>
                            )}
                          </div>
                          
                          <p className="text-slate-400 font-medium text-xxs flex items-center gap-1">
                            <MapPin className="h-3 w-3 text-lime-400 inline" />
                            {match.venueName} ({match.location})
                          </p>

                          <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-[10px] text-slate-500 pt-1 font-medium">
                            <span>{match.date}</span>
                            <span className="inline-block h-1 w-1 bg-white/10 rounded-full" />
                            <span>{match.time}</span>
                          </div>
                        </div>
                      </div>

                      {/* Cancel Match roster spot */}
                      <div className="flex items-center gap-3 shrink-0 justify-between sm:justify-start">
                        <div className="text-left sm:text-right">
                          <span className="text-[10px] font-bold text-slate-500 uppercase tracking-widest block font-display">CONTRIBUTION</span>
                          <span className="text-xs font-black text-white font-sans">₹{match.splitPrice}</span>
                        </div>
                        <button
                          id={`profile-leave-match-btn-${match.id}`}
                          onClick={() => onLeaveMatch(match.id, profile.name)}
                          className="rounded-xl border border-rose-500/30 hover:bg-rose-500/10 px-4 py-2 text-xxs font-bold text-rose-400 bg-rose-500/5 cursor-pointer transition flex items-center gap-1 shrink-0"
                        >
                          <X className="h-3.5 w-3.5" />
                          {isHost ? 'Cancel Match' : 'Leave Spot'}
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
