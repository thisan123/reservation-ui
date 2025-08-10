"use client";

import React, { useState } from 'react';
import { TennisNavbar } from '../organisms/tennis-navbar';
import { CourtGrid } from '../organisms/court-grid';
import { TimeSlotPicker } from '../organisms/time-slot-picker';
import { BookingList } from '../organisms/booking-list';
import { WeatherWidget } from '../molecules/weather-widget';
import { Card, CardContent, CardHeader, CardTitle } from '../molecules/card';
import { Button } from '../atoms/button';
import { Calendar } from '../organisms/calendar';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../organisms/tabs';
import { CalendarDays, MapPin, Trophy, Bell } from 'lucide-react';
import { Court, Booking, Weather, Announcement } from '@/types/tennis';

// Mock data for demo
const mockCourts: Court[] = [
  {
    id: '1',
    name: 'Center Court',
    type: 'outdoor',
    surface: 'hard',
    status: 'available',
    features: ['Floodlights', 'Ball Machine', 'Scoreboard'],
    pricePerHour: 45,
  },
  {
    id: '2',
    name: 'Court 2',
    type: 'indoor',
    surface: 'clay',
    status: 'occupied',
    features: ['Air Conditioning', 'Professional Net'],
    pricePerHour: 55,
  },
  {
    id: '3',
    name: 'Practice Court',
    type: 'outdoor',
    surface: 'synthetic',
    status: 'available',
    features: ['Ball Machine', 'Practice Wall'],
    pricePerHour: 35,
  },
   {
    id: '4',
    name: 'Court 4',
    type: 'outdoor',
    surface: 'hard',
    status: 'occupied',
    features: ['Ball Machine', 'Practice Wall'],
    pricePerHour: 500,
  },
];

const mockBookings: Booking[] = [
  {
    id: '1',
    courtId: '1',
    playerId: '1',
    playerName: 'John Doe',
    date: new Date(Date.now() + 86400000), // tomorrow
    startTime: new Date(Date.now() + 86400000 + 10 * 3600000), // 10 AM tomorrow
    endTime: new Date(Date.now() + 86400000 + 11 * 3600000), // 11 AM tomorrow
    duration: 60,
    playerCount: 2,
    status: 'confirmed',
    totalPrice: 45,
    createdAt: new Date(),
  },
];

const mockWeather: Weather = {
  temperature: 24,
  condition: 'sunny',
  humidity: 65,
  windSpeed: 8,
  forecast: [
    { time: new Date(Date.now() + 3600000), temperature: 25, condition: 'sunny' },
    { time: new Date(Date.now() + 7200000), temperature: 26, condition: 'cloudy' },
    { time: new Date(Date.now() + 10800000), temperature: 24, condition: 'cloudy' },
  ],
};

const mockAnnouncements: Announcement[] = [
  {
    id: '1',
    title: 'Weekend Tournament',
    content: 'Join our monthly tennis tournament this Saturday!',
    type: 'tournament',
    priority: 'high',
    publishedAt: new Date(),
  },
];

const courtNames = {
  '1': 'Center Court',
  '2': 'Court 2',
  '3': 'Practice Court',
};

export interface TennisAppProps {
  currentUser?: {
    name: string;
    email: string;
  };
  className?: string;
}

export const TennisApp: React.FC<TennisAppProps> = ({
  currentUser,
  className
}) => {
  const [selectedDate, setSelectedDate] = useState<Date>(new Date());
  const [selectedTime, setSelectedTime] = useState<string>('');
  const [selectedDuration, setSelectedDuration] = useState<number>(60);
  const [activeTab, setActiveTab] = useState('courts');

  const handleNavigation = (path: string) => {
    console.log('Navigate to:', path);
  };

  const handleBookNow = () => {
    setActiveTab('booking');
  };

  const handleLogin = () => {
    console.log('Open login modal');
  };

  const handleLogout = () => {
    console.log('Logout user');
  };

  const handleBookCourt = (courtId: string) => {
    console.log('Book court:', courtId);
    setActiveTab('booking');
  };

  const handleViewCourtDetails = (courtId: string) => {
    console.log('View court details:', courtId);
  };

  const handleCancelBooking = (bookingId: string) => {
    console.log('Cancel booking:', bookingId);
  };

  const handleRescheduleBooking = (bookingId: string) => {
    console.log('Reschedule booking:', bookingId);
  };

  return (
    <div className={`min-h-screen bg-background ${className}`}>
      <TennisNavbar
        currentUser={currentUser}
        onNavigate={handleNavigation}
        onBookNow={handleBookNow}
        onLogin={handleLogin}
        onLogout={handleLogout}
      />

      <main className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-3">
            <Tabs value={activeTab} onValueChange={setActiveTab}>
              <TabsList className="grid w-full grid-cols-3">
                <TabsTrigger value="courts" className="flex items-center gap-2">
                  <MapPin className="w-4 h-4" />
                  <span className="hidden sm:inline">Courts</span>
                </TabsTrigger>
                <TabsTrigger value="booking" className="flex items-center gap-2">
                  <CalendarDays className="w-4 h-4" />
                  <span className="hidden sm:inline">Book</span>
                </TabsTrigger>
                <TabsTrigger value="mybookings" className="flex items-center gap-2">
                  <Trophy className="w-4 h-4" />
                  <span className="hidden sm:inline">My Bookings</span>
                </TabsTrigger>
              </TabsList>

              <TabsContent value="courts" className="mt-6">
                <CourtGrid
                  courts={mockCourts}
                  onBookCourt={handleBookCourt}
                  onViewCourtDetails={handleViewCourtDetails}
                />
              </TabsContent>

              <TabsContent value="booking" className="mt-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <Card>
                    <CardHeader>
                      <CardTitle>Select Date</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <Calendar
                        mode="single"
                        selected={selectedDate}
                        onSelect={(date) => date && setSelectedDate(date)}
                        disabled={(date) => date < new Date()}
                      />
                    </CardContent>
                  </Card>

                  <TimeSlotPicker
                    selectedDate={selectedDate}
                    selectedTime={selectedTime}
                    selectedDuration={selectedDuration}
                    onTimeSelect={setSelectedTime}
                    onDurationChange={setSelectedDuration}
                    unavailableSlots={['10:00', '14:00', '18:00']}
                  />
                </div>

                {selectedTime && (
                  <Card className="mt-6">
                    <CardHeader>
                      <CardTitle>Available Courts</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {mockCourts
                          .filter(court => court.status === 'available')
                          .map(court => (
                            <div key={court.id} className="border rounded-lg p-4">
                              <div className="flex items-center justify-between mb-2">
                                <h4 className="font-medium">{court.name}</h4>
                                <span className="text-sm font-semibold">
                                  ${court.pricePerHour}/hr
                                </span>
                              </div>
                              <Button 
                                onClick={() => handleBookCourt(court.id)}
                                className="w-full"
                              >
                                Book This Court
                              </Button>
                            </div>
                          ))
                        }
                      </div>
                    </CardContent>
                  </Card>
                )}
              </TabsContent>

              <TabsContent value="mybookings" className="mt-6">
                <BookingList
                  bookings={mockBookings}
                  courtNames={courtNames}
                  onCancelBooking={handleCancelBooking}
                  onRescheduleBooking={handleRescheduleBooking}
                />
              </TabsContent>
            </Tabs>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            <WeatherWidget weather={mockWeather} />
            
            {/* Announcements */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Bell className="w-5 h-5" />
                  Announcements
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                {mockAnnouncements.map(announcement => (
                  <div key={announcement.id} className="border-l-4 border-primary pl-3">
                    <h4 className="font-medium text-sm">{announcement.title}</h4>
                    <p className="text-xs text-muted-foreground mt-1">
                      {announcement.content}
                    </p>
                  </div>
                ))}
              </CardContent>
            </Card>

            {/* Quick Stats */}
            <Card>
              <CardHeader>
                <CardTitle>Quick Stats</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex justify-between text-sm">
                  <span>Available Courts:</span>
                  <span className="font-medium text-green-600">
                    {mockCourts.filter(c => c.status === 'available').length}
                  </span>
                </div>
                <div className="flex justify-between text-sm">
                  <span>Your Bookings:</span>
                  <span className="font-medium">{mockBookings.length}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span>Peak Hours:</span>
                  <span className="font-medium text-orange-600">6-10AM, 5-9PM</span>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </main>
    </div>
  );
};
