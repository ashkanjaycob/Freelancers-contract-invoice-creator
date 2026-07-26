const { spawn } = require('child_process');
const fs = require('fs');
const path = require('path');

const ROOT_DIR = __dirname;
const FRONTEND_DIR = path.join(ROOT_DIR, 'apps', 'e-contract-web');
const BACKEND_DIR = path.join(ROOT_DIR, 'apps', 'backend');
const ENV_PATH = path.join(BACKEND_DIR, '.env');
const CLOUDFLARED_BIN = path.join(ROOT_DIR, 'cloudflared');

console.log('Starting frontend on port 3001...');
const frontend = spawn('npm', ['run', 'dev'], { cwd: FRONTEND_DIR });

frontend.stdout.on('data', (data) => console.log(`[Frontend] ${data}`));
frontend.stderr.on('data', (data) => console.error(`[Frontend Error] ${data}`));

console.log('Starting Cloudflare Tunnel on port 3001...');
const tunnel = spawn(CLOUDFLARED_BIN, ['tunnel', '--url', 'http://localhost:3001'], { cwd: ROOT_DIR });

tunnel.stdout.on('data', (data) => console.log(`[Tunnel] ${data}`));

let backendStarted = false;

function startBackend() {
  if (backendStarted) return;
  backendStarted = true;
  console.log('Starting backend...');
  const backend = spawn('npm', ['start'], { cwd: BACKEND_DIR });
  backend.stdout.on('data', (data) => process.stdout.write(`[Backend] ${data}`));
  backend.stderr.on('data', (data) => process.stderr.write(`[Backend Error] ${data}`));
}

// Fallback: Start backend after 4 seconds even if cloudflared tunnel hasn't printed yet
const fallbackTimer = setTimeout(() => {
  console.log('Cloudflare Tunnel setup pending... starting backend in parallel.');
  startBackend();
}, 4000);

tunnel.stderr.on('data', (data) => {
  const output = data.toString();
  // Cloudflared logs everything to stderr
  
  const match = output.match(/https:\/\/[a-zA-Z0-9-]+\.trycloudflare\.com/);
  if (match && match[0]) {
    const tunnelUrl = match[0];
    console.log(`Found Tunnel URL: ${tunnelUrl}`);
    
    // Update .env in backend directory
    let envContent = '';
    if (fs.existsSync(ENV_PATH)) {
      envContent = fs.readFileSync(ENV_PATH, 'utf-8');
    }
    if (envContent.includes('FRONTEND_URL=')) {
      envContent = envContent.replace(/FRONTEND_URL=.*/, `FRONTEND_URL=${tunnelUrl}`);
    } else {
      envContent += `\nFRONTEND_URL=${tunnelUrl}\n`;
    }
    fs.writeFileSync(ENV_PATH, envContent);
    console.log('Updated apps/backend/.env with FRONTEND_URL');
    
    startBackend();
  }
});
