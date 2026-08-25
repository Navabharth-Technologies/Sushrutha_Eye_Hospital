const fs = require('fs');
const html = fs.readFileSync('doctors.html', 'utf8');
const urls = [];
const re = /href=["']([^"']+)["']/g;
let m;
while(m = re.exec(html)) {
  if(!urls.includes(m[1]) && m[1].toLowerCase().includes('dr')) {
    urls.push(m[1]);
  }
}
console.log(JSON.stringify(urls, null, 2));
