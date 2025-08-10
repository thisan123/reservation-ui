#!/bin/bash

# Script to generate story files for all shadcn components
# Run this from the reservation-ui directory

# Create stories directories if they don't exist
mkdir -p src/stories/atoms
mkdir -p src/stories/molecules  
mkdir -p src/stories/organisms

# Generate basic story templates for remaining atoms
cat > src/stories/atoms/Progress.stories.tsx << 'EOF'
import type { Meta, StoryObj } from '@storybook/react';
import { Progress } from '@/components/ui/atoms/progress';

const meta = {
  title: 'Atoms/Progress',
  component: Progress,
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component: 'A progress bar component to show completion status.',
      },
    },
  },
  tags: ['autodocs'],
} satisfies Meta<typeof Progress>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    value: 50,
  },
};

export const Complete: Story = {
  args: {
    value: 100,
  },
};

export const Empty: Story = {
  args: {
    value: 0,
  },
};
EOF

cat > src/stories/atoms/Slider.stories.tsx << 'EOF'
import type { Meta, StoryObj } from '@storybook/react';
import { Slider } from '@/components/ui/atoms/slider';

const meta = {
  title: 'Atoms/Slider',
  component: Slider,
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component: 'A slider component for selecting values from a range.',
      },
    },
  },
  tags: ['autodocs'],
} satisfies Meta<typeof Slider>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    defaultValue: [50],
    max: 100,
    step: 1,
  },
};

export const Range: Story = {
  args: {
    defaultValue: [25, 75],
    max: 100,
    step: 1,
  },
};
EOF

cat > src/stories/atoms/Toggle.stories.tsx << 'EOF'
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
EOF

cat > src/stories/atoms/Separator.stories.tsx << 'EOF'
import type { Meta, StoryObj } from '@storybook/react';
import { Separator } from '@/components/ui/atoms/separator';

const meta = {
  title: 'Atoms/Separator',
  component: Separator,
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component: 'A visual separator component.',
      },
    },
  },
  tags: ['autodocs'],
} satisfies Meta<typeof Separator>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Horizontal: Story = {
  render: () => (
    <div className="space-y-1">
      <div className="text-sm">Item 1</div>
      <Separator />
      <div className="text-sm">Item 2</div>
    </div>
  ),
};

export const Vertical: Story = {
  render: () => (
    <div className="flex h-5 items-center space-x-4 text-sm">
      <div>Item 1</div>
      <Separator orientation="vertical" />
      <div>Item 2</div>
    </div>
  ),
};
EOF

cat > src/stories/atoms/Skeleton.stories.tsx << 'EOF'
import type { Meta, StoryObj } from '@storybook/react';
import { Skeleton } from '@/components/ui/atoms/skeleton';

const meta = {
  title: 'Atoms/Skeleton',
  component: Skeleton,
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component: 'A skeleton component for loading states.',
      },
    },
  },
  tags: ['autodocs'],
} satisfies Meta<typeof Skeleton>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    className: "w-[100px] h-[20px] rounded-full",
  },
};

export const Card: Story = {
  render: () => (
    <div className="flex items-center space-x-4">
      <Skeleton className="h-12 w-12 rounded-full" />
      <div className="space-y-2">
        <Skeleton className="h-4 w-[250px]" />
        <Skeleton className="h-4 w-[200px]" />
      </div>
    </div>
  ),
};
EOF

echo "Generated basic atom stories!"
