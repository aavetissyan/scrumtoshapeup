// Fix for Next.js type generation bug
// This script fixes the incorrect path in .next/types/validator.ts
const fs = require('fs');
const path = require('path');

const validatorPath = path.join(__dirname, '.next', 'types', 'validator.ts');

if (fs.existsSync(validatorPath)) {
  let content = fs.readFileSync(validatorPath, 'utf8');
  // Replace incorrect paths
  content = content.replace(/\.\.\/\.\.\/src\/app\//g, '../../app/');
  fs.writeFileSync(validatorPath, content, 'utf8');
  console.log('Fixed validator.ts paths');
}

