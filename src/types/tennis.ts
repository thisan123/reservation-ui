// Tennis Court Booking Types
export interface Court {
  id: string;
  name: string;
  type: 'indoor' | 'outdoor';
  surface: 'clay' | 'hard' | 'grass' | 'synthetic';
  status: 'available' | 'occupied' | 'maintenance';
  features?: string[];
  pricePerHour: number;
  image?: string;
}

export interface TimeSlot {
  id: string;
  courtId: string;
  startTime: Date;
  endTime: Date;
  isAvailable: boolean;
  price: number;
}

export interface Booking {
  id: string;
  courtId: string;
  playerId: string;
  playerName: string;
  date: Date;
  startTime: Date;
  endTime: Date;
  duration: number; // minutes
  playerCount: number;
  partners?: string[];
  status: 'confirmed' | 'cancelled' | 'completed';
  totalPrice: number;
  createdAt: Date;
}

export interface Player {
  id: string;
  name: string;
  email: string;
  phone?: string;
  skillLevel?: 'beginner' | 'intermediate' | 'advanced' | 'professional';
  preferences?: {
    preferredSurface?: Court['surface'];
    preferredTime?: 'morning' | 'afternoon' | 'evening';
    indoorOutdoor?: 'indoor' | 'outdoor' | 'both';
  };
}

export interface Weather {
  temperature: number;
  condition: 'sunny' | 'cloudy' | 'rainy' | 'windy';
  humidity: number;
  windSpeed: number;
  forecast: Array<{
    time: Date;
    temperature: number;
    condition: Weather['condition'];
  }>;
}

export interface Announcement {
  id: string;
  title: string;
  content: string;
  type: 'tournament' | 'maintenance' | 'news' | 'update';
  priority: 'low' | 'medium' | 'high';
  publishedAt: Date;
  expiresAt?: Date;
}

// Constants
export const DURATION_OPTIONS = [30, 60, 90, 120] as const;
export const PLAYER_COUNT_OPTIONS = [1, 2, 3, 4] as const;

export const COURT_SURFACE_COLORS = {
  clay: '#D2691E',
  hard: '#4682B4',
  grass: '#228B22',
  synthetic: '#9370DB',
} as const;

export const TIME_SLOTS = [
  '06:00', '06:30', '07:00', '07:30', '08:00', '08:30', '09:00', '09:30',
  '10:00', '10:30', '11:00', '11:30', '12:00', '12:30', '13:00', '13:30',
  '14:00', '14:30', '15:00', '15:30', '16:00', '16:30', '17:00', '17:30',
  '18:00', '18:30', '19:00', '19:30', '20:00', '20:30', '21:00', '21:30',
  '22:00'
] as const;
