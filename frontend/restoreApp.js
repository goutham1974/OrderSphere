const fs = require('fs');

try {
  let logPath = 'C:/Users/gouth/.gemini/antigravity-ide/brain/5dc039e9-3e38-4a42-b824-1d4ccec493f0/.system_generated/logs/transcript.jsonl';
  let data = fs.readFileSync(logPath, 'utf-8');
  
  let originalLines = {};
  
  let regex = /Showing lines \d+ to \d+\\n(?:The following code.*?\\n)?((?:\d+: .*?\\n)+)/g;
  let match;
  
  while ((match = regex.exec(data)) !== null) {
    let linesBlock = match[1];
    let lines = linesBlock.split('\\n');
    for (let l of lines) {
      if (!l) continue;
      let lineMatch = l.match(/^(\d+): (.*)/);
      if (lineMatch) {
        let num = parseInt(lineMatch[1], 10);
        let content = lineMatch[2];
        content = content.replace(/\\\\"/g, '"').replace(/\\\\\\\\/g, '\\\\').replace(/\\\\n/g, '\\n').replace(/\\\\t/g, '\t');
        if (!originalLines[num] || originalLines[num].length < content.length) {
          originalLines[num] = content;
        }
      }
    }
  }

  // Also check without double-escapes in case it's in a different format
  let regex2 = /Showing lines \d+ to \d+\n(?:The following code.*?\n)?((?:\d+: .*?\n)+)/g;
  while ((match = regex2.exec(data)) !== null) {
    let linesBlock = match[1];
    let lines = linesBlock.split('\n');
    for (let l of lines) {
      if (!l) continue;
      let lineMatch = l.match(/^(\d+): (.*)/);
      if (lineMatch) {
        let num = parseInt(lineMatch[1], 10);
        let content = lineMatch[2];
        if (!originalLines[num] || originalLines[num].length < content.length) {
          originalLines[num] = content;
        }
      }
    }
  }
  
  let keys = Object.keys(originalLines).map(Number).sort((a,b)=>a-b);
  if (keys.length > 0) {
    let finalCode = [];
    let max = Math.max(...keys);
    for(let i=1; i<=max; i++) {
      finalCode.push(originalLines[i] !== undefined ? originalLines[i] : '// MISSING LINE ' + i);
    }
    fs.writeFileSync('d:/Goutham/Projects/TAP-OrderSphere/frontend/src/App.jsx', finalCode.join('\n'));
    console.log('Successfully recovered ' + keys.length + ' original lines up to ' + max + '!');
    
    // Check how many are missing
    let missingCount = 0;
    for(let i=1; i<=max; i++) {
      if(originalLines[i] === undefined) missingCount++;
    }
    console.log('Missing lines count: ' + missingCount);
  } else {
    console.log('No original lines found.');
  }
} catch (err) {
  console.error(err);
}
