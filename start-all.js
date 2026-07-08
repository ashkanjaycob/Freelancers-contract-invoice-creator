const { spawn } = require('child_process');
const fs = require('fs');
const path = require('path');

const FRONTEND_DIR = '/Users/Ashi/Desktop/fast-e-contract/frontend-signiture/e-contract-frontend';
const BACKEND_DIR = '/Users/Ashi/Desktop/fast-e-contract';
const ENV_PATH = path.join(BACKEND_DIR, '.env');

console.log('Starting frontend on port 3001...');
const frontend = spawn('npm', ['run', 'dev', '--', '-p', '3001'], { cwd: FRONTEND_DIR });

frontend.stdout.on('data', (data) => console.log(`[Frontend] ${data}`));
frontend.stderr.on('data', (data) => console.error(`[Frontend Error] ${data}`));

console.log('Starting Cloudflare Tunnel on port 3001...');
const tunnel = spawn('./cloudflared', ['tunnel', '--url', 'http://localhost:3001'], { cwd: BACKEND_DIR });

tunnel.stdout.on('data', (data) => console.log(`[Tunnel] ${data}`));

tunnel.stderr.on('data', (data) => {
  const output = data.toString();
  // Cloudflared logs everything to stderr
  
  const match = output.match(/https:\/\/[a-zA-Z0-9-]+\.trycloudflare\.com/);
  if (match && match[0]) {
    const tunnelUrl = match[0];
    console.log(`Found Tunnel URL: ${tunnelUrl}`);
    
    // Update .env
    let envContent = fs.readFileSync(ENV_PATH, 'utf-8');
    if (envContent.includes('FRONTEND_URL=')) {
      envContent = envContent.replace(/FRONTEND_URL=.*/, `FRONTEND_URL=${tunnelUrl}`);
    } else {
      envContent += `\nFRONTEND_URL=${tunnelUrl}\n`;
    }
    fs.writeFileSync(ENV_PATH, envContent);
    console.log('Updated .env with FRONTEND_URL');
    
    // Start backend
    console.log('Starting backend...');
    const backend = spawn('npm', ['start'], { cwd: BACKEND_DIR });
    backend.stdout.on('data', (data) => process.stdout.write(`[Backend] ${data}`));
    backend.stderr.on('data', (data) => process.stderr.write(`[Backend Error] ${data}`));
  }
});
