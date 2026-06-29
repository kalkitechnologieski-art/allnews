const fs = require('fs');
const path = require('path');

const rootDir = process.cwd();
const appDir = path.join(rootDir, 'app');

function walkSync(dir, fileList = []) {
  const files = fs.readdirSync(dir);
  files.forEach(file => {
    const filePath = path.join(dir, file);
    if (fs.statSync(filePath).isDirectory()) {
      walkSync(filePath, fileList);
    } else if (/\.(tsx|ts|js)$/.test(file)) {
      fileList.push(filePath);
    }
  });
  return fileList;
}

const files = walkSync(appDir);
files.forEach(filePath => {
  let content = fs.readFileSync(filePath, 'utf8');
  const rel = path.relative(path.dirname(filePath), rootDir) || '.';
  // Replace imports from '@/' with relative paths
  const newContent = content.replace(/from\s+['"]@\/([^'"]+)['"]/g, (match, p1) => {
    // p1 is the part after @/
    const relativePath = path.join(rel, p1).replace(/\\/g, '/');
    return `from '${relativePath}'`;
  });
  if (newContent !== content) {
    fs.writeFileSync(filePath, newContent, 'utf8');
    console.log(`✅ Rewrote: ${filePath}`);
  }
});
