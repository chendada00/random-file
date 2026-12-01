import fs from 'node:fs';
import path from 'node:path';

const ASSETS_DIR = path.resolve('assets');
const OUTPUT_FILE = path.join(ASSETS_DIR, 'list.json');

function scan(dir) {
  const result = {};
  const entries = fs.readdirSync(dir, { withFileTypes: true });

  for (const entry of entries) {
    const fullPath = path.join(dir, entry.name);

    if (entry.isDirectory()) {
      const sub = scan(fullPath);
      for (const [key, files] of Object.entries(sub)) {
        result[key] = (result[key] || []).concat(files);
      }
      continue;
    }

    if (!entry.isFile() || entry.name === 'list.json') {
      continue;
    }

    const relDir = path.relative(ASSETS_DIR, dir).replace(/\\/g, '/') || '.';
    const relFile = path.relative(ASSETS_DIR, fullPath).replace(/\\/g, '/');

    if (!result[relDir]) result[relDir] = [];
    result[relDir].push(`/assets/${relFile}`);
  }

  return result;
}

if (!fs.existsSync(ASSETS_DIR)) {
  throw new Error('assets directory not found');
}

const list = scan(ASSETS_DIR);
for (const key of Object.keys(list)) list[key].sort();

const sortedList = Object.fromEntries(
  Object.entries(list).sort(([a], [b]) => a.localeCompare(b))
);

fs.writeFileSync(OUTPUT_FILE, JSON.stringify(sortedList, null, 2), 'utf8');
console.log(`Generated ${OUTPUT_FILE}`);
console.log(JSON.stringify(sortedList, null, 2));
