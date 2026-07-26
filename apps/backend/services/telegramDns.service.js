const dns = require('dns');
const net = require('net');

// Telegram API official IP pools
const TELEGRAM_IPS = [
  '149.154.167.99',
  '91.108.56.130',
  '91.108.56.110',
  '149.154.167.220',
  '149.154.166.110'
];

let activeTelegramIp = TELEGRAM_IPS[0];

// Intercept DNS lookups for api.telegram.org to bypass DNS blocking / stale IP routing
const originalLookup = dns.lookup;
dns.lookup = function(hostname, options, callback) {
  if (typeof options === 'function') {
    callback = options;
    options = {};
  }
  if (hostname === 'api.telegram.org') {
    if (options && options.all) {
      return callback(null, [{ address: activeTelegramIp, family: 4 }]);
    }
    return callback(null, activeTelegramIp, 4);
  }
  return originalLookup(hostname, options, callback);
};

async function findWorkingTelegramIp() {
  for (const ip of TELEGRAM_IPS) {
    try {
      const connected = await new Promise((resolve) => {
        const socket = net.createConnection({ host: ip, port: 443, timeout: 1500 }, () => {
          socket.end();
          resolve(true);
        });
        socket.on('error', () => resolve(false));
        socket.on('timeout', () => {
          socket.destroy();
          resolve(false);
        });
      });

      if (connected) {
        activeTelegramIp = ip;
        return ip;
      }
    } catch (err) {
      // Continue to next IP
    }
  }
  return activeTelegramIp;
}

module.exports = {
  initTelegramDns: findWorkingTelegramIp,
  getActiveIp: () => activeTelegramIp
};
