import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { Textarea } from '../../../components/ui/atoms/textarea';

const meta = {
  title: 'Atoms/Textarea',
  component: Textarea,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  argTypes: {
    disabled: {
      control: 'boolean',
    },
    rows: {
      control: 'number',
    },
  },
} satisfies Meta<typeof Textarea>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    placeholder: 'Enter your message...',
  },
};

export const WithRows: Story = {
  args: {
    placeholder: 'Large textarea with 6 rows...',
    rows: 6,
  },
};

export const Disabled: Story = {
  args: {
    placeholder: 'Disabled textarea',
    disabled: true,
  },
};

export const WithValue: Story = {
  args: {
    value: 'This is some existing content in the textarea.',
    placeholder: 'Enter your message...',
  },
};
