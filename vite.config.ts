import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import path from 'path';
import fs from 'fs';

// Look for node_modules in project or in temp directory
const tempModules = path.join(process.env.TEMP || '', 'tracker_fast_build', 'node_modules');
const localModules = path.resolve(__dirname, 'node_modules');
const targetModules = fs.existsSync(localModules) ? localModules : tempModules;

export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      'react': path.join(targetModules, 'react'),
      'react-dom': path.join(targetModules, 'react-dom'),
      'lucide-react': path.join(targetModules, 'lucide-react'),
      'recharts': path.join(targetModules, 'recharts'),
      'canvas-confetti': path.join(targetModules, 'canvas-confetti'),
      'clsx': path.join(targetModules, 'clsx'),
      'tailwind-merge': path.join(targetModules, 'tailwind-merge'),
    }
  },
  server: {
    port: 3000,
    open: false,
    fs: {
      allow: [
        __dirname,
        tempModules
      ]
    }
  }
});
