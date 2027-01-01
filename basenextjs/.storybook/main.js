// CSS Modules, SCSS and Next.js features are handled by the framework package.
const config = {
  stories: [
    '../stories/**/*.stories.js',
    '../src/components/**/*.stories.js',
  ],
  addons: ['@storybook/addon-links'],
  framework: '@storybook/nextjs-vite',
  staticDirs: ['../public'],
};

export default config;
