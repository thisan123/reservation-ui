import React from 'react';
import { Button } from './button';
import { cn } from '@/lib/utils';

export interface TimeSlotButtonProps {
  time: string;
  isAvailable: boolean;
  isSelected?: boolean;
  price?: number;
  onClick: () => void;
  className?: string;
}

export const TimeSlotButton: React.FC<TimeSlotButtonProps> = ({
  time,
  isAvailable,
  isSelected = false,
  price,
  onClick,
  className
}) => {
  return (
    <Button
      variant={isSelected ? "default" : isAvailable ? "outline" : "secondary"}
      size="sm"
      disabled={!isAvailable}
      onClick={onClick}
      className={cn(
        "flex flex-col h-16 px-3 py-2",
        isAvailable ? "hover:bg-accent" : "opacity-50 cursor-not-allowed",
        isSelected && "ring-2 ring-primary",
        className
      )}
    >
      <span className="font-medium">{time}</span>
      {price && (
        <span className="text-xs text-muted-foreground">
          ${price}
        </span>
      )}
    </Button>
  );
};
