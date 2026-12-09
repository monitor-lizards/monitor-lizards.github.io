import { cp, mkdir, readdir, rm } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('../', import.meta.url));
const source = path.join(root, 'public');
const output = path.join(root, 'dist');
const faces = new Set(['px.png', 'nx.png', 'py.png', 'ny.png', 'pz.png', 'nz.png']);
await rm(output, { recursive: true, force: true });
await mkdir(output, { recursive: true });
for (const entry of await readdir(source, { withFileTypes: true })) {
  if (entry.name.startsWith('.')) continue;
  const target = path.join(output, entry.name);
  if (entry.name === 'cube') {
    await mkdir(target);
    for (const face of faces) await cp(path.join(source, 'cube', face), path.join(target, face));
  } else {
    await cp(path.join(source, entry.name), target, {
      recursive: true,
      filter: name => !path.basename(name).startsWith('.'),
    });
  }
}
console.log('Built the studio, projects and egg in dist/.');
