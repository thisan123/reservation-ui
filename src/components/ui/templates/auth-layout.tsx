"use client";

import React from 'react';

export interface AuthLayoutProps {
  children: React.ReactNode;
  title?: string;
  subtitle?: string;
  className?: string;
}

export const AuthLayout: React.FC<AuthLayoutProps> = ({
  children,
  title = "🎾 TennisBook",
  subtitle = "Premium Tennis Court Booking",
  className = ""
}) => {
  return (
    <div 
      className={`auth-container ${className}`}
      style={{
        minHeight: '100vh',
        width: '100%',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '1rem',
        background: 'linear-gradient(135deg, #dbeafe 0%, #ffffff 50%, #dcfce7 100%)',
      }}
    >
      {/* Header section */}
      <div style={{ width: '100%', maxWidth: '28rem', marginBottom: '2rem' }}>
        <div style={{ textAlign: 'center' }}>
          <h1 
            style={{ 
              fontSize: '2rem', 
              fontWeight: 'bold', 
              color: '#111827', 
              marginBottom: '0.5rem' 
            }}
          >
            {title}
          </h1>
          <p 
            style={{ 
              color: '#6b7280', 
              fontSize: '1rem' 
            }}
          >
            {subtitle}
          </p>
        </div>
      </div>

      {/* Main content - form container */}
      <div 
        className="auth-form-wrapper"
        style={{ 
          width: '100%', 
          maxWidth: '28rem' 
        }}
      >
        {children}
      </div>

      {/* Footer section */}
      <div style={{ width: '100%', maxWidth: '28rem', marginTop: '2rem' }}>
        <div style={{ textAlign: 'center', fontSize: '0.875rem', color: '#9ca3af' }}>
          <p>&copy; 2025 TennisBook. All rights reserved.</p>
        </div>
      </div>
    </div>
  );
};
