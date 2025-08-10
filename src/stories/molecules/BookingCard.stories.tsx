import type { Meta, StoryObj } from '@storybook/react';
import { BookingCard } from '@/components/ui/molecules/booking-card';

const meta = {
  title: 'Tennis/Molecules/BookingCard',
  component: BookingCard,
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component: 'A card component displaying booking information and management options.',
      },
    },
  },
  tags: ['autodocs'],
} satisfies Meta<typeof BookingCard>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Upcoming: Story = {
  args: {
    booking: {
      id: '1',
      courtId: 'center-court',
      playerId: 'player-1',
      playerName: 'John Doe',
      date: new Date(Date.now() + 24 * 3600000), // tomorrow
      startTime: new Date(Date.now() + 24 * 3600000 + 14 * 3600000), // tomorrow at 2 PM
      endTime: new Date(Date.now() + 24 * 3600000 + 15 * 3600000), // tomorrow at 3 PM
      duration: 60,
      playerCount: 4,
      partners: ['Alice Smith', 'Bob Johnson', 'Carol Davis'],
      totalPrice: 45,
      status: 'confirmed' as const,
      createdAt: new Date(),
    },
    courtName: 'Center Court',
    onCancel: (bookingId: string) => console.log('Cancel booking:', bookingId),
    onReschedule: (bookingId: string) => console.log('Reschedule booking:', bookingId),
  },
};

export const Today: Story = {
  args: {
    booking: {
      id: '2',
      courtId: 'court-2',
      playerId: 'player-2',
      playerName: 'Sarah Smith',
      date: new Date(),
      startTime: new Date(Date.now() + 6 * 3600000), // 6 PM today
      endTime: new Date(Date.now() + 7.5 * 3600000), // 7:30 PM today
      duration: 90,
      playerCount: 2,
      partners: ['Mike Wilson'],
      totalPrice: 67.50,
      status: 'confirmed' as const,
      createdAt: new Date(Date.now() - 24 * 3600000),
    },
    courtName: 'Court 2',
    onCancel: (bookingId: string) => console.log('Cancel booking:', bookingId),
    onReschedule: (bookingId: string) => console.log('Reschedule booking:', bookingId),
  },
};

export const Cancelled: Story = {
  args: {
    booking: {
      id: '3',
      courtId: 'practice-court',
      playerId: 'player-3',
      playerName: 'Mike Johnson',
      date: new Date(Date.now() - 24 * 3600000), // yesterday
      startTime: new Date(Date.now() - 24 * 3600000 + 10 * 3600000), // yesterday at 10 AM
      endTime: new Date(Date.now() - 24 * 3600000 + 11 * 3600000), // yesterday at 11 AM
      duration: 60,
      playerCount: 2,
      partners: ['Jane Doe'],
      totalPrice: 35,
      status: 'cancelled' as const,
      createdAt: new Date(Date.now() - 48 * 3600000),
    },
    courtName: 'Practice Court',
    onCancel: (bookingId: string) => console.log('Cancel booking:', bookingId),
    onReschedule: (bookingId: string) => console.log('Reschedule booking:', bookingId),
  },
};
