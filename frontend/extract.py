import os
import glob
from bs4 import BeautifulSoup
import json

base_dir = r"C:\Users\NBT\.gemini\antigravity-ide\brain\2b055884-764b-4c21-833e-d3c533c0d690\.system_generated\steps"

results = {}

for root, dirs, files in os.walk(base_dir):
    for file in files:
        if file == "content.md":
            filepath = os.path.join(root, file)
            with open(filepath, 'r', encoding='utf-8') as f:
                content = f.read()
                
            # Basic parsing to extract text
            soup = BeautifulSoup(content, 'html.parser')
            
            # Remove scripts and styles
            for script in soup(["script", "style", "header", "footer", "nav"]):
                script.extract()
                
            text = soup.get_text(separator='\n', strip=True)
            
            # Find the URL to identify which page this is
            if 'northwesthospitals.com/critical-care' in content:
                results['critical-care'] = text
            elif 'northwesthospitals.com/radiology' in content:
                results['radiology'] = text
            elif 'northwesthospitals.com/pharmacy' in content:
                results['pharmacy'] = text
            elif 'northwesthospitals.com/laboratory' in content:
                results['laboratory'] = text
            elif 'northwesthospitals.com/ambulance' in content:
                results['ambulance'] = text

with open("scraped_content.json", "w", encoding='utf-8') as f:
    json.dump(results, f, indent=2)
    
print("Extraction complete. Results saved to scraped_content.json")
