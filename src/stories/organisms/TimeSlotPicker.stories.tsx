import type { Meta, StoryObj } from '@storybook/react';
import { TimeSlotPicker } from '@/components/ui/organisms/time-slot-picker';

const meta = {
  title: 'Tennis/Organisms/TimeSlotPicker',
  component: TimeSlotPicker,
  parameters: {
    layout: 'padded',
    docs: {
      description: {
        component: 'A comprehensive time slot picker for tennis court bookings with duration and player count selection.',
      },
    },
  },
  tags: ['autodocs'],
} satisfies Meta<typeof TimeSlotPicker>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    selectedDate: new Date(),
    selectedTime: '',
    selectedDuration: 60,
    onTimeSelect: (time: string) => console.log('Time selected:', time),
    onDurationChange: (duration: number) => console.log('Duration changed:', duration),
  },
};

export const WithSelectedTime: Story = {
  args: {
    selectedDate: new Date(),
    selectedCourt: 'center-court',
    selectedTime: '10:00',
    selectedDuration: 90,
    onTimeSelect: (time: string) => console.log('Time selected:', time),
    onDurationChange: (duration: number) => console.log('Duration changed:', duration),
  },
};

export const LimitedAvailability: Story = {
  args: {
    selectedDate: new Date(),
    selectedTime: '14:00',
    selectedDuration: 120,
    unavailableSlots: ['09:00', '10:00', '16:00', '17:00', '18:00'],
    onTimeSelect: (time: string) => console.log('Time selected:', time),
    onDurationChange: (duration: number) => console.log('Duration changed:', duration),
  },
};
