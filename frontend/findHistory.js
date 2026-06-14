const fs = require('fs');
const path = require('path');

const historyDir = 'C:/Users/gouth/AppData/Roaming/Code/User/History';
let found = [];

function searchDir(dir) {
  let entries;
  try {
    entries = fs.readdirSync(dir, { withFileTypes: true });
  } catch(e) { return; }
  
  for (let entry of entries) {
    let fullPath = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      searchDir(fullPath);
    } else if (entry.isFile()) {
      try {
        let stats = fs.statSync(fullPath);
        // Look for files around 110KB - 130KB
        if (stats.size > 100000 && stats.size < 150000) {
          let content = fs.readFileSync(fullPath, 'utf-8');
          if (content.includes('const THEME_STYLES') && content.includes('function App()')) {
            found.push({ path: fullPath, size: stats.size, mtime: stats.mtime });
          }
        }
      } catch(e) {}
    }
  }
}

console.log('Searching VS Code history...');
searchDir(historyDir);

if (found.length > 0) {
  found.sort((a,b) => b.mtime - a.mtime);
  console.log('Found matches:');
  found.forEach(f => console.log(f.path, f.size, f.mtime));
  
  // Copy the most recent one to a recovery file
  fs.copyFileSync(found[0].path, 'd:/Goutham/Projects/TAP-OrderSphere/frontend/src/App_recovered_from_history.jsx');
  console.log('Recovered best match to App_recovered_from_history.jsx');
} else {
  console.log('No matches found in history.');
}
