"use client";

import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '../molecules/card';
import { TimeSlotButton } from '../atoms/time-slot-button';
import { DurationSelector } from '../atoms/duration-selector';
import { Button } from '../atoms/button';
import { CalendarDays } from 'lucide-react';
import { TIME_SLOTS } from '@/types/tennis';

export interface TimeSlotPickerProps {
  selectedDate: Date;
  selectedCourt?: string;
  selectedTime?: string;
  selectedDuration: number;
  onTimeSelect: (time: string) => void;
  onDurationChange: (duration: number) => void;
  unavailableSlots?: string[];
  className?: string;
}

export const TimeSlotPicker: React.FC<TimeSlotPickerProps> = ({
  selectedDate,
  selectedCourt,
  selectedTime,
  selectedDuration,
  onTimeSelect,
  onDurationChange,
  unavailableSlots = [],
  className
}) => {
  const isSlotAvailable = (time: string) => {
    return !unavailableSlots.includes(time);
  };

  const getSlotPrice = (time: string) => {
    const hour = parseInt(time.split(':')[0]);
    // Peak hours pricing (6-10 AM, 5-9 PM)
    const isPeakHour = (hour >= 6 && hour < 10) || (hour >= 17 && hour < 21);
    return isPeakHour ? 45 : 35;
  };

  return (
    <Card className={className}>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <CalendarDays className="w-5 h-5" />
          Select Time & Duration
        </CardTitle>
        <div className="text-sm text-muted-foreground">
          {selectedDate.toLocaleDateString('en-US', { 
            weekday: 'long', 
            year: 'numeric', 
            month: 'long', 
            day: 'numeric' 
          })}
        </div>
      </CardHeader>

      <CardContent className="space-y-4">
        <div>
          <h4 className="text-sm font-medium mb-2">Duration</h4>
          <DurationSelector
            selectedDuration={selectedDuration}
            onDurationChange={onDurationChange}
          />
        </div>

        <div>
          <h4 className="text-sm font-medium mb-3">Available Times</h4>
          <div className="grid grid-cols-4 sm:grid-cols-6 gap-2 max-h-60 overflow-y-auto">
            {TIME_SLOTS.map((time) => {
              const isAvailable = isSlotAvailable(time);
              const price = getSlotPrice(time);
              
              return (
                <TimeSlotButton
                  key={time}
                  time={time}
                  isAvailable={isAvailable}
                  isSelected={selectedTime === time}
                  price={price}
                  onClick={() => isAvailable && onTimeSelect(time)}
                />
              );
            })}
          </div>
        </div>

        {selectedTime && (
          <div className="bg-muted p-3 rounded-lg">
            <div className="text-sm">
              <div className="font-medium">Selected Booking:</div>
              <div className="text-muted-foreground">
                {selectedTime} - {selectedDuration} minutes
              </div>
              <div className="font-semibold mt-1">
                Total: ${getSlotPrice(selectedTime)} 
                {selectedDuration !== 60 && (
                  <span className="text-xs text-muted-foreground">
                    {' '}(prorated for {selectedDuration}min)
                  </span>
                )}
              </div>
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
};
