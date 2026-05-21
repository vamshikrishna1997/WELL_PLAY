/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export type Sport = 'Badminton' | 'Cricket';

export type SkillLevel = 'Beginner' | 'Intermediate' | 'Advanced' | 'All Levels';

export interface Venue {
  id: string;
  name: string;
  sport: Sport;
  image: string;
  rating: number;
  reviewCount: number;
  location: string;
  pricePerHour: number;
  amenities: string[];
  courtsCount: number;
  features: string[]; // e.g. "Wooden Court", "Grass Pitch", "Synthetic Turf"
}

export interface Match {
  id: string;
  hostName: string;
  hostAvatar: string;
  hostKarma: number;
  sport: Sport;
  format: string; // e.g. "Singles", "Doubles", "T20 Match", "Net Practice"
  venueName: string;
  location: string;
  date: string;
  time: string;
  spotsTotal: number;
  spotsTaken: number;
  skillLevel: SkillLevel;
  splitPrice: number;
  description: string;
  playersJoined: string[]; // List of passenger player names
  isMyCreated?: boolean;
}

export interface Booking {
  id: string;
  venueId: string;
  venueName: string;
  venueImage: string;
  sport: Sport;
  courtNumber: number;
  date: string;
  timeSlot: string;
  totalPaid: number;
  isSplit: boolean;
}

export interface Club {
  id: string;
  name: string;
  sport: Sport;
  membersCount: number;
  image: string;
  description: string;
  badge: string;
}

export interface Message {
  id: string;
  clubId: string;
  senderName: string;
  senderAvatar: string;
  text: string;
  timestamp: string;
  isMe: boolean;
}

export interface UserProfile {
  name: string;
  phone: string;
  bio: string;
  karmaPoints: number;
  avatar: string;
  badmintonLevel: SkillLevel;
  cricketLevel: SkillLevel;
}
