const fs = require('fs');
const path = require('path');

const csvPath = path.join(__dirname, 'src/lib/Employeelist.csv');
const content = fs.readFileSync(csvPath, 'utf8');

const lines = content.split('\n');
const mapping = {};

// Skip header
for (let i = 1; i < lines.length; i++) {
  const line = lines[i].trim();
  if (!line) continue;
  
  // Handling CSV quoting if necessary, but simple split might work for names without commas
  const parts = line.split(',');
  if (parts.length >= 2) {
    const code = parts[0].trim();
    const name = parts[1].trim();
    mapping[code] = name;
  }
}

console.log('Generated mapping for', Object.keys(mapping).length, 'employees.');
fs.writeFileSync(path.join(__dirname, 'src/lib/employee-mapping.json'), JSON.stringify(mapping, null, 2));
