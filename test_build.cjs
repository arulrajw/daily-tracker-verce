const path = require('path');
const fs = require('fs');
const { pathToFileURL } = require('url');

const tempDir = path.join(__dirname, '.temp_build');
const tempModules = path.join(__dirname, 'node_modules');
const distDir = path.join(tempDir, 'dist');

async function buildApp() {
  console.log('1. Loading Vite from temp modules...');
  const viteUrl = pathToFileURL(path.join(tempModules, 'vite', 'dist', 'node', 'index.js')).href;
  const reactPlugin = require(path.join(tempModules, '@vitejs', 'plugin-react', 'dist', 'index.cjs'));

  const { build } = await import(viteUrl);

  console.log('2. Starting build into temp dist...');
  await build({
    configFile: false,
    root: __dirname,
    cacheDir: path.join(tempDir, '.vite_cache'),
    plugins: [reactPlugin()],
    resolve: {
      alias: {
        'react': path.join(tempModules, 'react'),
        'react-dom': path.join(tempModules, 'react-dom'),
        'react/jsx-runtime': path.join(tempModules, 'react', 'jsx-runtime.js'),
        'lucide-react': path.join(tempModules, 'lucide-react'),
        'recharts': path.join(tempModules, 'recharts'),
        'canvas-confetti': path.join(tempModules, 'canvas-confetti'),
        'clsx': path.join(tempModules, 'clsx'),
        'tailwind-merge': path.join(tempModules, 'tailwind-merge'),
      }
    },
    css: {
      postcss: {
        plugins: [
          require(path.join(tempModules, 'tailwindcss'))({
            content: [
              path.join(__dirname, 'index.html'),
              path.join(__dirname, 'src/**/*.{js,ts,jsx,tsx}'),
            ],
            darkMode: 'class',
            theme: {
              extend: {
                colors: {
                  tracker: {
                    bg: '#07090e',
                    card: '#0e131f',
                    cardHover: '#131929',
                    cardElevated: '#171e31',
                    cardHeader: '#1a2238',
                    border: '#1b2337',
                    borderLight: '#242f49',
                    muted: '#62728d',
                    subtext: '#8a99ad',
                    text: '#e2e8f0',
                    title: '#ffffff',
                    gold: '#eab308',
                    goldGlow: '#facc15',
                  },
                  week1: { DEFAULT: '#f43f5e', light: '#fb7185', dark: '#be123c' },
                  week2: { DEFAULT: '#00e5ff', light: '#38bdf8', dark: '#0284c7' },
                  week3: { DEFAULT: '#a855f7', light: '#c084fc', dark: '#7e22ce' },
                  week4: { DEFAULT: '#10b981', light: '#34d399', dark: '#047857' },
                  week5: { DEFAULT: '#f97316', light: '#fb923c', dark: '#c2410c' }
                },
                boxShadow: {
                  cardGlow: '0 4px 20px -2px rgba(0, 0, 0, 0.5)',
                }
              }
            }
          }),
          require(path.join(tempModules, 'autoprefixer'))(),
        ]
      }
    },
    build: {
      outDir: distDir,
      emptyOutDir: true,
      minify: false,
    }
  });

  console.log('3. Build completed successfully in:', distDir);
}

buildApp().catch(err => {
  console.error('Build error:', err);
  process.exit(1);
});
