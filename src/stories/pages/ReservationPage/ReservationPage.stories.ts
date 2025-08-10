import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { ReservationPage } from '../../../components/ui/pages/reservation-page';

const meta = {
  title: 'Pages/ReservationPage',
  component: ReservationPage,
  parameters: {
    layout: 'fullscreen',
  },
} satisfies Meta<typeof ReservationPage>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
