const { mkdirSync, copyFileSync } = require('node:fs');
const path = require('node:path');
const source = path.resolve(__dirname, '../../public');
const target = path.join(__dirname, 'public');
mkdirSync(path.join(target, 'cube'), { recursive: true });
copyFileSync(path.join(source, 'bump.jpg'), path.join(target, 'bump.jpg'));
for (const face of ['px', 'nx', 'py', 'ny', 'pz', 'nz']) {
  copyFileSync(path.join(source, 'cube', face + '.png'), path.join(target, 'cube', face + '.png'));
}
