const { spawn } = require('child_process');
const path = require('path');

const npmCli = path.join(process.env.USERPROFILE, 'nodejs', 'node_modules', 'npm', 'bin', 'npm-cli.js');
console.log('Running npm install via node from:', npmCli);

const child = spawn(process.execPath, [npmCli, 'install', '--no-audit', '--no-fund', '--loglevel', 'notice'], {
  cwd: __dirname,
  stdio: 'inherit',
  env: process.env,
});

child.on('close', (code) => {
  console.log(`npm install finished with code: ${code}`);
});
