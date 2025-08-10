import type { Meta, StoryObj } from '@storybook/react';
import { CourtCard } from '@/components/ui/molecules/court-card';

const meta = {
  title: 'Tennis/Molecules/CourtCard',
  component: CourtCard,
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component: 'A card component displaying tennis court information and booking options.',
      },
    },
  },
  tags: ['autodocs'],
} satisfies Meta<typeof CourtCard>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Available: Story = {
  args: {
    court: {
      id: '1',
      name: 'Center Court',
      type: 'outdoor',
      surface: 'hard',
      status: 'available',
      features: ['Floodlights', 'Ball Machine', 'Scoreboard'],
      pricePerHour: 45,
    },
    onBook: (courtId) => console.log('Book court:', courtId),
    onViewDetails: (courtId) => console.log('View details:', courtId),
  },
};

export const Occupied: Story = {
  args: {
    court: {
      id: '2',
      name: 'Court 2',
      type: 'indoor',
      surface: 'clay',
      status: 'occupied',
      features: ['Air Conditioning', 'Professional Net'],
      pricePerHour: 55,
    },
    nextAvailable: new Date(Date.now() + 2 * 3600000), // 2 hours from now
    onBook: (courtId) => console.log('Book court:', courtId),
    onViewDetails: (courtId) => console.log('View details:', courtId),
  },
};

export const Maintenance: Story = {
  args: {
    court: {
      id: '3',
      name: 'Practice Court',
      type: 'outdoor',
      surface: 'synthetic',
      status: 'maintenance',
      features: ['Ball Machine', 'Practice Wall'],
      pricePerHour: 35,
    },
    nextAvailable: new Date(Date.now() + 24 * 3600000), // tomorrow
    onBook: (courtId) => console.log('Book court:', courtId),
    onViewDetails: (courtId) => console.log('View details:', courtId),
  },
};
