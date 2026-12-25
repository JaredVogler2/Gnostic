import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { checkKit, nextPhase } from './program.mjs';
import { census, runCrown } from './crowns-oracle.mjs';

const root = fileURLToPath(new URL('../',import.meta.url));
const cases = JSON.parse(fs.readFileSync(join(root,'design/cases.json'),'utf8'));
const fixture = overrides => runCrown({...cases.crownBase,...overrides});

function sandbox(t){
  const temp = fs.mkdtempSync(join(os.tmpdir(),'kingdom-brief-'));
  t.after(()=>fs.rmSync(temp,{recursive:true,force:true}));
  for (const p of ['AGENTS.md','START_HERE.md','README.md','BRIEF_REVIEW.md','design','prompts','tools/crowns-oracle.mjs']) {
    fs.cpSync(join(root,p),join(temp,p),{recursive:true});
  }
  const write = (file,data)=>fs.writeFileSync(join(temp,file),data);
  const rows = Array.from({length:24},(_,i)=>String(i+1).padStart(2,'0'));
  const ledger = fn=>write('PROGRESS.md', rows.map((id,i)=>'| '+id+' | '+fn(id,i)+' | details |').join('\n'));
  ledger(()=>'todo | -');
  fs.mkdirSync(join(temp,'evidence'));
  return {temp,ledger,write};
}
test('real pack passes editorial validation',()=>{
  const phases = checkKit();
  assert.equal(phases.length,24);
  assert.deepEqual(cases.signal.firstMasks,[1,2,3,4,5,6,7]);
  assert.deepEqual(cases.signal.maraAfterBlackout,cases.signal.firstMasks.map(mask=>mask===5?2:5));
});
test('fresh build and waiting state are distinct from a release',t=>{
  const {temp,write,ledger}=sandbox(t);
  assert.equal(nextPhase(checkKit(temp)).id,'01');
  assert.throws(()=>checkKit(temp,true),/Release pending/);
  write('evidence/01.md','Waiting on a real device.');
  ledger((id,i)=>i===0?'waiting | evidence/01.md':'todo | -');
  assert.equal(nextPhase(checkKit(temp)).id,'02');
  ledger((id,i)=>i===0?'waiting | evidence/01.md':'done | evidence/01.md');
  assert.equal(nextPhase(checkKit(temp)).id,'01');
});
test('broken links, missing prompts, missing evidence and corrupted cases fail',t=>{
  const {temp,write,ledger}=sandbox(t);
  ledger(()=>'done | evidence/absent.md');
  assert.throws(()=>checkKit(temp),/Missing evidence/);
  ledger(()=>'todo | -');
  write('design/cases.json',JSON.stringify({...cases,endings:{stay:['one']}}));
  assert.throws(()=>checkKit(temp));
  write('design/cases.json',JSON.stringify(cases));
  write('README.md','[bad](lost.md)');
  assert.throws(()=>checkKit(temp),/Broken link/);
  write('README.md','temporary test');
  fs.unlinkSync(join(temp,'prompts/07-winter-model.md'));
  assert.throws(()=>checkKit(temp),/Expected exactly/);
});
test('release checks statuses, index existence, verdicts, build identity and distinct visual reports',t=>{
  const {temp,write,ledger}=sandbox(t);
  write('evidence/check.md','Synthetic test record only');
  ledger(()=>'done | evidence/check.md');
  assert.throws(()=>checkKit(temp,true),/Missing evidence/);
  const report=(key,id='test-A',status='pass',body=key)=>write('evidence/'+key+'.md','Build: '+id+'\nVerdict: '+status+'\n'+body);
  for (const key of ['campaign','phone','players','visual-a','visual-b','release']) report(key);
  report('phone','test-A','pending');
  assert.throws(()=>checkKit(temp,true),/Incomplete/);
  report('phone','test-B');
  assert.throws(()=>checkKit(temp,true),/Different release/);
  report('phone');
  report('visual-b','test-A','pass','visual-a');
  assert.throws(()=>checkKit(temp,true),/Duplicated/);
  report('visual-b');
  assert.equal(nextPhase(checkKit(temp,true)),undefined);
});
test('the light can change a reply but need not change it',()=>{
  const r=fixture({}), s=fixture({verdict:'return_blow'});
  assert.deepEqual(r.history.slice(0,5),s.history.slice(0,5));
  assert.equal(r.history[4].gates[1],'S');
  assert.equal(r.history[4].reports[0],'H');
  assert.equal(r.history[5].verification.verified,'S');
  assert.notEqual(r.opponent,s.opponent);
  assert.equal(fixture({orders:'SSSSSSSS'}).opponent,fixture({orders:'SSSSSSSS',verdict:'return_blow'}).opponent);
  assert.throws(()=>fixture({orders:'PSSPSSSS'}),RangeError);
  assert.throws(()=>fixture({scarcity:'invalid'}),RangeError);
});
test('all law sets admit a legal route through the economy, with honest accounts',()=>{
  for(let mask=0;mask<128;mask++){
    const variant=Object.fromEntries(cases.laws.map(({field,variants},i)=>[field,variants[(mask>>i)&1]]));
    for (const scarcity of ['lean','plenty']){
      const r=fixture({...variant,scarcity,extraMinute:variant.dusk==='held_dusk',orders:'SSSSSSSS'});
      assert.equal(r.history.length,8);
      r.history.forEach((s,i)=>{
        assert.equal(s.opening+s.produced,s.served+s.closing);
        if (i) assert.equal(s.opening,r.history[i-1].closing);
        assert.equal(s.served+s.unmet[0]+s.unmet[1],s.demand[0]+s.demand[1]);
        assert(s.stock.every(q=>q>=0) && s.reserve>=0);
      });
    }
  }
});
test('exhaustive economic census matches the written reference',()=>{
  assert.deepEqual(census(),cases.census);
});
