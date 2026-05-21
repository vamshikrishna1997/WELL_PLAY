/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useMemo, useRef, useEffect } from 'react';
import { motion } from 'motion/react';
import { 
  Users, 
  Send, 
  MessageSquare, 
  Hash, 
  Sparkles, 
  CheckCircle2, 
  Plus, 
  Info,
  Calendar,
  Club as ClubIcon
} from 'lucide-react';
import { Club, Message, UserProfile } from '../types';

interface ClubsHubProps {
  clubs: Club[];
  registeredClubs: string[];
  onJoinClub: (clubId: string) => void;
  onLeaveClub: (clubId: string) => void;
  messages: Message[];
  onAddMessage: (msg: Message) => void;
  profile: UserProfile;
}

export default function ClubsHub({
  clubs,
  registeredClubs,
  onJoinClub,
  onLeaveClub,
  messages,
  onAddMessage,
  profile
}: ClubsHubProps) {
  // Active selected club
  const [selectedClubId, setSelectedClubId] = useState<string>(clubs[0]?.id || '');
  
  // Text state for composing a message
  const [typedMessage, setTypedMessage] = useState('');
  
  const chatBottomRef = useRef<HTMLDivElement | null>(null);

  const activeClubObj = useMemo(() => {
    return clubs.find(c => c.id === selectedClubId) || clubs[0];
  }, [clubs, selectedClubId]);

  const activeClubMessages = useMemo(() => {
    return messages.filter(m => m.clubId === selectedClubId);
  }, [messages, selectedClubId]);

  const isJoinedObj = useMemo(() => {
    return registeredClubs.includes(selectedClubId);
  }, [registeredClubs, selectedClubId]);

  // Auto scroll chat to bottom when messages list updates
  useEffect(() => {
    chatBottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [activeClubMessages]);

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!typedMessage.trim() || !selectedClubId) return;

    const newMsg: Message = {
      id: `msg_${Date.now()}`,
      clubId: selectedClubId,
      senderName: profile.name,
      senderAvatar: profile.avatar,
      text: typedMessage.trim(),
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      isMe: true
    };

    onAddMessage(newMsg);
    setTypedMessage('');
  };

  return (
    <div id="clubs-viewport" className="grid gap-6 lg:grid-cols-12 h-[calc(100vh-210px)] min-h-[480px]">
      
      {/* LEFT COLUMN: Clubs Directory Grid */}
      <div id="clubs-sidebar" className="lg:col-span-4 flex flex-col bg-[#15171C] rounded-2xl border border-white/5 overflow-hidden shadow-lg shadow-black/15 h-full">
        {/* Sidebar Banner */}
        <div className="p-4 bg-slate-950/80 text-white flex items-center justify-between border-b border-white/5">
          <div className="flex items-center gap-2">
            <ClubIcon className="h-4.5 w-4.5 text-lime-400" />
            <h3 className="font-display font-extrabold text-sm tracking-wide uppercase">Elite City Clubs</h3>
          </div>
          <span className="text-[10px] bg-lime-400/10 text-lime-400 border border-lime-400/20 rounded-full px-2 py-0.5 font-bold font-sans uppercase tracking-tight">
            Badminton & Cricket ONLY
          </span>
        </div>

        {/* List scroll container */}
        <div className="flex-1 overflow-y-auto p-3 space-y-2">
          {clubs.map((club) => {
            const isSelected = club.id === selectedClubId;
            const isUserClub = registeredClubs.includes(club.id);
            const displayMembers = club.membersCount + (isUserClub ? 1 : 0);

            return (
              <div
                key={club.id}
                onClick={() => setSelectedClubId(club.id)}
                className={`relative flex items-center gap-3 p-3 rounded-xl border transition cursor-pointer group ${
                  isSelected 
                    ? 'bg-white/5 border-lime-400 text-white' 
                    : 'bg-[#1A1D24] border-white/5 text-slate-300 hover:bg-[#20242D]'
                }`}
              >
                {/* Sports logo */}
                <span className="text-2xl select-none shrink-0">
                  {club.sport === 'Badminton' ? '🏸' : '🏏'}
                </span>

                <div className="flex-1 min-w-0 space-y-0.5">
                  <div className="flex items-center justify-between gap-1">
                    <h4 className={`text-xs font-extrabold truncate font-display ${isSelected ? 'text-white' : 'text-slate-200 group-hover:text-lime-400 transition'}`}>
                      {club.name}
                    </h4>
                    {isUserClub && (
                      <span className="rounded-md bg-lime-400 px-1.5 py-0.5 text-[8px] font-extrabold text-[#000] block select-none">
                        MEMBER
                      </span>
                    )}
                  </div>
                  
                  <div className="flex items-center justify-between text-xxs font-medium text-slate-500">
                    <span className="truncate">{club.badge}</span>
                    <span className="flex items-center gap-0.5 shrink-0">
                      <Users className="h-3 w-3 inline" /> {displayMembers}
                    </span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* RIGHT COLUMN: Active Chat interface */}
      <div id="club-chat-viewport" className="lg:col-span-8 flex flex-col bg-[#15171C] rounded-2xl border border-white/5 overflow-hidden shadow-lg shadow-black/15 h-full">
        {activeClubObj ? (
          <>
            {/* Upper active club bar */}
            <div className="p-4 border-b border-white/5 flex items-center justify-between bg-white/5">
              <div className="min-w-0 space-y-0.5">
                <div className="flex items-center gap-2">
                  <span className="text-xl shrink-0">{activeClubObj.sport === 'Badminton' ? '🏸' : '🏏'}</span>
                  <h3 className="font-display font-extrabold text-white text-sm md:text-base leading-none truncate uppercase tracking-tight">
                    {activeClubObj.name}
                  </h3>
                </div>
                <p className="text-slate-500 text-xxs font-medium truncate pl-7">
                  {activeClubObj.description}
                </p>
              </div>

              {/* Join / Leave Club button action */}
              <div className="shrink-0 pl-2">
                {isJoinedObj ? (
                  <button
                    onClick={() => onLeaveClub(selectedClubId)}
                    className="rounded-xl border border-rose-500/30 hover:bg-rose-500/10 px-3.5 py-1.5 text-xxs font-bold text-rose-400 bg-rose-500/5 transition cursor-pointer"
                  >
                    Leave Club
                  </button>
                ) : (
                  <button
                    onClick={() => onJoinClub(selectedClubId)}
                    className="rounded-xl bg-white hover:bg-lime-400 hover:scale-[1.02] px-4 py-1.5 text-xxs font-extrabold text-black transition-all shadow-sm cursor-pointer flex items-center gap-1"
                  >
                    <Plus className="h-3.5 w-3.5 stroke-[3]" />
                    Join Club
                  </button>
                )}
              </div>
            </div>

            {/* Chat message stream container */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-[#0F1115]/40">
              {/* Board Pin Alert */}
              <div className="rounded-xl bg-lime-400/5 border border-lime-400/10 p-3 flex gap-2 text-xxs font-medium text-lime-400">
                <Info className="h-4 w-4 text-lime-400 shrink-0 mt-0.5" />
                <div className="space-y-0.5">
                  <span className="font-extrabold uppercase tracking-widest text-lime-400 block">Notice Board</span>
                  <p className="text-slate-400 leading-relaxed font-sans">
                    Be respectful inside the chat! Set up match days, trade tips, find replacement singles/doubles spots.
                  </p>
                </div>
              </div>

              {activeClubMessages.length === 0 ? (
                <div className="flex flex-col items-center justify-center py-16 text-center space-y-3">
                  <MessageSquare className="h-10 w-10 text-slate-600" />
                  <p className="text-xs font-semibold text-slate-500">Silent Clubroom. Start the discussion!</p>
                </div>
              ) : (
                <div className="space-y-4">
                  {activeClubMessages.map((msg) => (
                    <div 
                      key={msg.id} 
                      className={`flex gap-3 max-w-[85%] ${msg.isMe ? 'ml-auto flex-row-reverse' : ''}`}
                    >
                      {/* Avatar */}
                      <img 
                        referrerPolicy="no-referrer"
                        src={msg.senderAvatar} 
                        alt={msg.senderName} 
                        className="h-8 w-8 rounded-full border border-white/5 object-cover shrink-0" 
                      />

                      {/* Content block */}
                      <div className="space-y-1">
                        <div className={`flex items-baseline gap-2 ${msg.isMe ? 'justify-end' : ''}`}>
                          <span className="text-[10px] font-extrabold text-slate-300">{msg.senderName}</span>
                          <span className="text-xxxs font-semibold text-slate-500">{msg.timestamp}</span>
                        </div>
                        <div className={`rounded-2xl p-3 text-xs md:text-sm font-medium leading-relaxed font-sans ${
                          msg.isMe 
                            ? 'bg-lime-400 text-black font-semibold rounded-tr-none' 
                            : 'bg-[#1A1D24] border border-white/5 text-slate-200 rounded-tl-none shadow-sm'
                        }`}>
                          {msg.text}
                        </div>
                      </div>
                    </div>
                  ))}
                  <div ref={chatBottomRef} />
                </div>
              )}
            </div>

            {/* Downward composer form */}
            <div className="p-4 border-t border-white/5 bg-[#15171C]">
              {isJoinedObj ? (
                <form onSubmit={handleSendMessage} className="flex gap-2">
                  <input
                    type="text"
                    placeholder={`Write a message to ${activeClubObj.name}...`}
                    value={typedMessage}
                    onChange={(e) => setTypedMessage(e.target.value)}
                    required
                    className="flex-1 rounded-xl border border-white/5 bg-[#0F1115] px-4 py-2.5 text-xs font-semibold text-slate-200 placeholder-slate-500 focus:border-white/10 focus:outline-none focus:ring-0"
                  />
                  <button
                    type="submit"
                    className="rounded-xl bg-white hover:bg-lime-400 hover:text-black text-black font-bold p-2.5 px-4 transition active:scale-95 cursor-pointer shrink-0"
                  >
                    <Send className="h-4.5 w-4.5" />
                  </button>
                </form>
              ) : (
                <div className="rounded-xl bg-[#1A1D24] p-2.5 text-center text-slate-500 text-xxs font-bold border border-white/5 select-none">
                  🔒 You must join this sports club to participate in active chats.
                </div>
              )}
            </div>
          </>
        ) : (
          <div className="flex-1 flex flex-col items-center justify-center py-20 text-center space-y-4">
            <span className="text-5xl">💬🙍</span>
            <div className="space-y-1">
              <h3 className="font-display text-lg font-bold text-white">No Active Clubs Selected</h3>
              <p className="text-xs font-semibold text-slate-500">Join elite local groups to converse or arrange games.</p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
