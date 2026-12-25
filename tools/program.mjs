import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import assert from 'node:assert/strict';
import { runCrown } from './crowns-oracle.mjs';

const root = fileURLToPath(new URL('../', import.meta.url));
const ids = Array.from({length: 24}, (_, i) => String(i + 1).padStart(2, '0'));
const records = ['campaign', 'phone', 'players', 'visual-a', 'visual-b', 'release'];
function verifyFields(actual, expected, name) {
  for (const [k, value] of Object.entries(expected ?? {})) {
    assert.deepEqual(actual[k], value, name + ' / ' + k);
  }
}

export function checkKit(base = root, release = false) {
  const absolute = p => path.resolve(base, p);
  const read = p => fs.readFileSync(absolute(p), 'utf8').replace(/\r\n/g, '\n');
  const isFile = p => fs.existsSync(absolute(p)) && fs.statSync(absolute(p)).isFile();
  const prompts = fs.readdirSync(absolute('prompts')).filter(f => /^\d/.test(f)).sort();
  assert.deepEqual(prompts.map(f => f.slice(0, 2)), ids, 'Expected exactly 01 through 24');
  const index = read('prompts/README.md');
  const rows = read('PROGRESS.md').split('\n').filter(r => /^\s*\|\s*\d/.test(r))
    .map(line => line.trim().split('|').slice(1,-1).map(s => s.trim()));
  assert.deepEqual(rows.map(r => r[0]), ids, 'Ledger order or ID mismatch');
  let position = -1;
  const phases = prompts.map((file,i) => {
    const [id,state,evidence,note] = rows[i];
    assert.match(file, /^\d\d-[a-z0-9-]+\.md$/);
    const next = index.indexOf('](' + file + ')');
    assert(next > position, 'Missing or unordered link for ' + id);
    position = next;
    const content = read('prompts/' + file);
    assert(content.startsWith('# ' + id + ' · '), 'Wrong heading ' + id);
    for (const heading of ['Implement', 'Try to break it', 'Evidence to keep']) {
      assert(content.includes('## ' + heading + '\n'), id + ' missing ' + heading);
    }
    if (i < 23) assert(content.includes('](' + prompts[i + 1] + ')'), 'Bad continuation at ' + file);
    assert(rows[i].length === 4 && note && note !== '-', 'Invalid ledger row ' + id);
    assert(['todo','doing','waiting','done'].includes(state), 'Invalid phase status ' + id);
    if (state === 'done' || state === 'waiting') {
      assert(/^evidence\/(?:[\w-]+\/)*[\w-]+\.md$/.test(evidence) && isFile(evidence)
        && read(evidence).trim(), 'Missing evidence ' + id);
    }
    return {id, state, file, note, content};
  });
  const files = ['README.md','AGENTS.md','START_HERE.md','BRIEF_REVIEW.md','PROGRESS.md','prompts/README.md',
    ...['CAMPAIGN','ART','TOUCH','ASCENT','CROWNS','DEVICE','REVIEW'].map(k => 'design/' + k + '.md'),
    ...prompts.map(k => 'prompts/' + k)];
  for (const file of files) {
    const doc = read(file);
    for (const m of doc.matchAll(/\]\(([^)\s]+)\)/g)) {
      if (/^(?:https?:|#)/i.test(m[1])) continue;
      const link = path.join(path.dirname(file),m[1].split('#')[0]);
      assert(!link.startsWith('..') && isFile(link), 'Broken link in ' + file + ' to ' + link);
    }
  }
  const cases = JSON.parse(read('design/cases.json'));
  const story = read('design/CAMPAIGN.md'), climb = read('design/ASCENT.md');
  assert.equal(new Set(cases.laws.map(l => l.field)).size,7);
  assert.equal(cases.laws.length,7);
  assert.equal(new Set(cases.laws.flatMap(l => l.variants)).size,14);
  for(const {variants,heaven,name,field} of cases.laws) {
    assert.equal(variants.length,2);
    assert(story.split('\n').some(line => line.startsWith('| ' + field + ' |')
      && line.endsWith('| ' + variants.join(' / ') + ' | ' + heaven + ' | ' + name + ' |')), 'Law mismatch ' + field);
    const chamber = climb.split('\n## ').find(part => part.split('\n')[0].includes(heaven + ' — ' + name));
    assert(chamber && [...variants,'**Teach.**','**Twist.**','**Mastery.**','**Return.**']
      .every(token => chamber.includes(token)), 'Chamber mismatch ' + heaven);
  }
  const endings = Object.values(cases.endings).flat();
  assert.equal(new Set(endings).size,7);
  assert.equal(endings.length,7);
  for(const key of endings) assert(story.includes('`' + key + '`'), 'Unknown ending ' + key);
  assert(cases.crownCases.length >= 11);
  for(const c of cases.crownCases) {
    const input = {...cases.crownBase,...c.change};
    if(c.illegal){assert.throws(()=>runCrown(input),RangeError,c.id); continue;}
    const result = runCrown(input);
    verifyFields(result,c.expect,c.id);
    for(const [turn,expect] of Object.entries(c.at ?? {})) verifyFields(result.history[Number(turn)-1],expect,c.id + ' season ' + turn);
  }
  if(release) {
    const open = phases.filter(p => p.state !== 'done');
    assert(!open.length, 'Release pending. Open prompts ' + open.map(p => p.id).join(', '));
    const builds = records.map(key => {
      const file = 'evidence/' + key + '.md';
      assert(isFile(file), 'Missing ' + file);
      const match = /^Build: ([\w.-]+)\nVerdict: pass\n([\s\S]+)$/.exec(read(file));
      assert(match && match[2].trim() && !/^(unknown|pending|todo|tbd)$/i.test(match[1]), 'Incomplete ' + file);
      return match[1];
    });
    assert.equal(new Set(builds).size,1,'Different release builds');
    assert.notEqual(read('evidence/visual-a.md').trim(),read('evidence/visual-b.md').trim(),'Duplicated visual review');
  }
  return phases;
}
export function nextPhase(phases) {
  return phases.find(p => ['todo','doing'].includes(p.state)) ?? phases.find(p => p.state === 'waiting');
}
function main(args) {
  const [cmd,id] = args;
  if(![undefined,'--show','--next','--release','--check'].includes(cmd) ||
     (cmd === '--show' ? (!ids.includes(id) || args.length !== 2) : args.length > 1)) {
    throw Error('Use no arguments, --next, --show 01..24, --check or --release');
  }
  const phases = checkKit(root,cmd==='--release');
  if(cmd==='--next'||cmd==='--show'){
    const p = cmd==='--next' ? nextPhase(phases) : phases.find(x => x.id===id);
    if(!p) return console.log('All rows marked done. Check the game and run --release.');
    console.log('prompts/'+p.file+' ['+p.state+'] '+p.note+'\n\n'+p.content);
  } else if(cmd==='--check'||cmd==='--release'){
    console.log(cmd==='--check' ? 'Kit OK. 24 briefs, ledger, links, 7 laws, 7 endings and Crown fixtures verified.' :
      'Release records present for one build. Verify the referenced evidence and actual game independently.');
  } else {
    for(const p of phases)console.log(p.state.padEnd(8),p.file,p.state==='waiting'?p.note:'');
    console.log('Open:',phases.filter(p => p.state!=='done').length);
  }
}
if(process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href){
  try { main(process.argv.slice(2)); } catch(err) { console.error(err.message); process.exitCode=1; }
}
