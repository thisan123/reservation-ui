import React from 'react';

export interface StoryButtonProps {
  /** Is this the principal call to action on the page? */
  primary?: boolean;
  /** What background color to use */
  backgroundColor?: string;
  /** How large should the button be? */
  size?: 'small' | 'medium' | 'large';
  /** Button contents */
  label: string;
  /** Optional click handler */
  onClick?: () => void;
  /** Additional CSS classes */
  className?: string;
}

/** Primary UI component for user interaction - Custom Storybook Button */
export const StoryButton = ({
  primary = false,
  size = 'medium',
  backgroundColor,
  label,
  className = '',
  ...props
}: StoryButtonProps) => {
  const baseClasses = "inline-block cursor-pointer border-0 font-bold leading-none transition-colors";
  
  const sizeClasses = {
    small: "px-4 py-2.5 text-xs rounded-3xl",
    medium: "px-5 py-3 text-sm rounded-3xl", 
    large: "px-6 py-3 text-base rounded-3xl"
  };
  
  const variantClasses = primary
    ? "bg-[color:var(--color-storybook-primary)] text-[color:var(--color-storybook-text-inverse)] hover:bg-[color:var(--color-storybook-primary-hover)]"
    : "bg-transparent text-[color:var(--color-storybook-text)] shadow-[inset_0_0_0_1px_rgba(0,0,0,0.15)] hover:bg-gray-50";

  const classes = `${baseClasses} ${sizeClasses[size]} ${variantClasses} ${className}`.trim();

  return (
    <button
      type="button"
      className={classes}
      style={backgroundColor ? { backgroundColor } : undefined}
      {...props}
    >
      {label}
    </button>
  );
};
