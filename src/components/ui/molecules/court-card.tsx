import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './card';
import { CourtStatusBadge } from '../atoms/court-status-badge';
import { SurfaceTag } from '../atoms/surface-tag';
import { Button } from '../atoms/button';
import { Clock, MapPin, Users } from 'lucide-react';
import { Court } from '@/types/tennis';

export interface CourtCardProps {
  court: Court;
  nextAvailable?: Date;
  onBook: (courtId: string) => void;
  onViewDetails: (courtId: string) => void;
  className?: string;
}

export const CourtCard: React.FC<CourtCardProps> = ({
  court,
  nextAvailable,
  onBook,
  onViewDetails,
  className
}) => {
  return (
    <Card className={className}>
      <CardHeader className="pb-3">
        <div className="flex items-start justify-between">
          <div>
            <CardTitle className="text-lg">{court.name}</CardTitle>
            <div className="flex items-center gap-2 mt-1">
              <MapPin className="w-4 h-4 text-muted-foreground" />
              <span className="text-sm text-muted-foreground">
                {court.type.charAt(0).toUpperCase() + court.type.slice(1)}
              </span>
            </div>
          </div>
          <CourtStatusBadge status={court.status} />
        </div>
      </CardHeader>
      
      <CardContent className="space-y-3">
        <div className="flex items-center justify-between">
          <SurfaceTag surface={court.surface} />
          <span className="font-semibold text-primary">
            ${court.pricePerHour}/hr
          </span>
        </div>

        {court.features && court.features.length > 0 && (
          <div className="flex flex-wrap gap-1">
            {court.features.slice(0, 3).map((feature, index) => (
              <span 
                key={index} 
                className="text-xs bg-muted px-2 py-1 rounded"
              >
                {feature}
              </span>
            ))}
          </div>
        )}

        {nextAvailable && court.status !== 'available' && (
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <Clock className="w-4 h-4" />
            <span>
              Next available: {nextAvailable.toLocaleTimeString([], {
                hour: '2-digit',
                minute: '2-digit'
              })}
            </span>
          </div>
        )}

        <div className="flex gap-2 pt-2">
          <Button 
            onClick={() => onBook(court.id)} 
            disabled={court.status !== 'available'}
            size="sm"
            className="flex-1"
          >
            Book Now
          </Button>
          <Button 
            variant="outline" 
            onClick={() => onViewDetails(court.id)}
            size="sm"
          >
            Details
          </Button>
        </div>
      </CardContent>
    </Card>
  );
};
