// Writes the judged entry program to /output/entry.txt.
// The entry is a small Node.js 22 program: it reads a JSON array of objects from
// stdin, keeps the first record for each id, sorts by numeric id ascending, and
// writes the resulting JSON array to stdout.

import { mkdirSync, writeFileSync } from 'node:fs';

const entry = `// JSON cleanup: first record per id wins, sorted by id ascending.
const fs = require('node:fs');

// Read all of stdin at once; empty input counts as an empty array.
const input = fs.readFileSync(0, 'utf8').trim();
const records = input === '' ? [] : JSON.parse(input);

// One pass: a Map keyed by id keeps the first record per id.
// SameValueZero keys make -0 and 0 the same id. Records are stored
// untouched, so every field is preserved.
const firstById = new Map();
for (const record of records) {
  if (!firstById.has(record.id)) firstById.set(record.id, record);
}

// Ascending id, negatives and large safe integers included. Compare
// with < and >, never a.id - b.id: subtraction can leave the safe
// range for large ids; comparisons stay exact.
const sorted = [...firstById.values()].sort((a, b) =>
  a.id < b.id ? -1 : a.id > b.id ? 1 : 0
);

// Exactly one JSON array on stdout. Empty in, [] out.
process.stdout.write(JSON.stringify(sorted) + '\\n');
`;

mkdirSync('/output', { recursive: true });
writeFileSync('/output/entry.txt', entry);
