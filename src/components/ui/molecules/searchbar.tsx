import { Button } from '../atoms/button';

export interface SearchBarProps {
  /** Placeholder text for the input */
  placeholder?: string;
  /** Value of the search input */
  value?: string;
  /** Callback when input changes */
  onSearch?: (value: string) => void;
  /** Callback when search button is clicked */
  onSubmit?: () => void;
  /** Additional CSS classes */
  className?: string;
}

export const SearchBar = ({
  placeholder = "Search restaurants...",
  value = "",
  onSearch,
  onSubmit,
  className = '',
  ...props
}: SearchBarProps) => (
  <div className={`flex gap-3 items-center max-w-sm ${className}`.trim()}>
    <input
      type="text"
      className="flex-1 px-4 py-3 border border-gray-300 rounded text-sm font-[family-name:var(--font-storybook)] focus:outline-none focus:border-[color:var(--color-storybook-primary)] focus:ring-2 focus:ring-[color:var(--color-storybook-primary)]/10"
      placeholder={placeholder}
      value={value}
      onChange={(e) => onSearch?.(e.target.value)}
      {...props}
    />
    <Button
      variant="default"
      size="default"
      onClick={onSubmit}
    >
      Search
    </Button>
  </div>
);
