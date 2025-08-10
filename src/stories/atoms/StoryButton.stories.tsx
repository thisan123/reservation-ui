import type { Meta, StoryObj } from '@storybook/react';
import { fn } from 'storybook/test';
import { StoryButton } from '@/components/ui/atoms/story-button';

const meta = {
  title: 'Atoms/StoryButton',
  component: StoryButton,
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component: 'Custom button component designed for Storybook examples.',
      },
    },
  },
  tags: ['autodocs'],
  argTypes: {
    backgroundColor: { control: 'color' },
    primary: { control: 'boolean' },
    size: {
      control: { type: 'select' },
      options: ['small', 'medium', 'large'],
    },
  },
  args: { onClick: fn() },
} satisfies Meta<typeof StoryButton>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Primary: Story = {
  args: {
    primary: true,
    label: 'Button',
  },
};

export const Secondary: Story = {
  args: {
    label: 'Button',
  },
};

export const Large: Story = {
  args: {
    size: 'large',
    label: 'Button',
  },
};

export const Small: Story = {
  args: {
    size: 'small',
    label: 'Button',
  },
};
