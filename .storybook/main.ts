import type { StorybookConfig } from "@storybook/nextjs-vite";
import path from 'path';

const config: StorybookConfig = {
  "stories": [
    "../src/**/*.mdx",
    "../src/**/*.stories.@(js|jsx|mjs|ts|tsx)"
  ],
  "addons": [
    "@chromatic-com/storybook",
    "@storybook/addon-docs",
    "@storybook/addon-onboarding",
    "@storybook/addon-a11y",
    "@storybook/addon-vitest"
  ],
  "framework": {
    "name": "@storybook/nextjs-vite",
    "options": {}
  },
  "staticDirs": [
    "../public"
  ],
  viteFinal: async (config) => {
    // Ensure PostCSS processes CSS files correctly
    const postcssConfig = path.resolve(__dirname, '../postcss.config.mjs');
    
    config.css = {
      ...config.css,
      postcss: postcssConfig
    };

    // Ensure proper resolution for CSS files
    config.resolve = {
      ...config.resolve,
      alias: {
        ...config.resolve?.alias,
        '@': path.resolve(__dirname, '../src'),
      }
    };

    return config;
  }
};
export default config;