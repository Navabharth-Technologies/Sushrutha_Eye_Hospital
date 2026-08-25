const fs = require('fs');

const data = require('./all_content_clean.json');
const output = {};

function parseSection(text, titleStart, nextSectionStart) {
    const startIdx = text.indexOf(titleStart);
    if (startIdx === -1) return '';
    const endIdx = nextSectionStart ? text.indexOf(nextSectionStart, startIdx + titleStart.length) : text.length;
    return text.substring(startIdx + titleStart.length, endIdx !== -1 ? endIdx : text.length).trim();
}

function parseList(text) {
    return text.split('\n').map(l => l.trim()).filter(l => l.length > 0 && l !== 'Need Help?' && !l.includes('Contact Northwest'));
}

for (let key in data) {
    const t = data[key];
    
    // Heuristics
    const heroIntro = parseSection(t, '24×7 Emergency', 'Key Features');
    const featuresRaw = parseSection(t, 'Key Features', 'What Is');
    const overview = parseSection(t, 'What Is', 'Our 24×7 Emergency');
    const servicesRaw = parseSection(t, 'Our 24×7 Emergency', 'Why Choose Northwest');
    const whyRaw = parseSection(t, 'Why Choose Northwest', 'Technology & Facilities');
    const techRaw = parseSection(t, 'Technology & Facilities', 'Conditions Supported');
    const condRaw = parseSection(t, 'Conditions Supported', 'Benefits of');
    const benRaw = parseSection(t, 'Benefits of', 'Need Help?');
    const faqRaw = parseSection(t, 'FAQs', '#61, 20th Main Rd');

    // Clean features
    const features = parseList(featuresRaw).filter(l => !l.includes('Contact Us'));
    
    // Services
    const servicesList = parseList(servicesRaw);
    const services = [];
    for(let i = 0; i < servicesList.length; i+=2) {
        if (servicesList[i] && servicesList[i+1]) {
            services.push({ title: servicesList[i], description: servicesList[i+1] });
        }
    }

    // Why Choose
    const whyList = parseList(whyRaw).filter(l => l.includes(':'));
    const why = whyList.map(l => {
        const [title, desc] = l.split(':');
        return { title: title.trim(), description: desc ? desc.trim() : '' };
    });

    // Tech
    const techList = parseList(techRaw).filter(l => l.includes(':'));
    const tech = techList.map(l => {
        const [title, desc] = l.split(':');
        return { title: title.trim(), description: desc ? desc.trim() : '' };
    });
    
    // Conditions
    const condList = parseList(condRaw).filter(l => l.includes(':'));
    const conditions = condList.map(l => {
        const [title, desc] = l.split(':');
        return { title: title.trim(), description: desc ? desc.trim() : '' };
    });

    // Benefits
    const benList = parseList(benRaw).filter(l => l.includes(':'));
    const benefits = benList.map(l => {
        const [title, desc] = l.split(':');
        return { title: title.trim(), description: desc ? desc.trim() : '' };
    });

    // FAQs
    const fList = parseList(faqRaw).filter(l => l.endsWith('?') || l.length > 50);
    const faqs = [];
    let currQ = '';
    for (let l of fList) {
        if (l.endsWith('?')) {
            currQ = l;
        } else if (currQ) {
            faqs.push({ question: currQ, answer: l });
            currQ = '';
        }
    }

    output[key] = {
        title: key.replace('-', ' ').replace(/\b\w/g, l => l.toUpperCase()),
        heroIntro: heroIntro.split('\n')[0] + '\n' + (heroIntro.split('\n')[1] || ''),
        features,
        overview: overview.split('\n').filter(l => l.length > 20).join('\n'),
        services,
        whyNorthwest: why,
        technology: tech,
        conditions,
        benefits,
        faqs
    };
}

fs.writeFileSync('src/data/emergencyServicesData.js', `export const emergencyServices = ${JSON.stringify(output, null, 2)};`);
console.log('Done');
