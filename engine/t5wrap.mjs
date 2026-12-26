// Writes the thin wrappers episodes/ep<id>.js for every Form 5 episode exported by episodes/t5bNN.js:  node engine/t5wrap.mjs 01
import fs from 'node:fs';
const n = process.argv[2], m = (await import(`../episodes/t5b${n}.js`)).default;
for (const [id, e] of Object.entries(m)) { if (e.id !== id) throw new Error(id); fs.writeFileSync(`episodes/ep${id}.js`, `// file: '${e.file}'\nimport B from './t5b${n}.js';\nexport default B.${id};\n`); }
console.log(Object.keys(m).join(' '));
