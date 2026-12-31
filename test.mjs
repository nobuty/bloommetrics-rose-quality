import assert from 'node:assert/strict';
import {seed,mean,pass,validBatch,issues,select,summarize,groups,recurring,overdue,csv} from './model.mjs';
const {batches,claims}=seed();const m=summarize(batches);
assert.equal(batches.length,54);assert.equal(new Set(batches.map(b=>b.id)).size,54);assert(batches.every(validBatch));
assert.equal(m.n,324);assert.equal(m.avg,mean(batches.flatMap(b=>b.samples)));assert.equal(m.pass,100*batches.flatMap(b=>b.samples).filter(n=>n>=10).length/m.n);
assert(m.flagged>0);assert.equal(m.free,m.available-m.reserved);assert.equal(summarize([]).avg,null);
const rows=select(batches,{week:'2026-12-21',farm:'Lakeview',variety:'Crimson Vale'});assert.equal(rows.length,2);assert.equal(recurring(rows).length,1);assert.equal(recurring(batches).length>=1,true);assert.equal(groups(batches,'variety').reduce((s,g)=>s+g.n,0),m.n);
assert(!validBatch({...batches[0],reserved:batches[0].available+1}));assert(!validBatch({...batches[0],samples:[0,3]}));assert.equal(claims.filter(overdue).length,1);assert.equal(issues({...batches[0],samples:[8,9]}).includes('Vase life below target'),true);
const exported=csv([{name:'=2+3',note:'"a"'}],[['name'],['note']]);assert(exported.includes("'=2+3"));assert(exported.includes('"""a"""'));
assert.equal(csv(rows,[['id']]).split('\r\n').length,3);
console.log(JSON.stringify({tests:'17 checks passed',baseline:m,recurring:recurring(batches),filtered:summarize(rows),claimOverdue:claims.filter(overdue).length},null,2))
