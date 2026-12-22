import type { StorybookConfig } from '@storybook/react-vite';

const config: StorybookConfig = {
  stories: ['../src/**/*.mdx', '../src/**/*.stories.@(js|jsx|mjs|ts|tsx)'],
  staticDirs: ['../public'],

  framework: {
    name: '@storybook/react-vite',
    options: {},
  },

  addons: [
    '@storybook/addon-a11y',
    {
      name: '@storybook/addon-docs',
      options: { transcludeMarkdown: true },
    },
  ],

  typescript: {
    reactDocgen: 'react-docgen',
    reactDocgenTypescriptOptions: {
      tsconfigPath: './tsconfig.json',
      shouldExtractLiteralValuesFromEnum: true,
      shouldRemoveUndefinedFromOptional: true,
      propFilter: (prop) => (prop.parent ? !/node_modules/.test(prop.parent.fileName) : true),
    },
  },

  core: {
    disableTelemetry: true,
  },
  storySorts: [
    {
      order: [
        'Documentation',
        ['README', 'CHANGELOG', 'Theme', ['Schema', 'Playground', 'CSS Variables', 'Color Palette', '*'], '*'],
        '*',
      ],
    },
  ],
};

export default config;
