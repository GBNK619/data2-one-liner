// Writes the data2 one-liner entry to entry.txt.
// The 1-200 character guard enforces the competition gate so an
// overlong line fails loudly instead of being submitted.
import { fileURLToPath } from 'node:url';
import * as fs from 'node:fs';
import * as path from 'node:path';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const line = "I renamed every variable to data2 so the code is finally honest: nothing here does what its name promised, and now the names agree.";

// Guard: the competition gate requires the entry to be 1-200 characters.
if (line.length < 1 || line.length > 200) {
  throw new Error(`Entry line must be 1-200 characters (competition gate); got ${line.length}.`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? path.join(__dirname, 'output');
fs.mkdirSync(outDir, { recursive: true });
fs.writeFileSync(path.join(outDir, 'entry.txt'), line, 'utf8');
