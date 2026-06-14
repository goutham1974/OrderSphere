const puppeteer = require('puppeteer');

async function run() {
  const browser = await puppeteer.launch({ headless: true });
  const page = await browser.newPage();
  
  // Go to menu page
  await page.goto('http://localhost:5173/menu');
  await page.waitForSelector('input[placeholder="Enter username"]', { timeout: 5000 });
  
  // Login
  await page.type('input[placeholder="Enter username"]', 'customer1');
  await page.type('input[placeholder="Enter password"]', 'cust123');
  await page.click('button[type="submit"]');
  
  // Wait for sidebar
  await page.waitForSelector('nav', { timeout: 5000 });
  
  // Get Sidebar HTML
  const sidebarHtml = await page.evaluate(() => {
    // Find the sidebar container (width: 250px)
    const divs = Array.from(document.querySelectorAll('div'));
    const sidebar = divs.find(d => d.style.width === '250px');
    return sidebar ? sidebar.outerHTML : 'Sidebar not found';
  });
  
  console.log("Sidebar HTML:");
  console.log(sidebarHtml);
  
  await browser.close();
}

run().catch(console.error);
