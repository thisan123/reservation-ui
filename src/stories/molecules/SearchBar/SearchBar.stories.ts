import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { fn } from 'storybook/test';
import { SearchBar } from '../../../components/ui/molecules/searchbar';

const meta = {
  title: 'Molecules/SearchBar',
  component: SearchBar,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  args: { 
    onSearch: fn(),
    onSubmit: fn(),
  },
} satisfies Meta<typeof SearchBar>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    placeholder: "Search restaurants...",
  },
};

export const WithValue: Story = {
  args: {
    placeholder: "Search restaurants...",
    value: "Italian food",
  },
};
