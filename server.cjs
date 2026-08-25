const http = require('http');
const fs = require('fs');
const path = require('path');
const { pathToFileURL } = require('url');

const PORT = 3000;
const tempDir = path.join(__dirname, '.temp_build');
const tempModules = path.join(__dirname, 'node_modules');
const distDir = path.join(tempDir, 'dist');

const MIME_TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.mjs': 'application/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.gif': 'image/gif',
  '.svg': 'image/svg+xml',
  '.ico': 'image/x-icon',
  '.woff': 'font/woff',
  '.woff2': 'font/woff2',
  '.ttf': 'font/ttf'
};

let isBuilding = false;
let buildQueued = false;
const clients = new Set();

async function runBuild() {
  if (isBuilding) {
    buildQueued = true;
    return;
  }
  isBuilding = true;
  console.log('⚡ Building Habit Tracker...');
  const startTime = Date.now();

  try {
    const viteUrl = pathToFileURL(path.join(tempModules, 'vite', 'dist', 'node', 'index.js')).href;
    const reactPlugin = require(path.join(tempModules, '@vitejs', 'plugin-react', 'dist', 'index.cjs'));
    const { build } = await import(viteUrl);

    await build({
      configFile: false,
      root: __dirname,
      cacheDir: path.join(tempDir, '.vite_cache'),
      logLevel: 'warn',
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

    console.log(`✅ Build completed in ${((Date.now() - startTime) / 1000).toFixed(2)}s`);
    notifyClients();
  } catch (err) {
    console.error('❌ Build error:', err);
  } finally {
    isBuilding = false;
    if (buildQueued) {
      buildQueued = false;
      runBuild();
    }
  }
}

function notifyClients() {
  for (const client of clients) {
    try {
      client.write('data: reload\n\n');
    } catch (e) {
      clients.delete(client);
    }
  }
}

// Live reload script injected into index.html
const LIVE_RELOAD_SCRIPT = `
<script>
  (function() {
    let source = new EventSource('/__live_reload');
    source.onmessage = function(e) {
      if (e.data === 'reload') {
        console.log('⚡ Reloading page due to code changes...');
        window.location.reload();
      }
    };
    source.onerror = function() {
      setTimeout(() => {
        new EventSource('/__live_reload');
      }, 2000);
    };
  })();
</script>
`;

function serveFile(req, res) {
  let reqPath = req.url.split('?')[0];

  if (reqPath === '/__live_reload') {
    res.writeHead(200, {
      'Content-Type': 'text/event-stream',
      'Cache-Control': 'no-cache',
      'Connection': 'keep-alive',
      'Access-Control-Allow-Origin': '*'
    });
    res.write('\n');
    clients.add(res);
    req.on('close', () => clients.delete(res));
    return;
  }

  if (reqPath === '/' || reqPath === '') {
    reqPath = '/index.html';
  }

  let filePath = path.join(distDir, reqPath);

  // If path doesn't exist or is a directory, fallback to index.html (SPA routing)
  if (!fs.existsSync(filePath) || fs.statSync(filePath).isDirectory()) {
    filePath = path.join(distDir, 'index.html');
  }

  if (!fs.existsSync(filePath)) {
    res.writeHead(503, { 'Content-Type': 'text/html' });
    res.end('<h1>Tracker is building... please refresh in a few seconds</h1>');
    return;
  }

  const ext = path.extname(filePath).toLowerCase();
  const contentType = MIME_TYPES[ext] || 'application/octet-stream';

  try {
    let content = fs.readFileSync(filePath);
    if (ext === '.html') {
      let html = content.toString('utf-8');
      html = html.replace('</body>', `${LIVE_RELOAD_SCRIPT}</body>`);
      content = Buffer.from(html, 'utf-8');
    }

    res.writeHead(200, {
      'Content-Type': contentType,
      'Content-Length': Buffer.byteLength(content),
      'Cache-Control': 'no-store, no-cache, must-revalidate',
      'Access-Control-Allow-Origin': '*'
    });
    res.end(content);
  } catch (err) {
    res.writeHead(500, { 'Content-Type': 'text/plain' });
    res.end('Internal Server Error: ' + err.message);
  }
}

async function start() {
  await runBuild();

  // Watch for changes in src and index.html
  let watchTimer = null;
  const watchHandler = (eventType, filename) => {
    if (!filename) return;
    if (filename.includes('.git') || filename.includes('node_modules') || filename.includes('dist')) return;
    clearTimeout(watchTimer);
    watchTimer = setTimeout(() => {
      console.log(`🔄 Detected change in ${filename}, rebuilding...`);
      runBuild();
    }, 200);
  };

  try {
    fs.watch(path.join(__dirname, 'src'), { recursive: true }, watchHandler);
    fs.watch(path.join(__dirname, 'index.html'), watchHandler);
  } catch (e) {
    console.warn('File watcher warning:', e.message);
  }

  const server = http.createServer(serveFile);

  server.listen(PORT, '0.0.0.0', () => {
    console.log(`\n======================================================`);
    console.log(`🚀 Habit Tracker is RUNNING at:`);
    console.log(`   ➜ Local:   http://localhost:${PORT}/`);
    console.log(`   ➜ Network: http://127.0.0.1:${PORT}/`);
    console.log(`======================================================\n`);
  });
}

start().catch(console.error);
