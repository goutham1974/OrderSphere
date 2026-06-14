const fs = require('fs');

try {
  let data = fs.readFileSync('C:/Users/gouth/.gemini/antigravity-ide/brain/5dc039e9-3e38-4a42-b824-1d4ccec493f0/.system_generated/logs/transcript.jsonl', 'utf-8');
  let appContent = {};
  let regex = /(?:^|\\n)(\d+):\s(.*?)(?=\\n|$|\\")/g;
  let match;
  while ((match = regex.exec(data)) !== null) {
    let num = parseInt(match[1], 10);
    if (!appContent[num] || appContent[num].length < match[2].length) {
      appContent[num] = match[2];
    }
  }

  let keys = Object.keys(appContent).map(Number).sort((a,b)=>a-b);
  let finalLines = [];
  if (keys.length === 0) {
    console.log("No lines recovered");
    process.exit(1);
  }
  let max = Math.max(...keys);
  for(let i=1; i<=max; i++) {
    let line = appContent[i] !== undefined ? appContent[i] : '// MISSING LINE ' + i;
    // unescape quotes and backslashes
    line = line.replace(/\\"/g, '"').replace(/\\\\/g, '\\').replace(/\\t/g, '  ');
    finalLines.push(line);
  }
  fs.writeFileSync('d:/Goutham/Projects/TAP-OrderSphere/frontend/src/App.jsx', finalLines.join('\n'));
  console.log('Recovered lines: ' + keys.length + ', max line: ' + max);
} catch (err) {
  console.error(err);
}
