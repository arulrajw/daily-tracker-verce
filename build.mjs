import { build } from 'vite';
import react from '@vitejs/plugin-react';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const tempModules = path.join(__dirname, 'node_modules');

async function runBuild() {
  console.log('Starting Vite build...');
  try {
    const result = await build({
      root: __dirname,
      plugins: [react()],
      resolve: {
        alias: {
          'react': path.join(tempModules, 'react'),
          'react-dom': path.join(tempModules, 'react-dom'),
          'react/jsx-runtime': path.join(tempModules, 'react/jsx-runtime.js'),
          'lucide-react': path.join(tempModules, 'lucide-react'),
          'recharts': path.join(tempModules, 'recharts'),
          'canvas-confetti': path.join(tempModules, 'canvas-confetti'),
          'clsx': path.join(tempModules, 'clsx'),
          'tailwind-merge': path.join(tempModules, 'tailwind-merge'),
        }
      },
      build: {
        outDir: path.join(__dirname, 'dist'),
        emptyOutDir: true,
      }
    });
    console.log('Build completed successfully!');
  } catch (err) {
    console.error('Build failed:', err);
    process.exit(1);
  }
}

runBuild();
