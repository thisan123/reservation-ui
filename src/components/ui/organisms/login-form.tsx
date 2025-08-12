"use client";

import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '../molecules/card';
import { Button } from '../atoms/button';
import { Input } from '../atoms/input';
import { Label } from '../atoms/label';
import { Separator } from '../atoms/separator';
import { Checkbox } from '../atoms/checkbox';
import { Mail, Lock, Eye, EyeOff, Chrome } from 'lucide-react';
import { LoginCredentials } from '@/types/auth';

export interface LoginFormProps {
  onLogin: (credentials: LoginCredentials) => void;
  onForgotPassword: (email: string) => void;
  onSocialLogin: (provider: 'google' | 'facebook' | 'apple') => void;
  onSwitchToRegister: () => void;
  isLoading?: boolean;
  error?: string;
  className?: string;
}

export const LoginForm: React.FC<LoginFormProps> = ({
  onLogin,
  onForgotPassword,
  onSocialLogin,
  onSwitchToRegister,
  isLoading = false,
  error,
  className
}) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [rememberMe, setRememberMe] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (isSubmitting || isLoading) return;

    setIsSubmitting(true);
    try {
      await onLogin({ email, password, rememberMe });
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleForgotPassword = () => {
    if (email) {
      onForgotPassword(email);
    } else {
      // Could show a modal asking for email
      const userEmail = prompt('Please enter your email address:');
      if (userEmail) {
        onForgotPassword(userEmail);
      }
    }
  };

  return (
    <div style={{ width: '100%' }}>
      <Card 
        className={`auth-card ${className}`}
        style={{
          width: '100%',
          backgroundColor: 'white',
          borderRadius: '0.75rem',
          boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05)',
          border: '1px solid rgba(0, 0, 0, 0.05)',
        }}
      >
        <CardHeader 
          className="auth-card-header"
          style={{
            padding: '2rem 1.5rem 1.5rem',
            textAlign: 'center',
          }}
        >
          <CardTitle 
            style={{ 
              fontSize: '1.5rem', 
              fontWeight: 'bold', 
              color: '#111827',
              marginBottom: '0.5rem' 
            }}
          >
            Welcome Back
          </CardTitle>
          <p 
            style={{ 
              fontSize: '0.875rem', 
              color: '#6b7280' 
            }}
          >
            Sign in to your tennis booking account
          </p>
        </CardHeader>

        <CardContent 
          className="auth-card-content"
          style={{
            padding: '0 1.5rem 2rem',
          }}
        >
          {error && (
            <div style={{
              padding: '0.75rem',
              fontSize: '0.875rem',
              color: '#dc2626',
              backgroundColor: 'rgba(220, 38, 38, 0.1)',
              border: '1px solid rgba(220, 38, 38, 0.2)',
              borderRadius: '0.375rem',
              marginBottom: '1.5rem'
            }}>
              {error}
            </div>
          )}

          {/* Social Login */}
          <div style={{ marginBottom: '1.5rem' }}>
            <Button
              variant="outline"
              onClick={() => onSocialLogin('google')}
              disabled={isLoading || isSubmitting}
              style={{
                width: '100%',
                height: '3rem',
                fontSize: '0.875rem',
                fontWeight: '500',
                marginBottom: '1.5rem'
              }}
            >
              <Chrome className="w-4 h-4 mr-2" />
              Continue with Google
            </Button>
            
            <div style={{ position: 'relative', margin: '1.5rem 0' }}>
              <div style={{
                position: 'absolute',
                top: '50%',
                left: 0,
                right: 0,
                height: '1px',
                backgroundColor: '#e5e7eb'
              }} />
              <div style={{
                position: 'relative',
                display: 'flex',
                justifyContent: 'center',
                fontSize: '0.75rem',
                textTransform: 'uppercase',
                fontWeight: '500'
              }}>
                <span style={{
                  backgroundColor: 'white',
                  padding: '0 0.5rem',
                  color: '#6b7280'
                }}>
                  Or continue with email
                </span>
              </div>
            </div>
          </div>

          {/* Login Form */}
          <form onSubmit={handleSubmit} style={{ marginTop: '1.5rem' }}>
            <div style={{ marginBottom: '1.5rem' }}>
              <Label 
                htmlFor="email" 
                style={{ 
                  display: 'block',
                  fontSize: '0.875rem', 
                  fontWeight: '500', 
                  color: '#374151',
                  marginBottom: '0.5rem'
                }}
              >
                Email
              </Label>
              <div style={{ position: 'relative' }}>
                <Mail 
                  className="w-4 h-4" 
                  style={{
                    position: 'absolute',
                    left: '0.75rem',
                    top: '50%',
                    transform: 'translateY(-50%)',
                    color: '#6b7280'
                  }}
                />
                <Input
                  id="email"
                  type="email"
                  placeholder="Enter your email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  disabled={isLoading || isSubmitting}
                  style={{
                    width: '100%',
                    height: '3rem',
                    paddingLeft: '2.5rem',
                    border: '1px solid #d1d5db',
                    borderRadius: '0.375rem',
                    fontSize: '0.875rem'
                  }}
                />
              </div>
            </div>

            <div style={{ marginBottom: '1.5rem' }}>
              <Label 
                htmlFor="password" 
                style={{ 
                  display: 'block',
                  fontSize: '0.875rem', 
                  fontWeight: '500', 
                  color: '#374151',
                  marginBottom: '0.5rem'
                }}
              >
                Password
              </Label>
              <div style={{ position: 'relative' }}>
                <Lock 
                  className="w-4 h-4" 
                  style={{
                    position: 'absolute',
                    left: '0.75rem',
                    top: '50%',
                    transform: 'translateY(-50%)',
                    color: '#6b7280'
                  }}
                />
                <Input
                  id="password"
                  type={showPassword ? 'text' : 'password'}
                  placeholder="Enter your password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  disabled={isLoading || isSubmitting}
                  style={{
                    width: '100%',
                    height: '3rem',
                    paddingLeft: '2.5rem',
                    paddingRight: '2.5rem',
                    border: '1px solid #d1d5db',
                    borderRadius: '0.375rem',
                    fontSize: '0.875rem'
                  }}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  disabled={isLoading || isSubmitting}
                  style={{
                    position: 'absolute',
                    right: '0.75rem',
                    top: '50%',
                    transform: 'translateY(-50%)',
                    color: '#6b7280',
                    border: 'none',
                    background: 'transparent',
                    cursor: 'pointer'
                  }}
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            <div style={{ 
              display: 'flex', 
              alignItems: 'center', 
              justifyContent: 'space-between',
              marginBottom: '2rem'
            }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <Checkbox
                  id="remember"
                  checked={rememberMe}
                  onCheckedChange={(checked) => setRememberMe(checked === true)}
                  disabled={isLoading || isSubmitting}
                />
                <Label
                  htmlFor="remember"
                  style={{
                    fontSize: '0.875rem',
                    fontWeight: '500',
                    color: '#374151'
                  }}
                >
                  Remember me
                </Label>
              </div>
              
              <Button
                variant="link"
                type="button"
                onClick={handleForgotPassword}
                disabled={isLoading || isSubmitting}
                style={{
                  padding: 0,
                  fontSize: '0.875rem',
                  height: 'auto',
                  color: '#059669',
                  textDecoration: 'none'
                }}
              >
                Forgot password?
              </Button>
            </div>

            <Button
              type="submit"
              disabled={isLoading || isSubmitting || !email || !password}
              style={{
                width: '100%',
                height: '3rem',
                backgroundColor: '#059669',
                color: 'white',
                fontWeight: '500',
                borderRadius: '0.375rem',
                border: 'none',
                cursor: isLoading || isSubmitting || !email || !password ? 'not-allowed' : 'pointer',
                opacity: isLoading || isSubmitting || !email || !password ? 0.5 : 1
              }}
            >
              {isSubmitting ? 'Signing in...' : 'Sign In'}
            </Button>
          </form>

        <div style={{ 
          textAlign: 'center', 
          fontSize: '0.875rem', 
          color: '#6b7280',
          marginTop: '1.5rem'
        }}>
          Don't have an account?{' '}
          <Button
            variant="link"
            onClick={onSwitchToRegister}
            disabled={isLoading || isSubmitting}
            style={{
              padding: 0,
              fontSize: '0.875rem',
              fontWeight: '500',
              height: 'auto',
              color: '#059669',
              textDecoration: 'none'
            }}
          >
            Sign up
          </Button>
        </div>
      </CardContent>
    </Card>
    </div>
  );
};
