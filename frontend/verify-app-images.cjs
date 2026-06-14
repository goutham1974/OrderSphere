const fs = require('fs');
const http = require('http');
const https = require('https');

const appPath = 'src/App.jsx';
const appCode = fs.readFileSync(appPath, 'utf8');

// Extract MENU_ITEMS array using regex
const match = appCode.match(/const MENU_ITEMS = (\[[^]*?\]);/);
if (!match) {
  console.error("Could not find MENU_ITEMS in App.jsx");
  process.exit(1);
}

// Safely parse or evaluate the extracted array
let menuItems;
try {
  // Since it might contain JS references or complex objects, we evaluate it carefully
  // or clean it up. Let's evaluate it in a context or clean it to valid JSON if possible.
  // It should be a clean JS array literal.
  menuItems = eval(match[1]);
} catch (e) {
  console.error("Error evaluating MENU_ITEMS:", e);
  process.exit(1);
}

console.log(`Found ${menuItems.length} menu items in App.jsx. Verifying images...`);

async function checkUrl(url) {
  return new Promise((resolve) => {
    if (!url.startsWith('http')) {
      resolve({ url, ok: false, error: 'Invalid protocol' });
      return;
    }
    const client = url.startsWith('https') ? https : http;
    const req = client.request(url, { method: 'HEAD', timeout: 5000 }, (res) => {
      resolve({ url, ok: res.statusCode >= 200 && res.statusCode < 400, status: res.statusCode });
    });
    req.on('error', (err) => {
      resolve({ url, ok: false, error: err.message });
    });
    req.on('timeout', () => {
      req.destroy();
      resolve({ url, ok: false, error: 'Timeout' });
    });
    req.end();
  });
}

async function run() {
  const results = [];
  for (const item of menuItems) {
    if (!item.image) {
      console.log(`❌ ${item.name} has no image`);
      results.push({ name: item.name, ok: false, error: 'No image URL' });
      continue;
    }
    const res = await checkUrl(item.image);
    console.log(`${res.ok ? '✅' : '❌'} ${item.name}: ${item.image} (${res.status || res.error})`);
    results.push({ name: item.name, item, ...res });
  }

  const broken = results.filter(r => !r.ok);
  console.log("\nSummary of Broken Images in App.jsx:");
  console.log(JSON.stringify(broken, null, 2));
}

run();
