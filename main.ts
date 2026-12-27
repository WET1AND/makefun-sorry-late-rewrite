import { mkdirSync, writeFileSync } from "node:fs";

// Candidate pool: nine sendable late-reply excuses, no links, handles or names.
// R2 ("lunch became Thursday") and R3 (40-minute printer negotiation) were the
// closest rivals; R4 over-edited "Sounds good!", R5 weaponised the shower,
// R6 blamed a 2019 message, R7 counted coffees, R8 called the tab a pet,
// and R9 blamed a 12-minute voicemail.
// Pairwise ranking on specificity, twist, numbers, scene, memorability, voice:
// R1 beats R4 on twist: over-editing a two-word reply becomes the actual delay.
// R1 beats R2 on memorability and beats R3 on pure sendability (no set-up).
// R3 beats R1 on scene only, with its printer-and-paper courtroom.
// Beats: plain apology -> six rewrites of "sounds great!" to look casual ->
// end reversal where the quest for casualness cost eleven days.
// Winner R1 beat runners-up because the number pair (six rewrites / eleven
// days) is absurdly specific while the behaviour is painfully real.
// Revision pass: "three times"/"a week" -> "six times"/"eleven days" after the
// first 114/160 run, sharpening the absurd ratio that won the pairwise ranking.
// Cap check: 117/160 code points, guard throws if the line ever exceeds CAP = 160.
// Output contract: create /output, write text + newline to /output/entry.txt,
// then log "n/CAP" followed by the single-line text.
const CAP = 160;
const text = "Sorry I'm late, I rewrote 'sounds great!' six times to seem casual and accidentally made it eleven days late instead.";
const n = [...text].length;
if (n > CAP) throw new Error(`Entry is ${n}/${CAP} characters, over cap`);
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", text + "\n");
console.log(`${n}/${CAP} ${text}`);
