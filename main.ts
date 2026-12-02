import { mkdirSync, writeFileSync } from 'node:fs';
import { resolve } from 'node:path';

const entry = "Vampire, you survived plagues, wars and disco — don't let one late train at sunrise finish what Van Helsing couldn't; this sunscreen gets you home undead.";
const outputDir = process.env.MAKEFUN_OUTPUT_DIR || '/output';

mkdirSync(outputDir, { recursive: true });
writeFileSync(resolve(outputDir, 'entry.txt'), entry, 'utf8');
