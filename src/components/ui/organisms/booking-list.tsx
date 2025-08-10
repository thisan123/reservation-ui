import React from 'react';
import { BookingCard } from '../molecules/booking-card';
import { Card, CardContent, CardHeader, CardTitle } from '../molecules/card';
import { Calendar, Clock } from 'lucide-react';
import { Booking } from '@/types/tennis';

export interface BookingListProps {
  bookings: Booking[];
  courtNames: Record<string, string>;
  onCancelBooking: (bookingId: string) => void;
  onRescheduleBooking: (bookingId: string) => void;
  title?: string;
  className?: string;
}

export const BookingList: React.FC<BookingListProps> = ({
  bookings,
  courtNames,
  onCancelBooking,
  onRescheduleBooking,
  title = "Your Bookings",
  className
}) => {
  const upcomingBookings = bookings
    .filter(booking => booking.date >= new Date() && booking.status === 'confirmed')
    .sort((a, b) => a.date.getTime() - b.date.getTime());

  const pastBookings = bookings
    .filter(booking => booking.date < new Date() || booking.status !== 'confirmed')
    .sort((a, b) => b.date.getTime() - a.date.getTime());

  if (bookings.length === 0) {
    return (
      <Card className={className}>
        <CardContent className="text-center py-8">
          <Calendar className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
          <h3 className="text-lg font-medium mb-2">No bookings yet</h3>
          <p className="text-muted-foreground">
            Book your first tennis court to get started
          </p>
        </CardContent>
      </Card>
    );
  }

  return (
    <div className={className}>
      {/* Upcoming Bookings */}
      {upcomingBookings.length > 0 && (
        <div className="mb-8">
          <h2 className="text-xl font-semibold mb-4 flex items-center gap-2">
            <Clock className="w-5 h-5" />
            Upcoming Bookings
          </h2>
          <div className="space-y-4">
            {upcomingBookings.map(booking => (
              <BookingCard
                key={booking.id}
                booking={booking}
                courtName={courtNames[booking.courtId] || 'Unknown Court'}
                onCancel={onCancelBooking}
                onReschedule={onRescheduleBooking}
              />
            ))}
          </div>
        </div>
      )}

      {/* Past Bookings */}
      {pastBookings.length > 0 && (
        <div>
          <h2 className="text-xl font-semibold mb-4 flex items-center gap-2">
            <Calendar className="w-5 h-5" />
            Past Bookings
          </h2>
          <div className="space-y-4">
            {pastBookings.slice(0, 5).map(booking => (
              <BookingCard
                key={booking.id}
                booking={booking}
                courtName={courtNames[booking.courtId] || 'Unknown Court'}
                onCancel={onCancelBooking}
                onReschedule={onRescheduleBooking}
              />
            ))}
          </div>
          {pastBookings.length > 5 && (
            <div className="text-center mt-4">
              <span className="text-sm text-muted-foreground">
                Showing 5 of {pastBookings.length} past bookings
              </span>
            </div>
          )}
        </div>
      )}
    </div>
  );
};
