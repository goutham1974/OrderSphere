const fs = require('fs');

const file = 'd:/Goutham/Projects/TAP-OrderSphere/frontend/src/App.jsx';
let content = fs.readFileSync(file, 'utf8');

let counter = 1;
content = content.replace(/image:\s*"https:\/\/images\.unsplash\.com\/[^"]+"/g, () => {
    const url = `"https://loremflickr.com/600/600/food,indian?lock=${counter++}"`;
    return `image: ${url}`;
});

fs.writeFileSync(file, content, 'utf8');
console.log("Updated images successfully!");
