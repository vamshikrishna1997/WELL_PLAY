/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Venue, Match, Club, Message, UserProfile } from './types';

export const SEED_VENUES: Venue[] = [
  {
    id: 'b1',
    name: 'The Smash Deck - Olympic Arena',
    sport: 'Badminton',
    image: 'https://images.unsplash.com/photo-1626224583764-f87db24ac4ea?auto=format&fit=crop&w=800&q=80',
    rating: 4.8,
    reviewCount: 142,
    location: 'Sector 4, HSR Layout, Bengaluru',
    pricePerHour: 450,
    amenities: ['Power Backup', 'Water Cooler', 'Washroom', 'Parking', 'Equipment Rental', 'Air Conditioning'],
    courtsCount: 6,
    features: ['Olympic Professional Wooden Floor', 'Yonex Premium Mats', 'High Clearance Ceiling']
  },
  {
    id: 'b2',
    name: 'Apex Shuttle & Sports Club',
    sport: 'Badminton',
    image: 'https://images.unsplash.com/photo-1521537634581-17ca4859a810?auto=format&fit=crop&w=800&q=80',
    rating: 4.5,
    reviewCount: 96,
    location: 'Outer Ring Rd, Whitefield, Bengaluru',
    pricePerHour: 350,
    amenities: ['Changing Rooms', 'Water Cooler', 'Washroom', 'Parking', 'Racket Stringing'],
    courtsCount: 4,
    features: ['Elite Synthetic Mats', 'LED Floodlighting', 'Coaching Academy']
  },
  {
    id: 'b3',
    name: 'Velocity Badminton Hub',
    sport: 'Badminton',
    image: 'https://images.unsplash.com/photo-1613918431201-671de8437f88?auto=format&fit=crop&w=800&q=80',
    rating: 4.6,
    reviewCount: 74,
    location: '100 Feet Rd, Indiranagar, Bengaluru',
    pricePerHour: 400,
    amenities: ['Power Backup', 'Showers', 'Lockers', 'Water Cooler', 'Parking', 'Juice Bar'],
    courtsCount: 5,
    features: ['Hybrid Sports Parquet Floor', 'Anti-Glare Light Fixtures']
  },
  {
    id: 'c1',
    name: 'The Turf Legends CricArena',
    sport: 'Cricket',
    image: 'https://images.unsplash.com/photo-1531415080290-bc98538bd802?auto=format&fit=crop&w=800&q=80',
    rating: 4.9,
    reviewCount: 218,
    location: 'Green Glen Layout, Bellandur, Bengaluru',
    pricePerHour: 1200,
    amenities: ['Digital Scoreboard', 'Bowling Machine', 'Washroom', 'Spectator Stand', 'Parking', 'Premium Match Balls'],
    courtsCount: 2,
    features: ['Professional AstroTurf Pitch', 'Floodlights for Night Play', 'High Boundary Nets (40ft)']
  },
  {
    id: 'c2',
    name: 'Gully Knights Box Cricket',
    sport: 'Cricket',
    image: 'https://images.unsplash.com/photo-1608245365848-18f35b248a3c?auto=format&fit=crop&w=800&q=80',
    rating: 4.6,
    reviewCount: 110,
    location: 'Koramangala 5th Block, Bengaluru',
    pricePerHour: 800,
    amenities: ['Music System', 'Water Dispenser', 'Seating Zone', 'Cafe Adjacent', 'Gear Box Rental'],
    courtsCount: 3,
    features: ['Premium Box-Cricket Synthetic Grass', 'Surround Cushioning', 'All-weather Overhead Netting']
  },
  {
    id: 'c3',
    name: 'Apex Cricket Net Academy',
    sport: 'Cricket',
    image: 'https://images.unsplash.com/photo-1540747737956-37872576929a?auto=format&fit=crop&w=800&q=80',
    rating: 4.4,
    reviewCount: 65,
    location: 'Marathahalli Bridge, Bengaluru',
    pricePerHour: 500,
    amenities: ['Bowling Machine', 'Bats & Pads Provided', 'Washroom', 'Parking', 'Water Cooler'],
    courtsCount: 4,
    features: ['Clay Practicing Pitch', 'High Speed Bowling Feeder', 'Action Replay Video Capture']
  }
];

export const SEED_MATCHES: Match[] = [
  {
    id: 'm1',
    hostName: 'Rahul Sharma',
    hostAvatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&q=80',
    hostKarma: 92,
    sport: 'Badminton',
    format: 'Doubles (Friendly)',
    venueName: 'The Smash Deck - Olympic Arena',
    location: 'HSR Layout',
    date: 'May 22, 2026',
    time: '07:00 AM - 08:00 AM',
    spotsTotal: 4,
    spotsTaken: 3,
    skillLevel: 'Intermediate',
    splitPrice: 115,
    description: 'Looking for a reliable fourth player for our regular doubles morning action! We represent standard intermediate level (clear, smash, drop game intact). Shuttle provided, split cost.',
    playersJoined: ['Rahul Sharma', 'Anshul Mehra', 'Karan Dev']
  },
  {
    id: 'm2',
    hostName: 'Vikas Gowda',
    hostAvatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=150&q=80',
    hostKarma: 98,
    sport: 'Cricket',
    format: '11v11 Friendly T20',
    venueName: 'The Turf Legends CricArena',
    location: 'Bellandur',
    date: 'May 23, 2026',
    time: '06:00 PM - 09:00 PM',
    spotsTotal: 22,
    spotsTaken: 19,
    skillLevel: 'Intermediate',
    splitPrice: 165,
    description: 'Weekend Night Lights T20 Match. We have umpire, team jerseys, and match balls. Just need 3 more players to balance the playing XI. Come hit some sixes!',
    playersJoined: ['Vikas Gowda', 'Sanju S.', 'Rohan Roy', 'Deepak N.', 'Aditya Sen', 'Virat Mehta', 'Dhruv Patel', 'Siddharth P.', 'Abhay Rawat', 'Rishi K.', 'Mahesh Patil', 'Kshitij L.', 'Ashok B.', 'Pranav J.', 'Sumit Rao', 'Yash G.', 'Arvind Pal', 'Hardik T.', 'Gaurav K.']
  },
  {
    id: 'm3',
    hostName: 'Priya Narang',
    hostAvatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=150&q=80',
    hostKarma: 85,
    sport: 'Badminton',
    format: 'Singles League Practice',
    venueName: 'Velocity Badminton Hub',
    location: 'Indiranagar',
    date: 'May 22, 2026',
    time: '06:00 PM - 07:00 PM',
    spotsTotal: 2,
    spotsTaken: 1,
    skillLevel: 'Advanced',
    splitPrice: 200,
    description: 'Preparing for local corporate tournament. Need a high intensity Advanced singles player to spar with. Heavy smashes and deep drop shots. Booking cost is shared 50-50.',
    playersJoined: ['Priya Narang']
  },
  {
    id: 'm4',
    hostName: 'Manish Pandey',
    hostAvatar: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=150&q=80',
    hostKarma: 90,
    sport: 'Cricket',
    format: 'Weekly Net Practice',
    venueName: 'Apex Cricket Net Academy',
    location: 'Marathahalli',
    date: 'May 24, 2026',
    time: '09:00 AM - 11:00 AM',
    spotsTotal: 8,
    spotsTaken: 5,
    skillLevel: 'Beginner',
    splitPrice: 125,
    description: 'Practicing batting skills against bowling machine and spinners. We booked 2 net lanes for 2 hours. Bowlers are welcome to bowl, custom batting order, plenty of trials.',
    playersJoined: ['Manish Pandey', 'Prateek Gupta', 'Akshay Kumar', 'Vijay S.', 'Mohit L.']
  }
];

export const SEED_CLUBS: Club[] = [
  {
    id: 'c_bad_1',
    name: 'Bengaluru Shuttle Aces',
    sport: 'Badminton',
    membersCount: 420,
    image: 'https://images.unsplash.com/photo-1517649763962-0c623066013b?auto=format&fit=crop&w=800&q=80',
    description: 'The Ultimate Badminton Club for hobbyists and league players. We arrange massive weekly doubles tournaments, sparring matches, and offer group equipment discounts.',
    badge: 'Pro Club'
  },
  {
    id: 'c_bad_2',
    name: 'Indiranagar Smash Brothers',
    sport: 'Badminton',
    membersCount: 185,
    image: 'https://images.unsplash.com/photo-1613918431201-671de8437f88?auto=format&fit=crop&w=800&q=80',
    description: 'Mainly focused on early morning matches in and around Indiranagar. Fast paced games, friendly competitive nature, and mandatory post-game breakfasts!',
    badge: 'Social community'
  },
  {
    id: 'c_cri_1',
    name: 'Elite Yorkers Cricket Guild',
    sport: 'Cricket',
    membersCount: 840,
    image: 'https://images.unsplash.com/photo-1531415080290-bc98538bd802?auto=format&fit=crop&w=800&q=80',
    description: 'Active league of cricket enthusiasts conducting T20 tourneys and leather ball cricket matches across premium green fields. All cricket kits provided to members.',
    badge: 'League Guild'
  },
  {
    id: 'c_cri_2',
    name: 'Box Cricket Masters',
    sport: 'Cricket',
    membersCount: 310,
    image: 'https://images.unsplash.com/photo-1608245365848-18f35b248a3c?auto=format&fit=crop&w=800&q=80',
    description: 'Love fast Box Cricket? Join us! We play short-form high-octane box cricket every weekday evening across multiple high-quality arenas. Low cost, extremely social.',
    badge: 'Casual Play'
  }
];

export const INITIAL_MESSAGES: Message[] = [
  {
    id: 'msg1',
    clubId: 'c_bad_1',
    senderName: 'Rahul Sharma',
    senderAvatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&q=80',
    text: 'What time are we playing on Friday? Let us book courts early at Smash Deck, they fill up fast!',
    timestamp: '10:15 AM',
    isMe: false
  },
  {
    id: 'msg2',
    clubId: 'c_bad_1',
    senderName: 'Anshul Mehra',
    senderAvatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=150&q=80',
    text: 'I can join by 7:00 AM! I already posted a playpal request. Rahul, can you secure Court 3, it has the best lighting.',
    timestamp: '10:18 AM',
    isMe: false
  },
  {
    id: 'msg3',
    clubId: 'c_bad_1',
    senderName: 'System Coach',
    senderAvatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&q=80',
    text: 'Reminder: The Weekly Doubles Tournament is scheduled for Sunday. Make sure your teams of 2 are registered inside the chat or match dashboard by Saturday night.',
    timestamp: '11:00 AM',
    isMe: false
  },
  {
    id: 'msg4',
    clubId: 'c_cri_1',
    senderName: 'Vikas Gowda',
    senderAvatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=150&q=80',
    text: 'Do we have a cricket ball crate ready for Saturday? The last batch are pretty beaten up.',
    timestamp: '09:30 AM',
    isMe: false
  },
  {
    id: 'msg5',
    clubId: 'c_cri_1',
    senderName: 'Sanjay Dutt',
    senderAvatar: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=150&q=80',
    text: 'Yes! I bought a box of 12 premium red leather cricket balls yesterday. Ready and packed in the kit bag.',
    timestamp: '09:34 AM',
    isMe: false
  }
];

export const DEFAULT_PROFILE: UserProfile = {
  name: 'Vamshi Krishna',
  phone: '+91 98765 43210',
  bio: 'Sports enthusiast playing weekend Badminton singles & box cricket! Always down for quick corporate matches or training sessions. Follows Indian Cricket team passionately.',
  karmaPoints: 120,
  avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=150&q=80',
  badmintonLevel: 'Intermediate',
  cricketLevel: 'Advanced'
};
