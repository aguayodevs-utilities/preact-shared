import { defineConfig } from 'vite';
import preact from '@preact/preset-vite';
import { viteStaticCopy } from 'vite-plugin-static-copy';
import path from 'path';
import { readFileSync } from 'fs';

const pkg = JSON.parse(readFileSync(path.resolve(__dirname, 'package.json'), 'utf8'));

// Nothing from node_modules gets copied into dist: an inlined dependency cannot be patched by the
// consumer (1.3.4 shipped axios and preact/hooks inside index.mjs). CSS imports stay bundled.
const externalPackages = Object.keys({ ...pkg.dependencies, ...pkg.peerDependencies });
const isExternal = (id: string) =>
  !id.endsWith('.css') && externalPackages.some((name) => id === name || id.startsWith(`${name}/`));

export default defineConfig({
  plugins: [
    preact(),
    viteStaticCopy({
      targets: [
        // stripBase keeps the published paths (consumers import dist/static/css/base.css)
        { src: 'src/assets/img/*', dest: 'static/img/img', rename: { stripBase: true } },
        { src: 'src/assets/css/*', dest: 'static/css', rename: { stripBase: true } }
      ]
    })
  ],

  resolve: {
    alias: {
      react: 'preact/compat',
      'react-dom': 'preact/compat',
      'react/jsx-runtime': 'preact/jsx-runtime'
    },
    dedupe: ['preact', 'preact/hooks', 'react', 'react-dom']
  },

  build: {
    outDir: 'dist',
    lib: {
      entry: { // Simplified entry points
        index: path.resolve(__dirname, 'src/index.ts')
      },
      formats: ['es']
    },
    rollupOptions: {
      external: isExternal,
      output: {
        entryFileNames: '[name].mjs'
      }
    }
  }
});
