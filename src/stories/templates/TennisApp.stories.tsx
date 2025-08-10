import type { Meta, StoryObj } from '@storybook/react';
import { TennisApp } from '@/components/ui/templates/tennis-app';

const meta = {
  title: 'Tennis/Templates/TennisApp',
  component: TennisApp,
  parameters: {
    layout: 'fullscreen',
    docs: {
      description: {
        component: 'Complete tennis court booking application with navigation, court browsing, booking management, and user dashboard.',
      },
    },
  },
  tags: ['autodocs'],
} satisfies Meta<typeof TennisApp>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {},
};

export const WithBookingsTab: Story = {
  args: {},
  parameters: {
    docs: {
      description: {
        story: 'Tennis app showing the My Bookings tab with user reservations.',
      },
    },
  },
};

export const WithWeatherInfo: Story = {
  args: {},
  parameters: {
    docs: {
      description: {
        story: 'Tennis app displaying current weather conditions and forecasts.',
      },
    },
  },
};
