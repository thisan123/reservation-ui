import React from 'react';
import { Badge } from './badge';
import { cn } from '@/lib/utils';
import { COURT_SURFACE_COLORS } from '@/types/tennis';

export interface SurfaceTagProps {
  surface: 'clay' | 'hard' | 'grass' | 'synthetic';
  className?: string;
}

export const SurfaceTag: React.FC<SurfaceTagProps> = ({ surface, className }) => {
  const color = COURT_SURFACE_COLORS[surface];
  
  return (
    <Badge 
      variant="outline" 
      className={cn('text-xs', className)}
      style={{ borderColor: color, color: color }}
    >
      {surface.charAt(0).toUpperCase() + surface.slice(1)}
    </Badge>
  );
};
