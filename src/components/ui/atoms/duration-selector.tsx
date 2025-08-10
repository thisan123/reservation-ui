import React from 'react';
import { Button } from './button';
import { cn } from '@/lib/utils';
import { DURATION_OPTIONS } from '@/types/tennis';

export interface DurationSelectorProps {
  selectedDuration: number;
  onDurationChange: (duration: number) => void;
  className?: string;
}

export const DurationSelector: React.FC<DurationSelectorProps> = ({
  selectedDuration,
  onDurationChange,
  className
}) => {
  return (
    <div className={cn("flex gap-2", className)}>
      {DURATION_OPTIONS.map((duration) => (
        <Button
          key={duration}
          variant={selectedDuration === duration ? "default" : "outline"}
          size="sm"
          onClick={() => onDurationChange(duration)}
          className="min-w-16"
        >
          {duration}min
        </Button>
      ))}
    </div>
  );
};
