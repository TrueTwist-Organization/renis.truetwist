const fs = require('fs');
const path = require('path');

const walkSync = function(dir, filelist) {
  const files = fs.readdirSync(dir);
  filelist = filelist || [];
  files.forEach(function(file) {
    if (fs.statSync(path.join(dir, file)).isDirectory()) {
      filelist = walkSync(path.join(dir, file), filelist);
    } else {
      if (file.endsWith('.jsx') || file.endsWith('.tsx') || file.endsWith('.js') || file.endsWith('.css')) {
        filelist.push(path.join(dir, file));
      }
    }
  });
  return filelist;
};

const srcFiles = walkSync(path.join(__dirname, 'src'));

srcFiles.forEach(file => {
  let content = fs.readFileSync(file, 'utf8');
  let original = content;

  // Replace tailwind color classes
  content = content.replace(/orange-500/g, 'teal');
  content = content.replace(/orange-600/g, 'forest');
  content = content.replace(/orange-700/g, 'forest');
  content = content.replace(/orange-400/g, 'mint');
  content = content.replace(/orange-300/g, 'mint');
  content = content.replace(/orange-200/g, 'mint');
  content = content.replace(/orange-100/g, 'mint');
  content = content.replace(/amber-500/g, 'mint');
  content = content.replace(/amber-400/g, 'mint');
  content = content.replace(/amber-300/g, 'mint');
  content = content.replace(/yellow-500/g, 'mint');
  content = content.replace(/yellow-400/g, 'mint');

  // Replace rgb/rgba values for orange (234,88,12 and 249,115,22 and 230,80,20)
  content = content.replace(/234,\s*88,\s*12/g, '29,158,117'); // teal rgb
  content = content.replace(/249,\s*115,\s*22/g, '93,202,165'); // mint rgb
  content = content.replace(/230,\s*80,\s*20/g, '29,158,117'); // teal rgb
  content = content.replace(/255,\s*107,\s*0/g, '93,202,165'); // orange/mint rgb

  // Replace hex values for orange
  content = content.replace(/#e65014/gi, 'var(--accent-primary)'); // Or teal
  content = content.replace(/#ff6b00/gi, 'var(--accent-secondary)');
  content = content.replace(/#ff9d00/gi, 'var(--accent-secondary)');
  
  if (content !== original) {
    fs.writeFileSync(file, content);
    console.log(`Updated ${file}`);
  }
});

console.log("Color replacement complete.");
