const fs = require('fs');

try {
  let logPath = 'C:/Users/gouth/.gemini/antigravity-ide/brain/5dc039e9-3e38-4a42-b824-1d4ccec493f0/.system_generated/logs/transcript.jsonl';
  let lines = fs.readFileSync(logPath, 'utf-8').split('\n');
  let restored = 0;
  
  for (let line of lines) {
    if (!line) continue;
    try {
      let entry = JSON.parse(line);
      if (entry.tool_calls) {
        for (let call of entry.tool_calls) {
          if (call.name === 'write_to_file') {
            let args = call.args;
            if (typeof args === 'string') {
              args = JSON.parse(args);
            }
            if (args.TargetFile && (args.TargetFile.includes('frontend\\\\src') || args.TargetFile.includes('frontend/src') || args.TargetFile.includes('frontend\\src'))) {
              // skip App.jsx
              if (args.TargetFile.endsWith('App.jsx') || args.TargetFile.endsWith('App_recovered.jsx')) continue;
              
              let dir = args.TargetFile.substring(0, Math.max(args.TargetFile.lastIndexOf('\\'), args.TargetFile.lastIndexOf('/')));
              fs.mkdirSync(dir, { recursive: true });
              fs.writeFileSync(args.TargetFile, args.CodeContent);
              console.log('Restored: ' + args.TargetFile);
              restored++;
            }
          }
        }
      }
    } catch (e) {
    }
  }
  console.log('Total files restored: ' + restored);
} catch(err) {
  console.error(err);
}
