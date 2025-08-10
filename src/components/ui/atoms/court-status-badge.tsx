import React from 'react';
import { Badge } from './badge';
import { cn } from '@/lib/utils';

export interface CourtStatusBadgeProps {
  status: 'available' | 'occupied' | 'maintenance';
  className?: string;
}

export const CourtStatusBadge: React.FC<CourtStatusBadgeProps> = ({ 
  status, 
  className 
}) => {
  const variants = {
    available: { variant: 'default' as const, color: 'bg-green-100 text-green-800' },
    occupied: { variant: 'destructive' as const, color: 'bg-red-100 text-red-800' },
    maintenance: { variant: 'secondary' as const, color: 'bg-yellow-100 text-yellow-800' }
  };

  const { variant, color } = variants[status];

  return (
    <Badge 
      variant={variant} 
      className={cn(color, className)}
    >
      {status.charAt(0).toUpperCase() + status.slice(1)}
    </Badge>
  );
};
