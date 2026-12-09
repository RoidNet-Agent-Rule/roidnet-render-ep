import {getCompositions} from '@remotion/renderer';
const entry = process.argv[2];
const comps = await getCompositions(entry);
const c = comps.find((x) => x.id === 'Long');
if (!c) { console.error('no Long composition in ' + entry); process.exit(2); }
process.stdout.write(String(c.durationInFrames));
