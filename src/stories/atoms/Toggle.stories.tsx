import type { Meta, StoryObj } from '@storybook/react';
import { Toggle } from '@/components/ui/atoms/toggle';
import { Bold } from 'lucide-react';

const meta = {
  title: 'Atoms/Toggle',
  component: Toggle,
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component: 'A toggle button component.',
      },
    },
  },
  tags: ['autodocs'],
} satisfies Meta<typeof Toggle>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    children: <Bold className="h-4 w-4" />,
  },
};

export const WithText: Story = {
  args: {
    children: 'Bold',
  },
};
