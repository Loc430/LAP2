import { defineConfig } from 'vite';

export default defineConfig({
  esbuild: {
    jsxFactory: 'createElement',
    jsxFragment: 'createFragment',
    jsxInject: `import { createElement, createFragment } from './src/jsx-runtime'`
  },
  server: {
    port: 3000
  }
});
