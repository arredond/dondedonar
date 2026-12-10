/** @type {import('@storybook/react-vite').StorybookConfig} */
const config = {
  stories: ['../src/**/*.mdx', '../src/**/*.stories.jsx'],
  addons: ['@storybook/addon-docs'],
  framework: '@storybook/react-vite',
  staticDirs: ['../public'],
  core: { disableTelemetry: true },
  // Relative asset URLs, so the same build works wherever it's served from:
  // `npm run storybook:build` writes it into dist/storybook/, deployed next to
  // the app on GitHub Pages (see .github/workflows/deploy.yml).
  viteFinal: viteConfig => ({ ...viteConfig, base: './' }),
}

export default config
