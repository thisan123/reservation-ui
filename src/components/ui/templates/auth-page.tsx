"use client";

import React, { useState } from 'react';
import { LoginForm } from '../organisms/login-form';
import { RegisterForm } from '../organisms/register-form';
import { AuthLayout } from './auth-layout';
import { useAuth } from '@/contexts/AuthContext';
import { LoginCredentials, RegisterData } from '@/types/auth';

export interface AuthPageProps {
  initialMode?: 'login' | 'register';
  onAuthSuccess?: () => void;
  className?: string;
}

export const AuthPage: React.FC<AuthPageProps> = ({
  initialMode = 'login',
  onAuthSuccess,
  className
}) => {
  const [mode, setMode] = useState<'login' | 'register'>(initialMode);
  const { login, register, socialLogin, forgotPassword, isLoading, error } = useAuth();

  const handleLogin = async (credentials: LoginCredentials) => {
    try {
      await login(credentials);
      onAuthSuccess?.();
    } catch (error) {
      // Error is handled by the auth context
      console.error('Login failed:', error);
    }
  };

  const handleRegister = async (data: RegisterData) => {
    try {
      await register(data);
      onAuthSuccess?.();
    } catch (error) {
      // Error is handled by the auth context
      console.error('Registration failed:', error);
    }
  };

  const handleSocialLogin = async (provider: 'google' | 'facebook' | 'apple') => {
    try {
      await socialLogin(provider);
      onAuthSuccess?.();
    } catch (error) {
      console.error('Social login failed:', error);
    }
  };

  const handleForgotPassword = async (email: string) => {
    try {
      await forgotPassword(email);
      // Show success message
      alert(`Password reset email sent to ${email}`);
    } catch (error) {
      console.error('Password reset failed:', error);
      alert('Failed to send password reset email. Please try again.');
    }
  };

  return (
    <AuthLayout className={className}>
      {mode === 'login' ? (
        <LoginForm
          onLogin={handleLogin}
          onForgotPassword={handleForgotPassword}
          onSocialLogin={handleSocialLogin}
          onSwitchToRegister={() => setMode('register')}
          isLoading={isLoading}
          error={error || undefined}
        />
      ) : (
        <RegisterForm
          onRegister={handleRegister}
          onSocialLogin={handleSocialLogin}
          onSwitchToLogin={() => setMode('login')}
          isLoading={isLoading}
          error={error || undefined}
        />
      )}
    </AuthLayout>
  );
};
