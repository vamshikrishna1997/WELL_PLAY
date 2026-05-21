/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { 
  Home, 
  Calendar, 
  Users, 
  MessageSquare, 
  User, 
  Activity, 
  Trophy,
  Sparkles,
  Info
} from 'lucide-react';

// Models and types
import { Sport, Venue, Match, Booking, Club, Message, UserProfile } from './types';

// Seed data
import { 
  SEED_VENUES, 
  SEED_MATCHES, 
  SEED_CLUBS, 
  INITIAL_MESSAGES, 
  DEFAULT_PROFILE 
} from './data';

// Custom views
import Dashboard from './components/Dashboard';
import BookVenues from './components/BookVenues';
import Playpals from './components/Playpals';
import ClubsHub from './components/ClubsHub';
import ProfilePage from './components/ProfilePage';

export default function App() {
  // Navigation State
  const [activeTab, setActiveTab] = useState<string>('home');
  const [activeSportFilter, setActiveSportFilter] = useState<Sport | 'All'>('All');

  // Core Reactive States (Sourced from LocalStorage or seed data)
  const [profile, setProfile] = useState<UserProfile>(() => {
    const saved = localStorage.getItem('wellplay_profile');
    return saved ? JSON.parse(saved) : DEFAULT_PROFILE;
  });

  const [bookings, setBookings] = useState<Booking[]>(() => {
    const saved = localStorage.getItem('wellplay_bookings');
    return saved ? JSON.parse(saved) : [];
  });

  const [matches, setMatches] = useState<Match[]>(() => {
    const saved = localStorage.getItem('wellplay_matches');
    return saved ? JSON.parse(saved) : SEED_MATCHES;
  });

  const [messages, setMessages] = useState<Message[]>(() => {
    const saved = localStorage.getItem('wellplay_messages');
    return saved ? JSON.parse(saved) : INITIAL_MESSAGES;
  });

  const [registeredClubs, setRegisteredClubs] = useState<string[]>(() => {
    const saved = localStorage.getItem('wellplay_user_clubs');
    // Start automatically joined to HSR Badminton Club for better initial visual feel!
    return saved ? JSON.parse(saved) : ['c_bad_1'];
  });

  // Persist state updates to LocalStorage safely
  useEffect(() => {
    localStorage.setItem('wellplay_profile', JSON.stringify(profile));
  }, [profile]);

  useEffect(() => {
    localStorage.setItem('wellplay_bookings', JSON.stringify(bookings));
  }, [bookings]);

  useEffect(() => {
    localStorage.setItem('wellplay_matches', JSON.stringify(matches));
  }, [matches]);

  useEffect(() => {
    localStorage.setItem('wellplay_messages', JSON.stringify(messages));
  }, [messages]);

  useEffect(() => {
    localStorage.setItem('wellplay_user_clubs', JSON.stringify(registeredClubs));
  }, [registeredClubs]);

  // Handler: Add a scheduled court booking
  const handleAddBooking = (newBooking: Booking) => {
    setBookings((prev) => [newBooking, ...prev]);
    
    // Add Karma points for checking in / playing!
    setProfile((prev) => ({
      ...prev,
      karmaPoints: prev.karmaPoints + 10
    }));
  };

  // Handler: Cancel scheduled court booking
  const handleCancelBooking = (bookingId: string) => {
    setBookings((prev) => prev.filter((b) => b.id !== bookingId));
    
    // Decrement Karma points moderately
    setProfile((prev) => ({
      ...prev,
      karmaPoints: Math.max(0, prev.karmaPoints - 5)
    }));
  };

  // Handler: Join an existing Playpal recreation match
  const handleJoinMatch = (matchId: string, playerName: string) => {
    setMatches((prev) => 
      prev.map((match) => {
        if (match.id === matchId && !match.playersJoined.includes(playerName)) {
          return {
            ...match,
            spotsTaken: match.spotsTaken + 1,
            playersJoined: [...match.playersJoined, playerName]
          };
        }
        return match;
      })
    );
  };

  // Handler: Leave or withdraw from match
  const handleLeaveMatch = (matchId: string, playerName: string) => {
    const matchObj = matches.find(m => m.id === matchId);
    if (!matchObj) return;

    const isHost = matchObj.hostName === playerName;

    if (isHost) {
      // If host cancels match, delete matching completely from listing!
      setMatches((prev) => prev.filter((m) => m.id !== matchId));
      
      // Reduce host contribution karma
      setProfile((prev) => ({
        ...prev,
        karmaPoints: Math.max(0, prev.karmaPoints - 15)
      }));
    } else {
      // Regular player leaving matching slot
      setMatches((prev) => 
        prev.map((match) => {
          if (match.id === matchId && match.playersJoined.includes(playerName)) {
            return {
              ...match,
              spotsTaken: Math.max(1, match.spotsTaken - 1),
              playersJoined: match.playersJoined.filter((name) => name !== playerName)
            };
          }
          return match;
        })
      );
    }
  };

  // Handler: Host a completely new recreation match
  const handleHostMatch = (newMatch: Match) => {
    setMatches((prev) => [newMatch, ...prev]);
    
    // Hosting gives maximum active community reputation rating points!
    setProfile((prev) => ({
      ...prev,
      karmaPoints: prev.karmaPoints + 15
    }));
  };

  // Handler: Join a sport-specific social club
  const handleJoinClub = (clubId: string) => {
    if (!registeredClubs.includes(clubId)) {
      setRegisteredClubs((prev) => [...prev, clubId]);
    }
  };

  // Handler: Resign from a sport school club
  const handleLeaveClub = (clubId: string) => {
    setRegisteredClubs((prev) => prev.filter((id) => id !== clubId));
  };

  // Handler: Send community live group chats
  const handleAddMessage = (newMsg: Message) => {
    setMessages((prev) => [...prev, newMsg]);
  };

  // Handler: Save profile modifications
  const handleUpdateProfile = (updatedProfile: UserProfile) => {
    // If name is edited, update their name tag inside all matching games that they host
    const oldName = profile.name;
    const newName = updatedProfile.name;

    if (oldName !== newName) {
      setMatches((prev) => 
        prev.map((match) => {
          let updatedPlayers = match.playersJoined.map(p => p === oldName ? newName : p);
          let updatedHost = match.hostName === oldName ? newName : match.hostName;
          
          return {
            ...match,
            hostName: updatedHost,
            playersJoined: updatedPlayers
          };
        })
      );
    }

    setProfile(updatedProfile);
  };

  return (
    <div id="wellplay-app" className="min-h-screen bg-[#0A0B0D] text-slate-200 flex flex-col font-sans antialiased">
      
      {/* Top Banner Branding Navigation Bar */}
      <header id="main-navigation-header" className="sticky top-0 z-40 bg-[#0F1115] border-b border-white/5 shadow-xxs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          
          {/* Logo Branding - Humble literal name with neon emerald sports touch */}
          <div 
            onClick={() => { setActiveSportFilter('All'); setActiveTab('home'); }} 
            className="flex items-center gap-2 cursor-pointer group"
          >
            <div className="h-9 w-9 rounded-xl bg-gradient-to-tr from-lime-400 to-emerald-500 text-black flex items-center justify-center font-black text-lg shadow-md shadow-lime-400/10 group-hover:from-lime-300 group-hover:to-emerald-400 transition">
              WP
            </div>
            <div className="flex flex-col">
              <span className="font-display text-lg font-black tracking-tighter uppercase leading-none text-white">
                WELL PLAY
              </span>
              <span className="text-[9px] font-extrabold text-lime-400 uppercase tracking-widest text-left mt-0.5 leading-none">
                Badminton • Cricket
              </span>
            </div>
          </div>

          {/* Desktop Navigation Link row */}
          <nav id="desktop-nav" className="hidden md:flex items-center gap-1.5">
            {[
              { id: 'home', label: 'Dashboard', icon: <Home className="h-4 w-4" /> },
              { id: 'book', label: 'Book Arena', icon: <Calendar className="h-4 w-4" /> },
              { id: 'play', label: 'Playpals', icon: <Users className="h-4 w-4" /> },
              { id: 'clubs', label: 'Clubs Lounge', icon: <MessageSquare className="h-4 w-4" /> },
              { id: 'profile', label: 'My Playcard', icon: <User className="h-4 w-4" /> },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => {
                  if (tab.id !== 'book' && tab.id !== 'play') {
                    setActiveSportFilter('All');
                  }
                  setActiveTab(tab.id);
                }}
                className={`flex items-center gap-1.5 rounded-xl px-4 py-2 text-xs font-bold transition-all cursor-pointer border ${
                  activeTab === tab.id
                    ? 'bg-white/10 text-white border-white/10 shadow-sm'
                    : 'text-slate-400 hover:text-white hover:bg-white/5 border-transparent'
                }`}
              >
                {tab.icon}
                <span>{tab.label}</span>
              </button>
            ))}
          </nav>

          {/* Quick Header Right Widget: Profile indicator */}
          <div 
            onClick={() => setActiveTab('profile')} 
            className="flex items-center gap-2.5 bg-white/5 border border-white/10 hover:border-white/20 rounded-2xl p-1.5 pr-3 cursor-pointer transition select-none"
          >
            <img 
              referrerPolicy="no-referrer"
              src={profile.avatar} 
              alt="avatar" 
              className="h-7 w-7 rounded-lg object-cover bg-[#15171C]" 
            />
            <div className="flex flex-col text-left">
              <span className="text-[10px] font-black text-white leading-none truncate max-w-[80px]">
                {profile.name.split(' ')[0]}
              </span>
              <span className="text-[8px] font-extrabold text-lime-400 mt-0.5 leading-none">
                ⭐️ {profile.karmaPoints} karma
              </span>
            </div>
          </div>

        </div>
      </header>

      {/* Main active viewport layout workspace */}
      <main id="app-content-workspace" className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8 pb-24 md:pb-12">
        {activeTab === 'home' && (
          <Dashboard
            onTabChange={setActiveTab}
            activeSportFilter={activeSportFilter}
            setActiveSportFilter={setActiveSportFilter}
            profile={profile}
            bookings={bookings}
            matches={matches}
          />
        )}
        {activeTab === 'book' && (
          <BookVenues
            venues={SEED_VENUES}
            activeSportFilter={activeSportFilter}
            setActiveSportFilter={setActiveSportFilter}
            onAddBooking={handleAddBooking}
            profile={profile}
          />
        )}
        {activeTab === 'play' && (
          <Playpals
            matches={matches}
            onJoinMatch={handleJoinMatch}
            onLeaveMatch={handleLeaveMatch}
            onHostMatch={handleHostMatch}
            profile={profile}
            venues={SEED_VENUES}
            activeSportFilter={activeSportFilter}
            setActiveSportFilter={setActiveSportFilter}
          />
        )}
        {activeTab === 'clubs' && (
          <ClubsHub
            clubs={SEED_CLUBS}
            registeredClubs={registeredClubs}
            onJoinClub={handleJoinClub}
            onLeaveClub={handleLeaveClub}
            messages={messages}
            onAddMessage={handleAddMessage}
            profile={profile}
          />
        )}
        {activeTab === 'profile' && (
          <ProfilePage
            profile={profile}
            onUpdateProfile={handleUpdateProfile}
            bookings={bookings}
            matches={matches}
            onCancelBooking={handleCancelBooking}
            onLeaveMatch={handleLeaveMatch}
          />
        )}
      </main>

      {/* Styled bottom navigation utility bar (Mobile responsive layouts) */}
      <div id="mobile-nav-bar" className="fixed bottom-0 left-0 right-0 z-40 bg-[#0F1115] border-t border-white/5 flex justify-around py-2.5 md:hidden shadow-lg shadow-black/15 px-4 animate-fade-in">
        {[
          { id: 'home', icon: <Home className="h-5 w-5" />, label: 'Home' },
          { id: 'book', icon: <Calendar className="h-5 w-5" />, label: 'Book' },
          { id: 'play', icon: <Users className="h-5 w-5" />, label: 'Playpals' },
          { id: 'clubs', icon: <MessageSquare className="h-5 w-5" />, label: 'Chat' },
          { id: 'profile', icon: <User className="h-5 w-5" />, label: 'Profile' },
        ].map((tab) => (
          <button
            key={tab.id}
            onClick={() => {
              if (tab.id !== 'book' && tab.id !== 'play') {
                setActiveSportFilter('All');
              }
              setActiveTab(tab.id);
            }}
            className={`flex flex-col items-center gap-0.5 transition cursor-pointer select-none ${
              activeTab === tab.id ? 'text-lime-400 font-extrabold' : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            {tab.icon}
            <span className="text-[9px] font-bold tracking-wide">{tab.label}</span>
          </button>
        ))}
      </div>

    </div>
  );
}
