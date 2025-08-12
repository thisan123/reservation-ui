"use client";

import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '../molecules/card';
import { Button } from '../atoms/button';
import { Input } from '../atoms/input';
import { Label } from '../atoms/label';
import { Separator } from '../atoms/separator';
import { Checkbox } from '../atoms/checkbox';
import { Mail, Lock, Eye, EyeOff, User, Phone, Chrome } from 'lucide-react';
import { RegisterData } from '@/types/auth';

export interface RegisterFormProps {
  onRegister: (data: RegisterData) => void;
  onSocialLogin: (provider: 'google' | 'facebook' | 'apple') => void;
  onSwitchToLogin: () => void;
  isLoading?: boolean;
  error?: string;
  className?: string;
}

export const RegisterForm: React.FC<RegisterFormProps> = ({
  onRegister,
  onSocialLogin,
  onSwitchToLogin,
  isLoading = false,
  error,
  className
}) => {
  const [formData, setFormData] = useState<RegisterData>({
    email: '',
    password: '',
    confirmPassword: '',
    firstName: '',
    lastName: '',
    phoneNumber: '',
    acceptTerms: false,
    acceptMarketing: false,
  });
  
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [validationErrors, setValidationErrors] = useState<Record<string, string>>({});

  const validateForm = (): boolean => {
    const errors: Record<string, string> = {};

    if (!formData.firstName.trim()) {
      errors.firstName = 'First name is required';
    }

    if (!formData.lastName.trim()) {
      errors.lastName = 'Last name is required';
    }

    if (!formData.email.trim()) {
      errors.email = 'Email is required';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      errors.email = 'Please enter a valid email address';
    }

    if (!formData.password) {
      errors.password = 'Password is required';
    } else if (formData.password.length < 8) {
      errors.password = 'Password must be at least 8 characters';
    } else if (!/(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/.test(formData.password)) {
      errors.password = 'Password must contain uppercase, lowercase, and number';
    }

    if (formData.password !== formData.confirmPassword) {
      errors.confirmPassword = 'Passwords do not match';
    }

    if (formData.phoneNumber && !/^\+?[\d\s\-\(\)]+$/.test(formData.phoneNumber)) {
      errors.phoneNumber = 'Please enter a valid phone number';
    }

    if (!formData.acceptTerms) {
      errors.acceptTerms = 'You must accept the terms and conditions';
    }

    setValidationErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleInputChange = (field: keyof RegisterData, value: string | boolean) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    
    // Clear validation error for this field
    if (validationErrors[field]) {
      setValidationErrors(prev => {
        const newErrors = { ...prev };
        delete newErrors[field];
        return newErrors;
      });
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (isSubmitting || isLoading) return;

    if (!validateForm()) return;

    setIsSubmitting(true);
    try {
      await onRegister(formData);
    } finally {
      setIsSubmitting(false);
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
            Create Account
          </CardTitle>
          <p 
            style={{ 
              fontSize: '0.875rem', 
              color: '#6b7280' 
            }}
          >
            Join us to start booking tennis courts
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
                Or create account with email
              </span>
            </div>
          </div>
        </div>

        {/* Registration Form */}
        <form onSubmit={handleSubmit} style={{ marginTop: '1.5rem' }}>
          {/* Name Fields */}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', marginBottom: '1.5rem' }}>
            <div>
              <Label 
                htmlFor="firstName" 
                style={{ 
                  display: 'block',
                  fontSize: '0.875rem', 
                  fontWeight: '500', 
                  color: '#374151',
                  marginBottom: '0.5rem'
                }}
              >
                First Name
              </Label>
              <div style={{ position: 'relative' }}>
                <User 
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
                  id="firstName"
                  type="text"
                  placeholder="First name"
                  value={formData.firstName}
                  onChange={(e) => handleInputChange('firstName', e.target.value)}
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
              {validationErrors.firstName && (
                <p style={{ fontSize: '0.75rem', color: '#dc2626', marginTop: '0.25rem' }}>
                  {validationErrors.firstName}
                </p>
              )}
            </div>

            <div>
              <Label 
                htmlFor="lastName" 
                style={{ 
                  display: 'block',
                  fontSize: '0.875rem', 
                  fontWeight: '500', 
                  color: '#374151',
                  marginBottom: '0.5rem'
                }}
              >
                Last Name
              </Label>
              <Input
                id="lastName"
                type="text"
                placeholder="Last name"
                value={formData.lastName}
                onChange={(e) => handleInputChange('lastName', e.target.value)}
                required
                disabled={isLoading || isSubmitting}
                style={{
                  width: '100%',
                  height: '3rem',
                  border: '1px solid #d1d5db',
                  borderRadius: '0.375rem',
                  fontSize: '0.875rem'
                }}
              />
              {validationErrors.lastName && (
                <p style={{ fontSize: '0.75rem', color: '#dc2626', marginTop: '0.25rem' }}>
                  {validationErrors.lastName}
                </p>
              )}
            </div>
          </div>

          {/* Email */}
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
                value={formData.email}
                onChange={(e) => handleInputChange('email', e.target.value)}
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
            {validationErrors.email && (
              <p style={{ fontSize: '0.75rem', color: '#dc2626', marginTop: '0.25rem' }}>
                {validationErrors.email}
              </p>
            )}
          </div>

          {/* Phone Number */}
          <div style={{ marginBottom: '1.5rem' }}>
            <Label 
              htmlFor="phoneNumber" 
              style={{ 
                display: 'block',
                fontSize: '0.875rem', 
                fontWeight: '500', 
                color: '#374151',
                marginBottom: '0.5rem'
              }}
            >
              Phone Number (Optional)
            </Label>
            <div style={{ position: 'relative' }}>
              <Phone 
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
                id="phoneNumber"
                type="tel"
                placeholder="+1 (555) 123-4567"
                value={formData.phoneNumber}
                onChange={(e) => handleInputChange('phoneNumber', e.target.value)}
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
            {validationErrors.phoneNumber && (
              <p style={{ fontSize: '0.75rem', color: '#dc2626', marginTop: '0.25rem' }}>
                {validationErrors.phoneNumber}
              </p>
            )}
          </div>

          {/* Password */}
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
                placeholder="Create a password"
                value={formData.password}
                onChange={(e) => handleInputChange('password', e.target.value)}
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
            {validationErrors.password && (
              <p style={{ fontSize: '0.75rem', color: '#dc2626', marginTop: '0.25rem' }}>
                {validationErrors.password}
              </p>
            )}
          </div>

          {/* Confirm Password */}
          <div style={{ marginBottom: '1.5rem' }}>
            <Label 
              htmlFor="confirmPassword" 
              style={{ 
                display: 'block',
                fontSize: '0.875rem', 
                fontWeight: '500', 
                color: '#374151',
                marginBottom: '0.5rem'
              }}
            >
              Confirm Password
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
                id="confirmPassword"
                type={showConfirmPassword ? 'text' : 'password'}
                placeholder="Confirm your password"
                value={formData.confirmPassword}
                onChange={(e) => handleInputChange('confirmPassword', e.target.value)}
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
                onClick={() => setShowConfirmPassword(!showConfirmPassword)}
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
                {showConfirmPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>
            {validationErrors.confirmPassword && (
              <p style={{ fontSize: '0.75rem', color: '#dc2626', marginTop: '0.25rem' }}>
                {validationErrors.confirmPassword}
              </p>
            )}
          </div>

          {/* Terms and Marketing */}
          <div style={{ marginBottom: '1.5rem' }}>
            <div style={{ marginBottom: '1rem' }}>
              <div style={{ display: 'flex', alignItems: 'flex-start', gap: '0.5rem' }}>
                <Checkbox
                  id="acceptTerms"
                  checked={formData.acceptTerms}
                  onCheckedChange={(checked) => handleInputChange('acceptTerms', checked === true)}
                  disabled={isLoading || isSubmitting}
                  style={{ marginTop: '0.125rem', flexShrink: '0' }}
                />
                <Label 
                  htmlFor="acceptTerms" 
                  style={{ 
                    fontSize: '0.875rem', 
                    lineHeight: '1.5',
                    color: '#374151'
                  }}
                >
                  I agree to the{' '}
                  <Button 
                    variant="link" 
                    style={{ 
                      padding: '0', 
                      fontSize: '0.875rem', 
                      height: 'auto',
                      color: '#0066cc',
                      textDecoration: 'underline',
                      textUnderlineOffset: '2px'
                    }}
                  >
                    Terms of Service
                  </Button>{' '}
                  and{' '}
                  <Button 
                    variant="link" 
                    style={{ 
                      padding: '0', 
                      fontSize: '0.875rem', 
                      height: 'auto',
                      color: '#0066cc',
                      textDecoration: 'underline',
                      textUnderlineOffset: '2px'
                    }}
                  >
                    Privacy Policy
                  </Button>
                </Label>
              </div>
              {validationErrors.acceptTerms && (
                <p style={{ fontSize: '0.75rem', color: '#dc2626', marginTop: '0.25rem' }}>
                  {validationErrors.acceptTerms}
                </p>
              )}
            </div>

            <div style={{ display: 'flex', alignItems: 'flex-start', gap: '0.5rem' }}>
              <Checkbox
                id="acceptMarketing"
                checked={formData.acceptMarketing}
                onCheckedChange={(checked) => handleInputChange('acceptMarketing', checked === true)}
                disabled={isLoading || isSubmitting}
                style={{ marginTop: '0.125rem', flexShrink: '0' }}
              />
              <Label 
                htmlFor="acceptMarketing" 
                style={{ 
                  fontSize: '0.875rem', 
                  lineHeight: '1.5',
                  color: '#374151'
                }}
              >
                I'd like to receive promotional emails and updates
              </Label>
            </div>
          </div>

          <Button
            type="submit"
            disabled={isLoading || isSubmitting}
            style={{
              width: '100%',
              height: '3rem',
              fontSize: '0.875rem',
              fontWeight: '500',
              marginBottom: '1.5rem'
            }}
          >
            {isSubmitting ? 'Creating account...' : 'Create Account'}
          </Button>
        </form>

        <div style={{
          textAlign: 'center',
          fontSize: '0.875rem',
          color: '#6b7280'
        }}>
          Already have an account?{' '}
          <Button
            variant="link"
            onClick={onSwitchToLogin}
            disabled={isLoading || isSubmitting}
            style={{
              padding: '0',
              fontSize: '0.875rem',
              fontWeight: '500',
              color: '#0066cc',
              textDecoration: 'underline',
              textUnderlineOffset: '2px'
            }}
          >
            Sign in
          </Button>
        </div>
      </CardContent>
    </Card>
    </div>
  );
};
