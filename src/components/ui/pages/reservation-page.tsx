"use client";

import React from 'react';
import { Header } from '../organisms/header';
import { SearchBar } from '../molecules/searchbar';
import { Button } from '../atoms/button';

export interface ReservationPageProps {
  /** Additional CSS classes */
  className?: string;
}

export const ReservationPage: React.FC<ReservationPageProps> = ({ className = '' }) => {
  const [searchValue, setSearchValue] = React.useState('');

  return (
    <div className={`min-h-screen ${className}`.trim()}>
      <Header 
        onLogin={() => console.log('Login clicked')}
        onLogout={() => console.log('Logout clicked')}
        onCreateAccount={() => console.log('Create account clicked')}
      />
      
      <div className="font-[family-name:var(--font-storybook)]">
        {/* Hero Section */}
        <section className="text-center py-20 px-5 bg-gradient-to-br from-indigo-500 to-purple-600 text-white">
          <h1 className="text-5xl font-bold mb-4 leading-tight">
            Reserve Your Perfect Table
          </h1>
          <p className="text-xl mb-10 opacity-90">
            Discover amazing restaurants and book your table in seconds
          </p>
          
          <div className="max-w-md mx-auto mb-8">
            <SearchBar 
              placeholder="Search restaurants..."
              value={searchValue}
              onSearch={setSearchValue}
              onSubmit={() => console.log('Search submitted:', searchValue)}
              className="bg-white rounded-lg p-1"
            />
          </div>
        </section>

        {/* Features Section */}
        <section className="py-20 px-5 max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold text-center mb-10 text-[color:var(--color-storybook-text)]">
            Why Choose Our Platform?
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-10">
            <div className="bg-white p-8 rounded-lg shadow-lg text-center">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-blue-600" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                </svg>
              </div>
              <h3 className="text-xl font-bold mb-4 text-[color:var(--color-storybook-text)]">
                Instant Booking
              </h3>
              <p className="text-gray-600 mb-6 leading-relaxed">
                Book your table instantly with real-time availability. No waiting, no phone calls required.
              </p>
              <Button onClick={() => console.log('Start booking')}>
                Start Booking
              </Button>
            </div>

            <div className="bg-white p-8 rounded-lg shadow-lg text-center">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-green-600" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M3.172 5.172a4 4 0 015.656 0L10 6.343l1.172-1.171a4 4 0 115.656 5.656L10 17.657l-6.828-6.829a4 4 0 010-5.656z" clipRule="evenodd" />
                </svg>
              </div>
              <h3 className="text-xl font-bold mb-4 text-[color:var(--color-storybook-text)]">
                Curated Restaurants
              </h3>
              <p className="text-gray-600 mb-6 leading-relaxed">
                Discover hand-picked restaurants with verified reviews and ratings from real diners.
              </p>
              <Button variant="outline" onClick={() => console.log('Explore restaurants')}>
                Explore Restaurants
              </Button>
            </div>

            <div className="bg-white p-8 rounded-lg shadow-lg text-center">
              <div className="w-16 h-16 bg-yellow-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-yellow-600" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M6.267 3.455a3.066 3.066 0 001.745-.723 3.066 3.066 0 013.976 0 3.066 3.066 0 001.745.723 3.066 3.066 0 012.812 2.812c.051.643.304 1.254.723 1.745a3.066 3.066 0 010 3.976 3.066 3.066 0 00-.723 1.745 3.066 3.066 0 01-2.812 2.812 3.066 3.066 0 00-1.745.723 3.066 3.066 0 01-3.976 0 3.066 3.066 0 00-1.745-.723 3.066 3.066 0 01-2.812-2.812 3.066 3.066 0 00-.723-1.745 3.066 3.066 0 010-3.976 3.066 3.066 0 00.723-1.745 3.066 3.066 0 012.812-2.812zm7.44 5.252a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                </svg>
              </div>
              <h3 className="text-xl font-bold mb-4 text-[color:var(--color-storybook-text)]">
                Best Prices
              </h3>
              <p className="text-gray-600 mb-6 leading-relaxed">
                Enjoy exclusive deals and special offers available only through our platform.
              </p>
              <Button variant="outline" onClick={() => console.log('View deals')}>
                View Deals
              </Button>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};
