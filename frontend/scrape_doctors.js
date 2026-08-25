const https = require('https');
const cheerio = require('cheerio');
const fs = require('fs');

const urls = [
  "https://northwesthospitals.com/dr-sudhir-b-m/",
  "https://northwesthospitals.com/dr-sahana-k-p/",
  "https://northwesthospitals.com/dr-vishnuvardhan-h-p/",
  "https://northwesthospitals.com/dr-samarth-s-gowda/",
  "https://northwesthospitals.com/dr-dinesh-m-g/",
  "https://northwesthospitals.com/dr-amith-kamath/",
  "https://northwesthospitals.com/dr-rakesh-kumar-v/",
  "https://northwesthospitals.com/dr-g-r-manjunath/",
  "https://northwesthospitals.com/dr-prasanna-b-k/",
  "https://northwesthospitals.com/dr-mohan-j/"
];

// Mapping the image names the user provided
const imageMap = {
  "https://northwesthospitals.com/dr-sudhir-b-m/": "Dr. Sudhir B M.png",
  "https://northwesthospitals.com/dr-sahana-k-p/": "Dr. Sahana K P.png",
  "https://northwesthospitals.com/dr-vishnuvardhan-h-p/": "Dr. Vishnuvardhan H P.png",
  "https://northwesthospitals.com/dr-samarth-s-gowda/": "Dr. Samarth S Gowda.png",
  "https://northwesthospitals.com/dr-dinesh-m-g/": "Dr. Dinesh M G.png",
  "https://northwesthospitals.com/dr-amith-kamath/": "Dr. Amith Kamath.png",
  "https://northwesthospitals.com/dr-rakesh-kumar-v/": "Dr. Rakesh Kumar V.png",
  "https://northwesthospitals.com/dr-g-r-manjunath/": "Dr. G R Manjunath.jpeg",
  "https://northwesthospitals.com/dr-prasanna-b-k/": "Dr. Prasanna B K.png",
  "https://northwesthospitals.com/dr-mohan-j/": "dr mohan.jpeg"
};

const fetchUrl = (url) => new Promise((resolve, reject) => {
  https.get(url, (res) => {
    let data = '';
    res.on('data', chunk => data += chunk);
    res.on('end', () => resolve(data));
  }).on('error', reject);
});

async function run() {
  const doctors = [];
  for (let url of urls) {
    console.log('Fetching', url);
    const html = await fetchUrl(url);
    const $ = cheerio.load(html);
    
    // We need to parse the specific Elementor structure of the Northwest site.
    // Usually Name is an h1 or h2 element, but we can also get it from the URL or specific classes.
    const nameStr = $('h2:contains("Dr")').first().text().trim() || $('h1').first().text().trim();
    
    let qualifications = '';
    $('h2:contains("Qualifications")').nextAll().each((i, el) => {
      const text = $(el).text().trim();
      if(text && !text.includes('Designation') && !text.includes('Experience') && !text.includes('Area of Expertise') && text !== '') {
        qualifications += text + '\\n';
      }
      if(text.includes('Designation') || text.includes('Experience')) return false;
    });

    let designation = '';
    const desH2 = $('h2:contains("Designation:")');
    if (desH2.length) {
      designation = desH2.next().text().trim();
    } else {
      $('h2:contains("Designation")').nextAll().each((i, el) => {
        const text = $(el).text().trim();
        if(text && !text.includes('Experience') && !text.includes('Area of Expertise') && text !== '') {
          designation += text + '\\n';
        }
        if(text.includes('Experience') || text.includes('Area of Expertise')) return false;
      });
    }

    let experience = '';
    const expH2 = $('h2:contains("Experience:")');
    if(expH2.length) {
      experience = expH2.next().text().trim();
    } else {
      $('h2:contains("Experience")').nextAll().each((i, el) => {
        const text = $(el).text().trim();
        if(text && !text.includes('Area of Expertise') && text !== '') {
          experience += text + '\\n';
        }
        if(text.includes('Area of Expertise')) return false;
      });
    }
    
    let expertise = [];
    const expSec = $('h2:contains("Area of Expertise")');
    if(expSec.length) {
      expSec.nextAll('ul').first().find('li').each((i, el) => {
        expertise.push($(el).text().trim());
      });
    }

    let bio = '';
    const bioPs = $('p').filter((i, el) => {
      const text = $(el).text().trim();
      return text.length > 50 && !text.includes('Copyright') && !text.includes('Experience');
    });
    bioPs.each((i, el) => { bio += $(el).text().trim() + '\\n'; });

    doctors.push({
      id: url.split('/').filter(Boolean).pop(),
      name: nameStr,
      qualifications: qualifications.trim(),
      designation: designation.trim(),
      experience: experience.trim() || null,
      expertise: expertise,
      bio: bio.trim(),
      imageName: imageMap[url],
      profileUrl: url,
      appointmentUrl: '/book-an-appointment/'
    });
  }

  const fileContent = `export const doctorsData = ${JSON.stringify(doctors, null, 2)};\n`;
  fs.writeFileSync('src/data/doctorsData.js', fileContent);
  console.log('Saved 10 doctors to src/data/doctorsData.js');
}

run();
