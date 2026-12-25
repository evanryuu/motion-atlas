// Verify both entry points, including their split data files and video assets.
const fs = require('node:fs');
const path = require('node:path');
const assert = require('node:assert/strict');
const vm = require('node:vm');
const root = path.resolve(__dirname, '../public');

function checkFile(url) {
  const name = url.split(/[?#]/)[0];
  const file = path.resolve(root, name.replace(/^\//, ''));
  assert(file.startsWith(root + path.sep), name);
  assert(fs.statSync(file).isFile() && fs.statSync(file).size > 0, name);
  return file;
}

for (const name of ['index.html', 'hip.html']) {
  const html = fs.readFileSync(checkFile(name), 'utf8');
  for (const [, url] of html.matchAll(/(?:src|poster|href)="(\/[^"]+)"/g)) {
    if (url === '/hip') checkFile('hip.html');
    else if (url.split(/[?#]/)[0] !== '/') checkFile(url);
  }
  const scripts = Array.from(html.matchAll(/<script\b[^>]*src="([^"]+)"/g), m => checkFile(m[1]));
  assert(scripts.length > 0, name);
  // Compile classic scripts in page order to catch global declaration collisions.
  new vm.Script(scripts.map(file => fs.readFileSync(file, 'utf8')).join('\n;\n'), {filename:name});
}
console.log('OK static entry points');
