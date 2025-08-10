import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './card';
import { Badge } from '../atoms/badge';
import { Button } from '../atoms/button';
import { Calendar, Clock, MapPin, X } from 'lucide-react';
import { Booking } from '@/types/tennis';

export interface BookingCardProps {
  booking: Booking;
  courtName: string;
  onCancel: (bookingId: string) => void;
  onReschedule: (bookingId: string) => void;
  className?: string;
}

export const BookingCard: React.FC<BookingCardProps> = ({
  booking,
  courtName,
  onCancel,
  onReschedule,
  className
}) => {
  const isUpcoming = booking.date > new Date();
  const canCancel = isUpcoming && booking.status === 'confirmed';

  return (
    <Card className={className}>
      <CardHeader className="pb-3">
        <div className="flex items-start justify-between">
          <div>
            <CardTitle className="text-lg">{courtName}</CardTitle>
            <div className="flex items-center gap-4 mt-1 text-sm text-muted-foreground">
              <div className="flex items-center gap-1">
                <Calendar className="w-4 h-4" />
                <span>{booking.date.toLocaleDateString()}</span>
              </div>
              <div className="flex items-center gap-1">
                <Clock className="w-4 h-4" />
                <span>
                  {booking.startTime.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })} - 
                  {booking.endTime.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                </span>
              </div>
            </div>
          </div>
          <Badge 
            variant={booking.status === 'confirmed' ? 'default' : 
                    booking.status === 'cancelled' ? 'destructive' : 'secondary'}
          >
            {booking.status.charAt(0).toUpperCase() + booking.status.slice(1)}
          </Badge>
        </div>
      </CardHeader>
      
      <CardContent className="space-y-3">
        <div className="flex items-center justify-between">
          <span className="text-sm text-muted-foreground">
            Duration: {booking.duration} minutes
          </span>
          <span className="font-semibold">
            ${booking.totalPrice}
          </span>
        </div>

        {booking.partners && booking.partners.length > 0 && (
          <div className="text-sm">
            <span className="text-muted-foreground">Playing with: </span>
            <span>{booking.partners.join(', ')}</span>
          </div>
        )}

        {canCancel && (
          <div className="flex gap-2 pt-2">
            <Button 
              variant="outline" 
              onClick={() => onReschedule(booking.id)}
              size="sm"
              className="flex-1"
            >
              Reschedule
            </Button>
            <Button 
              variant="destructive" 
              onClick={() => onCancel(booking.id)}
              size="sm"
            >
              <X className="w-4 h-4" />
            </Button>
          </div>
        )}
      </CardContent>
    </Card>
  );
};
