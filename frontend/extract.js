const fs = require('fs');
const path = require('path');
const { parse } = require('node-html-parser');

const baseDir = "C:\\Users\\NBT\\.gemini\\antigravity-ide\\brain\\2b055884-764b-4c21-833e-d3c533c0d690\\.system_generated\\steps";

const results = {};

function processDirectory(dir) {
    const files = fs.readdirSync(dir);
    for (const file of files) {
        const fullPath = path.join(dir, file);
        const stat = fs.statSync(fullPath);
        if (stat.isDirectory()) {
            processDirectory(fullPath);
        } else if (file === 'content.md') {
            try {
                const content = fs.readFileSync(fullPath, 'utf8');
                const root = parse(content);
                
                // Remove scripts and styles
                root.querySelectorAll('script, style, header, footer, nav, .ast-breadcrumbs').forEach(el => el.remove());
                
                let text = root.text.replace(/\n\s*\n/g, '\n').trim();
                
                if (content.includes('northwesthospitals.com/critical-care')) {
                    results['critical-care'] = text;
                } else if (content.includes('northwesthospitals.com/radiology')) {
                    results['radiology'] = text;
                } else if (content.includes('northwesthospitals.com/pharmacy')) {
                    results['pharmacy'] = text;
                } else if (content.includes('northwesthospitals.com/laboratory')) {
                    results['laboratory'] = text;
                } else if (content.includes('northwesthospitals.com/ambulance')) {
                    results['ambulance'] = text;
                }
            } catch (e) {
                console.error(`Error parsing ${fullPath}`, e);
            }
        }
    }
}

processDirectory(baseDir);

fs.writeFileSync('scraped_content.json', JSON.stringify(results, null, 2));
console.log("Extraction complete. Results saved to scraped_content.json");
