// Campaign data check for DOMINATUS. Run from the repository root: node tests/data-check.mjs
// It loads only the data block of index.html (no browser needed), runs validateData(),
// recomputes the standings from the raw scores on its own, and compares the Phase I
// record against CANON.md. Exit code 1 means something needs fixing before you push.
import { readFileSync } from 'node:fs';
import vm from 'node:vm';

const html = readFileSync(new URL('../index.html', import.meta.url), 'utf8');
const start = html.indexOf('const factions={');
const end = html.indexOf('/* =====================================================================\n   RENDERING');
if (start < 0 || end < 0) throw new Error('Could not find the CAMPAIGN DATA block or the RENDERING marker in index.html');
const D = vm.runInNewContext(html.slice(start, end) + '\n;({factions,phases,pairs,recorded,transmissions,cardReference,phaseOneAgendas,agendasAchieved,validateData,records})', {});

let failures = 0;
const check = (ok, message) => { console.log((ok ? 'PASS  ' : 'FAIL  ') + message); if (!ok) failures++; };

// 1. Structural checks shared with the page
const problems = D.validateData();
check(problems.length === 0, 'validateData() finds no problems' + (problems.length ? ':\n      - ' + problems.join('\n      - ') : ''));

// 2. Standings recomputed independently from the raw scores
const tally = Object.fromEntries(Object.keys(D.factions).map(k => [k, { played: 0, w: 0, l: 0, d: 0, vp: 0, against: 0 }]));
for (const r of D.recorded) {
  if (!r.score) continue;
  const [x, y] = r.score, A = tally[r.a], B = tally[r.b];
  A.played++; B.played++; A.vp += x; A.against += y; B.vp += y; B.against += x;
  if (x > y) { A.w++; B.l++; } else if (y > x) { B.w++; A.l++; } else { A.d++; B.d++; }
}
console.log('\n      Faction           P  W  L  D   VP   ΔVP  Agendas(I)');
for (const [k, t] of Object.entries(tally)) {
  console.log('      ' + D.factions[k].name.padEnd(16) + String(t.played).padStart(3) + String(t.w).padStart(3) + String(t.l).padStart(3) + String(t.d).padStart(3) + String(t.vp).padStart(5) + String(t.vp - t.against).padStart(6) + String(D.phaseOneAgendas[k]).padStart(8));
}
console.log('');

// 3. Phase I record as written in CANON.md
const canon = {
  aeldari: { w: 3, l: 0, vp: 282, agendas: 3, honours: ['Fire and Fury', 'Kingslayer', 'Grim Veterans'], skills: [] },
  orks:    { w: 1, l: 2, vp: 221, agendas: 3, honours: ['Fire and Fury'], skills: ['Natural Leader', 'Born Survivor'] },
  scars:   { w: 1, l: 2, vp: 262, agendas: 2, honours: ['Kingslayer'], skills: ['Tactical Redeployment', 'Natural Leader'] },
  astra:   { w: 1, l: 2, vp: 210, agendas: 1, honours: ['Grim Veterans'], skills: ['Born Survivor', 'High Strategy'] },
};
const phaseOne = D.agendasAchieved(1);
for (const [k, c] of Object.entries(canon)) {
  // Phase I only: count battles of phase 1
  const t = { w: 0, l: 0, vp: 0 };
  for (const r of D.recorded.filter(r => r.phase === 1 && r.score)) {
    if (r.a !== k && r.b !== k) continue;
    const mine = r.a === k ? r.score[0] : r.score[1], theirs = r.a === k ? r.score[1] : r.score[0];
    t.vp += mine; if (mine > theirs) t.w++; else if (mine < theirs) t.l++;
  }
  const name = D.factions[k].name;
  check(t.w === c.w && t.l === c.l, `${name}: Phase I record ${t.w}-${t.l} (canon ${c.w}-${c.l})`);
  check(t.vp === c.vp, `${name}: Phase I VP ${t.vp} (canon ${c.vp})`);
  check(phaseOne[k] === c.agendas, `${name}: Phase I agendas ${phaseOne[k]} (canon ${c.agendas})`);
  check(JSON.stringify(D.factions[k].honours) === JSON.stringify(c.honours), `${name}: honours ${D.factions[k].honours.join(', ') || 'none'}`);
  check(JSON.stringify(D.factions[k].skills) === JSON.stringify(c.skills), `${name}: skills ${D.factions[k].skills.join(', ') || 'none'}`);
}

// 4. Every phase has the six round-robin pairings and no faction plays itself
check(D.pairs.length === 6 && D.pairs.every(([a, b]) => a !== b && D.factions[a] && D.factions[b]), 'Round robin has six valid pairings');
const pairKeys = new Set(D.pairs.map(p => [...p].sort().join('-')));
check(pairKeys.size === 6, 'Every pairing appears once');

// 5. Named records: the seven in CANON.md, each found where the sources put it
const rec = Object.fromEntries(D.records.map(r => [r.id, r]));
const where = (id, test) => (rec[id]?.mentions || []).some(test);
check(D.records.length === 7, `Seven named records (${D.records.map(r => r.id).join(', ')})`);
check(where('kafeii-bloise', m => m.type === 'transmission'), 'Kafeii Bloise signs the High Command transmissions');
check(where('garran-draev', m => m.type === 'battle' && m.title === 'Xenos Incursion'), 'Garran Draev reports in Xenos Incursion');
check(where('helena-veyr', m => m.type === 'force' && m.faction === 'astra'), 'Helena Veyr commands the Astra Militarum reserve');
check(where('kappa-3', m => m.type === 'phase' && m.phase === 1), 'Kappa-3 vanishes in the Phase I opening');
check(where('old-vengeance', m => m.type === 'phase' && m.phase === 2), 'Old Vengeance leaves its hangar in the Phase II dispatch');
check(where('krag-da-killa', m => m.type === 'battle') && where('baatar-khan', m => m.type === 'battle'), 'Both warlords appear in battle records');

console.log(failures ? `\n${failures} check(s) failed.` : '\nAll checks passed.');
process.exit(failures ? 1 : 0);
