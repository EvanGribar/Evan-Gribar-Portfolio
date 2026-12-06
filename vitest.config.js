import { defineConfig } from 'vitest/config'

export default defineConfig({
  // Compile JSX with React's automatic runtime, as Next.js does.
  esbuild: { jsx: 'automatic' },
  test: {
    globals: true,
    environment: 'jsdom',
    setupFiles: './src/test/setup.js',
  },
})
