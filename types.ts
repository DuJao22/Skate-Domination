
export enum UserRole {
  OWNER = 'OWNER', // Leader of the Crew
  PLAYER = 'PLAYER' // Member of the Crew
}

export interface PlayerStats {
  matchesPlayed: number; // Sessions participated
  goals: number; // Tricks landed / Game of SKATE points
  mvps: number; // Best trick awards
  rating: number; // Overall Style
}

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  teamId?: string;
  avatarUrl?: string;
  bio?: string;
  location?: string;
  stats?: PlayerStats;
  badges?: string[];
  subscriptionActive?: boolean; // For Owners
  following: string[]; // Array of Team IDs the user follows
  
  // Social
  likes: number;

  // Onboarding Control
  onboardingCompleted: boolean;

  // SKATE SPECIFIC
  position?: 'Regular' | 'Goofy' | 'Mongo' | 'Switch'; // Formerly Position
  isStarter?: boolean; // Core member
  shirtNumber?: number; // Irrelevant for skate but kept for schema compatibility (maybe Deck Size?)
  
  // Custom Lineup Coordinates (0-100%)
  lineupX?: number; 
  lineupY?: number;
}

export type TeamCategory = 'Street' | 'Park' | 'Bowl' | 'Vert' | 'Downhill' | 'Freestyle' | 'Mix';

export interface Team {
  id: string;
  name: string; // Crew Name
  logoUrl: string;
  bio?: string; 
  wins: number; // Battles won
  losses: number;
  draws: number;
  territoryColor: string;
  players: User[];
  ownerId: string;
  category: TeamCategory;
  homeTurf?: string; // Nome do Pico Local
  
  // Structured Location Data for Rankings
  city?: string;
  state?: string;
  neighborhood?: string;
}

export interface Territory {
  id: string;
  name: string;
  ownerTeamId: string | null;
  lat: number;
  lng: number;
  points: number; // Value of the spot
}

export interface Court {
  id: string;
  name: string; // Spot name
  address: string;
  cep: string;
  number: string;
  phone: string;
  lat: number;
  lng: number;
  registeredByTeamId: string;
  isPaid: boolean; // Skatepark (Paid) vs Street Spot (Free)
  
  // Ratings
  rating: number;
  ratingCount: number;
}

export type MatchStatus = 'SCHEDULED' | 'FINISHED' | 'PENDING' | 'CANCELLED';

export interface MatchGoal {
    playerId: string;
    playerName: string;
    minute?: number; // Frame in video?
    teamId: string;
}

export interface Match {
  id: string;
  date: Date;
  locationName: string;
  courtId?: string; // Optional link to a registered spot
  homeTeamId: string;
  awayTeamName: string; // Opposing Crew
  awayTeamId?: string;
  
  // Scores (SKATE letters or points)
  homeScore?: number;
  awayScore?: number;
  
  status: MatchStatus;
  isVerified: boolean;

  // New: List of "tricks" or points
  goals?: MatchGoal[];
}

export interface PickupGame {
  id: string;
  hostId: string;
  hostName: string;
  title: string; // Ex: "Sessão na Praça"
  description: string;
  date: Date;
  locationName: string;
  lat: number;
  lng: number;
  maxPlayers: number;
  price?: number; // Optional cost
  confirmedPlayers: string[]; // Array of User IDs
}

export interface Comment {
  id: string;
  authorName: string;
  authorAvatar?: string;
  content: string;
  timestamp: Date;
}

export interface Post {
  id: string;
  authorId: string;
  authorName: string;
  authorRole: UserRole;
  content: string;
  imageUrl?: string;
  likes: number;
  timestamp: Date;
  teamId: string;
  comments: Comment[];
  matchContext?: {
    opponentName: string;
    result?: string;
    location?: string;
  };
}

export type ImageResolution = '1K' | '2K' | '4K';

// --- NEW NOTIFICATION TYPES ---
export type NotificationType = 'TRIAL_REQUEST' | 'TEAM_INVITE' | 'NEW_FOLLOWER' | 'SYSTEM' | 'MATCH_INVITE' | 'MATCH_UPDATE' | 'PICKUP_JOIN' | 'PROFILE_LIKE';

export interface Notification {
  id: string;
  userId: string; // Recipient
  type: NotificationType;
  title: string;
  message: string;
  relatedId?: string; // ID of the user/team involved
  relatedImage?: string; // Avatar or Logo
  read: boolean;
  timestamp: Date;
  actionData?: {
      teamId?: string;
      playerId?: string;
      matchId?: string;
      proposedDate?: string;
      gameId?: string;
  };
}