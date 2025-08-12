// User and authentication types for the tennis booking application

export interface User {
  id: string;
  email: string;
  firstName: string;
  lastName: string;
  displayName: string;
  avatar?: string;
  phoneNumber?: string;
  dateOfBirth?: Date;
  createdAt: Date;
  lastLoginAt: Date;
  isEmailVerified: boolean;
  isPhoneVerified: boolean;
  preferences: UserPreferences;
  socialAccounts: SocialAccount[];
  subscription?: Subscription;
}

export interface UserPreferences {
  notifications: NotificationSettings;
  booking: BookingPreferences;
  privacy: PrivacySettings;
  theme: 'light' | 'dark' | 'system';
  language: string;
  timezone: string;
}

export interface NotificationSettings {
  email: {
    bookingConfirmation: boolean;
    bookingReminders: boolean;
    weatherAlerts: boolean;
    promotions: boolean;
    newsletter: boolean;
  };
  sms: {
    bookingConfirmation: boolean;
    bookingReminders: boolean;
    weatherAlerts: boolean;
    emergencyAlerts: boolean;
  };
  push: {
    bookingReminders: boolean;
    weatherAlerts: boolean;
    courtAvailability: boolean;
    socialUpdates: boolean;
  };
  reminderTiming: {
    primary: number; // minutes before booking
    secondary?: number; // optional second reminder
  };
}

export interface BookingPreferences {
  defaultDuration: number; // minutes
  defaultPlayerCount: number;
  preferredTimeSlots: string[]; // e.g., ['09:00', '10:00', '18:00']
  preferredCourtTypes: ('indoor' | 'outdoor')[];
  preferredSurfaces: ('hard' | 'clay' | 'grass' | 'synthetic')[];
  autoBookRecurring: boolean;
  maxAdvanceBookingDays: number;
}

export interface PrivacySettings {
  profileVisibility: 'public' | 'friends' | 'private';
  showBookingHistory: boolean;
  allowFriendRequests: boolean;
  allowDirectMessages: boolean;
  sharePlayingStats: boolean;
  dataProcessingConsent: boolean;
  marketingConsent: boolean;
}

export interface SocialAccount {
  provider: 'google' | 'facebook' | 'apple' | 'github';
  providerId: string;
  email: string;
  connectedAt: Date;
  isActive: boolean;
}

export interface Subscription {
  id: string;
  plan: 'free' | 'premium' | 'pro';
  status: 'active' | 'cancelled' | 'expired' | 'past_due';
  startDate: Date;
  endDate: Date;
  features: string[];
  paymentMethod?: PaymentMethod;
}

export interface PaymentMethod {
  id: string;
  type: 'card' | 'paypal' | 'bank_transfer';
  last4?: string;
  brand?: string;
  expiryMonth?: number;
  expiryYear?: number;
  isDefault: boolean;
}

// Authentication related types
export interface LoginCredentials {
  email: string;
  password: string;
  rememberMe?: boolean;
}

export interface RegisterData {
  email: string;
  password: string;
  confirmPassword: string;
  firstName: string;
  lastName: string;
  phoneNumber?: string;
  acceptTerms: boolean;
  acceptMarketing?: boolean;
}

export interface ResetPasswordData {
  email: string;
}

export interface ChangePasswordData {
  currentPassword: string;
  newPassword: string;
  confirmPassword: string;
}

export interface AuthState {
  user: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  error: string | null;
}

export interface Notification {
  id: string;
  userId: string;
  type: 'booking_confirmation' | 'booking_reminder' | 'weather_alert' | 'court_availability' | 'system' | 'promotional';
  title: string;
  message: string;
  data?: Record<string, any>;
  isRead: boolean;
  createdAt: Date;
  scheduledFor?: Date;
  deliveryStatus: {
    email?: 'pending' | 'sent' | 'delivered' | 'failed';
    sms?: 'pending' | 'sent' | 'delivered' | 'failed';
    push?: 'pending' | 'sent' | 'delivered' | 'failed';
  };
}

// API response types
export interface AuthResponse {
  user: User;
  token: string;
  refreshToken: string;
  expiresIn: number;
}

export interface ApiError {
  message: string;
  code: string;
  details?: Record<string, any>;
}
