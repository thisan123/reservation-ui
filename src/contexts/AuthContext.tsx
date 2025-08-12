"use client";

import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { User, AuthState, LoginCredentials, RegisterData, AuthResponse, ApiError } from '@/types/auth';

interface AuthContextType extends AuthState {
  login: (credentials: LoginCredentials) => Promise<void>;
  register: (data: RegisterData) => Promise<void>;
  logout: () => Promise<void>;
  socialLogin: (provider: 'google' | 'facebook' | 'apple') => Promise<void>;
  forgotPassword: (email: string) => Promise<void>;
  refreshToken: () => Promise<void>;
  updateProfile: (updates: Partial<User>) => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

interface AuthProviderProps {
  children: ReactNode;
}

export const AuthProvider: React.FC<AuthProviderProps> = ({ children }) => {
  const [authState, setAuthState] = useState<AuthState>({
    user: null,
    isAuthenticated: false,
    isLoading: true,
    error: null,
  });

  // Initialize auth state from localStorage
  useEffect(() => {
    const initializeAuth = async () => {
      try {
        const token = localStorage.getItem('authToken');
        const userData = localStorage.getItem('userData');

        if (token && userData) {
          const user = JSON.parse(userData);
          
          // Verify token is still valid (in a real app, you'd call your API)
          const isTokenValid = await verifyToken(token);
          
          if (isTokenValid) {
            setAuthState({
              user,
              isAuthenticated: true,
              isLoading: false,
              error: null,
            });
          } else {
            // Token is invalid, clear localStorage
            localStorage.removeItem('authToken');
            localStorage.removeItem('userData');
            setAuthState({
              user: null,
              isAuthenticated: false,
              isLoading: false,
              error: null,
            });
          }
        } else {
          setAuthState({
            user: null,
            isAuthenticated: false,
            isLoading: false,
            error: null,
          });
        }
      } catch (error) {
        setAuthState({
          user: null,
          isAuthenticated: false,
          isLoading: false,
          error: 'Failed to initialize authentication',
        });
      }
    };

    initializeAuth();
  }, []);

  const login = async (credentials: LoginCredentials): Promise<void> => {
    try {
      setAuthState(prev => ({ ...prev, isLoading: true, error: null }));

      // Mock API call - replace with actual API
      const response = await mockLoginApi(credentials);
      
      // Store token and user data
      localStorage.setItem('authToken', response.token);
      localStorage.setItem('userData', JSON.stringify(response.user));

      if (credentials.rememberMe) {
        localStorage.setItem('rememberMe', 'true');
      }

      setAuthState({
        user: response.user,
        isAuthenticated: true,
        isLoading: false,
        error: null,
      });
    } catch (error) {
      setAuthState(prev => ({
        ...prev,
        isLoading: false,
        error: error instanceof Error ? error.message : 'Login failed',
      }));
      throw error;
    }
  };

  const register = async (data: RegisterData): Promise<void> => {
    try {
      setAuthState(prev => ({ ...prev, isLoading: true, error: null }));

      // Mock API call - replace with actual API
      const response = await mockRegisterApi(data);
      
      // Store token and user data
      localStorage.setItem('authToken', response.token);
      localStorage.setItem('userData', JSON.stringify(response.user));

      setAuthState({
        user: response.user,
        isAuthenticated: true,
        isLoading: false,
        error: null,
      });
    } catch (error) {
      setAuthState(prev => ({
        ...prev,
        isLoading: false,
        error: error instanceof Error ? error.message : 'Registration failed',
      }));
      throw error;
    }
  };

  const logout = async (): Promise<void> => {
    try {
      // Call logout API if needed
      // await logoutApi();

      // Clear local storage
      localStorage.removeItem('authToken');
      localStorage.removeItem('userData');
      localStorage.removeItem('rememberMe');

      setAuthState({
        user: null,
        isAuthenticated: false,
        isLoading: false,
        error: null,
      });
    } catch (error) {
      // Even if API call fails, clear local state
      localStorage.removeItem('authToken');
      localStorage.removeItem('userData');
      localStorage.removeItem('rememberMe');

      setAuthState({
        user: null,
        isAuthenticated: false,
        isLoading: false,
        error: null,
      });
    }
  };

  const socialLogin = async (provider: 'google' | 'facebook' | 'apple'): Promise<void> => {
    try {
      setAuthState(prev => ({ ...prev, isLoading: true, error: null }));

      // Mock social login - replace with actual implementation
      const response = await mockSocialLoginApi(provider);
      
      localStorage.setItem('authToken', response.token);
      localStorage.setItem('userData', JSON.stringify(response.user));

      setAuthState({
        user: response.user,
        isAuthenticated: true,
        isLoading: false,
        error: null,
      });
    } catch (error) {
      setAuthState(prev => ({
        ...prev,
        isLoading: false,
        error: error instanceof Error ? error.message : 'Social login failed',
      }));
      throw error;
    }
  };

  const forgotPassword = async (email: string): Promise<void> => {
    try {
      // Mock API call - replace with actual API
      await mockForgotPasswordApi(email);
    } catch (error) {
      throw error;
    }
  };

  const refreshToken = async (): Promise<void> => {
    try {
      const refreshToken = localStorage.getItem('refreshToken');
      if (!refreshToken) throw new Error('No refresh token');

      // Mock refresh token API - replace with actual API
      const response = await mockRefreshTokenApi(refreshToken);
      
      localStorage.setItem('authToken', response.token);
      localStorage.setItem('userData', JSON.stringify(response.user));

      setAuthState({
        user: response.user,
        isAuthenticated: true,
        isLoading: false,
        error: null,
      });
    } catch (error) {
      logout(); // If refresh fails, log out
      throw error;
    }
  };

  const updateProfile = async (updates: Partial<User>): Promise<void> => {
    try {
      if (!authState.user) throw new Error('Not authenticated');

      // Mock API call - replace with actual API
      const updatedUser = await mockUpdateProfileApi(authState.user.id, updates);
      
      localStorage.setItem('userData', JSON.stringify(updatedUser));

      setAuthState(prev => ({
        ...prev,
        user: updatedUser,
      }));
    } catch (error) {
      throw error;
    }
  };

  const value: AuthContextType = {
    ...authState,
    login,
    register,
    logout,
    socialLogin,
    forgotPassword,
    refreshToken,
    updateProfile,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

// Mock API functions - replace with actual API calls
async function verifyToken(token: string): Promise<boolean> {
  // Simulate API delay
  await new Promise(resolve => setTimeout(resolve, 500));
  
  // Mock token validation
  return Boolean(token && token.length > 0);
}

async function mockLoginApi(credentials: LoginCredentials): Promise<AuthResponse> {
  // Simulate API delay
  await new Promise(resolve => setTimeout(resolve, 1000));

  // Mock validation
  if (credentials.email === 'demo@tennis.com' && credentials.password === 'password123') {
    const user: User = {
      id: '1',
      email: credentials.email,
      firstName: 'Demo',
      lastName: 'User',
      displayName: 'Demo User',
      avatar: undefined,
      phoneNumber: '+1 (555) 123-4567',
      createdAt: new Date('2024-01-15'),
      lastLoginAt: new Date(),
      isEmailVerified: true,
      isPhoneVerified: false,
      preferences: {
        notifications: {
          email: {
            bookingConfirmation: true,
            bookingReminders: true,
            weatherAlerts: true,
            promotions: false,
            newsletter: true,
          },
          sms: {
            bookingConfirmation: true,
            bookingReminders: true,
            weatherAlerts: false,
            emergencyAlerts: true,
          },
          push: {
            bookingReminders: true,
            weatherAlerts: true,
            courtAvailability: false,
            socialUpdates: false,
          },
          reminderTiming: {
            primary: 60,
            secondary: 15,
          },
        },
        booking: {
          defaultDuration: 90,
          defaultPlayerCount: 2,
          preferredTimeSlots: ['09:00', '18:00'],
          preferredCourtTypes: ['outdoor'],
          preferredSurfaces: ['hard'],
          autoBookRecurring: false,
          maxAdvanceBookingDays: 30,
        },
        privacy: {
          profileVisibility: 'public',
          showBookingHistory: true,
          allowFriendRequests: true,
          allowDirectMessages: true,
          sharePlayingStats: true,
          dataProcessingConsent: true,
          marketingConsent: false,
        },
        theme: 'system',
        language: 'en',
        timezone: 'America/New_York',
      },
      socialAccounts: [
        {
          provider: 'google',
          providerId: 'google_123456',
          email: credentials.email,
          connectedAt: new Date('2024-01-15'),
          isActive: true,
        },
      ],
      subscription: {
        id: 'sub_123',
        plan: 'premium',
        status: 'active',
        startDate: new Date('2024-01-15'),
        endDate: new Date('2024-12-15'),
        features: ['unlimited_bookings', 'weather_alerts', 'priority_support'],
      },
    };

    return {
      user,
      token: 'mock_jwt_token_123',
      refreshToken: 'mock_refresh_token_123',
      expiresIn: 3600,
    };
  }

  throw new Error('Invalid email or password');
}

async function mockRegisterApi(data: RegisterData): Promise<AuthResponse> {
  // Simulate API delay
  await new Promise(resolve => setTimeout(resolve, 1500));

  // Mock user creation
  const user: User = {
    id: Date.now().toString(),
    email: data.email,
    firstName: data.firstName,
    lastName: data.lastName,
    displayName: `${data.firstName} ${data.lastName}`,
    phoneNumber: data.phoneNumber,
    createdAt: new Date(),
    lastLoginAt: new Date(),
    isEmailVerified: false,
    isPhoneVerified: false,
    preferences: {
      notifications: {
        email: {
          bookingConfirmation: true,
          bookingReminders: true,
          weatherAlerts: true,
          promotions: data.acceptMarketing || false,
          newsletter: data.acceptMarketing || false,
        },
        sms: {
          bookingConfirmation: true,
          bookingReminders: true,
          weatherAlerts: false,
          emergencyAlerts: true,
        },
        push: {
          bookingReminders: true,
          weatherAlerts: true,
          courtAvailability: false,
          socialUpdates: false,
        },
        reminderTiming: {
          primary: 60,
        },
      },
      booking: {
        defaultDuration: 60,
        defaultPlayerCount: 2,
        preferredTimeSlots: [],
        preferredCourtTypes: [],
        preferredSurfaces: [],
        autoBookRecurring: false,
        maxAdvanceBookingDays: 14,
      },
      privacy: {
        profileVisibility: 'public',
        showBookingHistory: true,
        allowFriendRequests: true,
        allowDirectMessages: true,
        sharePlayingStats: true,
        dataProcessingConsent: true,
        marketingConsent: data.acceptMarketing || false,
      },
      theme: 'system',
      language: 'en',
      timezone: 'America/New_York',
    },
    socialAccounts: [],
  };

  return {
    user,
    token: 'mock_jwt_token_new_user',
    refreshToken: 'mock_refresh_token_new_user',
    expiresIn: 3600,
  };
}

async function mockSocialLoginApi(provider: string): Promise<AuthResponse> {
  await new Promise(resolve => setTimeout(resolve, 1000));
  
  const user: User = {
    id: 'social_' + Date.now().toString(),
    email: `${provider}user@example.com`,
    firstName: 'Social',
    lastName: 'User',
    displayName: 'Social User',
    avatar: `https://api.dicebear.com/7.x/avataaars/svg?seed=${provider}`,
    createdAt: new Date(),
    lastLoginAt: new Date(),
    isEmailVerified: true,
    isPhoneVerified: false,
    preferences: {
      notifications: {
        email: {
          bookingConfirmation: true,
          bookingReminders: true,
          weatherAlerts: true,
          promotions: false,
          newsletter: false,
        },
        sms: {
          bookingConfirmation: false,
          bookingReminders: false,
          weatherAlerts: false,
          emergencyAlerts: false,
        },
        push: {
          bookingReminders: true,
          weatherAlerts: true,
          courtAvailability: false,
          socialUpdates: true,
        },
        reminderTiming: {
          primary: 30,
        },
      },
      booking: {
        defaultDuration: 60,
        defaultPlayerCount: 2,
        preferredTimeSlots: [],
        preferredCourtTypes: [],
        preferredSurfaces: [],
        autoBookRecurring: false,
        maxAdvanceBookingDays: 14,
      },
      privacy: {
        profileVisibility: 'public',
        showBookingHistory: true,
        allowFriendRequests: true,
        allowDirectMessages: true,
        sharePlayingStats: true,
        dataProcessingConsent: true,
        marketingConsent: false,
      },
      theme: 'system',
      language: 'en',
      timezone: 'America/New_York',
    },
    socialAccounts: [
      {
        provider: provider as any,
        providerId: `${provider}_123456`,
        email: `${provider}user@example.com`,
        connectedAt: new Date(),
        isActive: true,
      },
    ],
  };

  return {
    user,
    token: `mock_jwt_token_${provider}`,
    refreshToken: `mock_refresh_token_${provider}`,
    expiresIn: 3600,
  };
}

async function mockForgotPasswordApi(email: string): Promise<void> {
  await new Promise(resolve => setTimeout(resolve, 1000));
  
  // Mock successful password reset email sent
  console.log(`Password reset email sent to ${email}`);
}

async function mockRefreshTokenApi(refreshToken: string): Promise<AuthResponse> {
  await new Promise(resolve => setTimeout(resolve, 500));
  
  // Mock refresh token validation and new token generation
  const userData = localStorage.getItem('userData');
  if (!userData) throw new Error('No user data');
  
  const user = JSON.parse(userData);
  
  return {
    user,
    token: 'new_mock_jwt_token',
    refreshToken: 'new_mock_refresh_token',
    expiresIn: 3600,
  };
}

async function mockUpdateProfileApi(userId: string, updates: Partial<User>): Promise<User> {
  await new Promise(resolve => setTimeout(resolve, 800));
  
  const userData = localStorage.getItem('userData');
  if (!userData) throw new Error('No user data');
  
  const currentUser = JSON.parse(userData);
  const updatedUser = { ...currentUser, ...updates };
  
  return updatedUser;
}
