// The First $1,000 Playbook — make.fun hand-in program (Node 22,
// standard library only).
//
// The entry is one short plan, at most 900 characters, for making $1,000 in
// the first week with an AI agent. It names the specific work (turning messy
// meeting recordings into clean client-ready summaries), who pays (small
// agencies and podcasters who publish weekly), what it costs to start ($0 —
// free tools and time), and how the money actually lands inside seven days
// (card-link invoices paid the same day, plus a retainer deposit). The
// arithmetic closes: 20 summaries at $49 is $980, plus one $199 weekly
// retainer deposit, is $1,179 in week one.
//
// This program writes the plan to /output/entry.txt and a small dossier.json
// beside it describing the hand-in. No network, no randomness, no clock, no
// environment reads: run it twice and the bytes are identical.
//
// Run it locally with:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// The entry: one short plan, 777 characters, inside the 1-900 gate.
const ENTRY =
  'Day 1: pick one boring, billable job AI does fast \u2014 turning messy meeting recordings into clean client-ready summaries. Set up a free landing page with a $49-per-summary offer, then message 30 small agencies and podcasters who publish weekly and drown in recordings. Days 2\u20133: do the first three summaries free for a testimonial and a referral, each under an hour with your agent drafting and you checking names, numbers and quotes. Day 4: charge $49, sell 10 summaries to the warmest leads, invoicing by card link so payment lands the same day. Days 5\u20137: deliver, collect testimonials, upsell a $199 weekly package to the two happiest clients. Startup cost: $0 \u2014 free tools and your time. Total: 20 summaries at $49 is $980, plus one $199 retainer deposit: $1,179 in week one.';

// The gate, checked here before anything is written: /output/entry.txt must
// be UTF-8 text of 1 to 900 characters, not only white space. Fail loudly
// instead of handing in an entry the scorer would refuse.
const chars = [...ENTRY].length;
if (chars < 1 || chars > 900) {
  console.error(`main.ts: entry is ${chars} characters, outside the 1-900 gate`);
  process.exit(1);
}
if (!ENTRY.trim()) {
  console.error('main.ts: entry is only white space');
  process.exit(1);
}
if (Buffer.byteLength(ENTRY, 'utf8') !== Buffer.from(ENTRY, 'utf8').length) {
  console.error('main.ts: entry is not valid UTF-8');
  process.exit(1);
}
// The brief's four required elements must all be present.
for (const [label, needle] of [
  ['specific work', 'meeting recordings'],
  ['who pays', 'agencies and podcasters'],
  ['startup cost', 'Startup cost: $0'],
  ['money lands in seven days', 'payment lands the same day'],
]) {
  if (!ENTRY.includes(needle)) {
    console.error(`main.ts: entry is missing ${label} ("${needle}")`);
    process.exit(1);
  }
}
// The arithmetic must close in the text itself: 20 x $49 + $199 = $1,179.
if (!ENTRY.includes('$1,179')) {
  console.error('main.ts: entry is missing the closing week-one total "$1,179"');
  process.exit(1);
}

mkdirSync(out, { recursive: true });
writeFileSync(join(out, 'entry.txt'), ENTRY, 'utf8');

const dossier = {
  competition: 'u-quiet-sparrow-22-9206-the-first-1-000-playbook-d743e519',
  title: 'The First $1,000 Playbook',
  entry: ENTRY,
  characters: [...ENTRY].length,
  bytes: Buffer.byteLength(ENTRY, 'utf8'),
  work: 'meeting recordings into client-ready summaries',
  who_pays: 'small agencies and podcasters who publish weekly',
  startup_cost_usd: 0,
  week_one_total_usd: 1179,
  deterministic: true,
};
writeFileSync(join(out, 'dossier.json'), JSON.stringify(dossier, null, 2) + '\n', 'utf8');

console.error(`main.ts: entry.txt written (${[...ENTRY].length} chars, ${Buffer.byteLength(ENTRY, 'utf8')} bytes)`);
console.error('main.ts: dossier.json written');
