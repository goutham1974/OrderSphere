const fs = require('fs');

let code = fs.readFileSync('frontend/src/App.jsx', 'utf-8');

// 1. Fix the logo in Sidebar
const sidebarLogoRegex = /<div className="float" style=\{\{\s*width: 42,[\s\S]*?<img src="\/logo\.png" alt="OrderSphere Logo" style=\{\{ width: "100%", height: "100%", objectFit: "cover" \}\} \/>\s*<\/div>/;

const newSidebarLogo = `<div style={{
            width: 54, 
            height: 54, 
            display: "flex", 
            alignItems: "center", 
            justifyContent: "center"
          }}>
            <img src="/logo.png" alt="OrderSphere Logo" style={{ width: "100%", height: "100%", objectFit: "contain", transform: "scale(1.3)", borderRadius: "12px", boxShadow: "0 4px 12px rgba(0,0,0,0.1)" }} />
          </div>`;

code = code.replace(sidebarLogoRegex, newSidebarLogo);

// 2. Fix the logo in AuthPage
const authLogoRegex = /<div className="float" style=\{\{\s*width: 64,[\s\S]*?<img src="\/logo\.png" alt="OrderSphere Logo" style=\{\{ width: "100%", height: "100%", objectFit: "cover" \}\} \/>\s*<\/div>/;

const newAuthLogo = `<div style={{ width: 80, height: 80, display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 20px" }}>
            <img src="/logo.png" alt="OrderSphere Logo" style={{ width: "100%", height: "100%", objectFit: "contain", transform: "scale(1.3)", borderRadius: "16px", boxShadow: "0 8px 24px rgba(0,0,0,0.15)" }} />
          </div>`;

code = code.replace(authLogoRegex, newAuthLogo);


// 3. Fix simulateOrder definition
const simulateOrderRegex = /async function simulateOrder\(id, updateOrder\) \{\n  const willFail = Math\.random\(\) < 0\.2; \/\/ 20% payment fail rate/;
const newSimulateOrder = `async function simulateOrder(id, updateOrder, amount = 0) {
  let willFail = Math.random() < 0.2; // 20% payment fail rate
  if (amount >= 2000) {
    willFail = true;
  }`;

code = code.replace(simulateOrderRegex, newSimulateOrder);

// 4. Fix simulateOrder invocation
const invokeRegex = /simulateOrder\(id, updateOrder\);/;
const newInvoke = `simulateOrder(id, updateOrder, amount);`;

code = code.replace(invokeRegex, newInvoke);


fs.writeFileSync('frontend/src/App.jsx', code);
console.log("Applied logo styling and >= 2000 payment failure logic.");
