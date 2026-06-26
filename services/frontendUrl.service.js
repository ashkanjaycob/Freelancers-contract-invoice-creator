

let activeUrl = process.env.FRONTEND_URL || 'http://localhost:3001';

async function checkFrontendHealth() {
  const mainUrl = process.env.FRONTEND_URL;
  const fallbackUrl = process.env.FALLBACK_FRONTEND_URL;

  if (!mainUrl || !fallbackUrl) return;

  try {
    const res = await fetch(mainUrl, { timeout: 3000 });
    const text = await res.text();
    if (!res.ok || !text.includes('Fast E-Contract')) {
      console.log(`[HealthCheck] Main URL ${mainUrl} invalid or blocked. Switching to fallback: ${fallbackUrl}`);
      activeUrl = fallbackUrl;
    } else {
      activeUrl = mainUrl;
    }
  } catch (error) {
    console.log(`[HealthCheck] Main URL ${mainUrl} failed (${error.message}). Switching to fallback: ${fallbackUrl}`);
    activeUrl = fallbackUrl;
  }
}

// Initial check
checkFrontendHealth();

// Re-check every 2 minutes
setInterval(checkFrontendHealth, 120000);

module.exports = {
  getFrontendUrl: () => activeUrl
};
