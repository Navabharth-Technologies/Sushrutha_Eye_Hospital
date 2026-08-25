const fs = require('fs');
let code = fs.readFileSync('src/data/emergencyServicesData.js', 'utf8');
code = code.replace(/export const emergencyServices = /, 'module.exports = ');
fs.writeFileSync('temp_data.js', code);

const data = require('./temp_data.js');
for (let k in data) {
  let s = data[k].services;
  if (s) {
    let newS = [];
    for (let i = 0; i < s.length; i++) {
      let title = s[i].title;
      let desc = s[i].description;
      
      // Cleanup garbage title picked up from scrape
      if (title.includes('& Critical Care Services') || title.includes('24×7 Emergency')) {
        title = desc;
        desc = s[i+1] ? s[i+1].title : '';
        i++; // skip next since we merged
      } else if (title.length > desc.length) {
        // Swap title and description if title is longer (scraping offset)
        let temp = title;
        title = desc;
        desc = temp;
      }
      
      if (title) {
        newS.push({title, description: desc});
      }
    }
    data[k].services = newS;
  }
  
  if (data[k].heroIntro && data[k].heroIntro.startsWith('& ')) {
    data[k].heroIntro = data[k].heroIntro.substring(2);
  }
}

fs.writeFileSync('src/data/emergencyServicesData.js', 'export const emergencyServices = ' + JSON.stringify(data, null, 2) + ';');
console.log('Fixed data');
