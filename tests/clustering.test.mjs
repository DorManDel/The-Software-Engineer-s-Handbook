import test from 'node:test';
import assert from 'node:assert/strict';
import {dataset,dbscan,hac,bisect,buckshot} from '../labs/clustering/engine.mjs';
test('DBSCAN worked example, provisional noise reclassified',()=>{
 const trace=dbscan(dataset('small'),1,4),last=trace.at(-1);
 assert.equal(trace[1].labels[0],-1);
 assert.deepEqual(last.labels,[1,1,1,1,1,2,2,2,2,-1]);
 assert.equal(last.types[0],'border');
 assert.equal(last.types.filter(t=>t==='core').length,8);
 assert.equal(last.visited.length,10);
});
test('DBSCAN includes self and points exactly at epsilon',()=>{
 const P=[{id:'A',x:0,y:0},{id:'B',x:1,y:0},{id:'C',x:2,y:0}];
 assert.deepEqual(dbscan(P,1,2).at(-1).labels,[1,1,1]);
 assert.deepEqual(dbscan(P,.5,2).at(-1).labels,[-1,-1,-1]);
 assert.deepEqual(dbscan(P,.5,1).at(-1).labels,[1,2,3]);
});
test('HAC all three linkages produce target partition',()=>{
 const P=dataset('small');
 for(const method of ['single','complete','average']){
 const s=[];const g=hac(P,P.map((_,i)=>i),3,method,s);
 assert.equal(g.length,3);assert.equal(new Set(g.flat()).size,P.length);
 assert.equal(new Set(s.at(-1).labels).size,3);
 }
});
test('Bisecting and Buckshot deterministic traces',()=>{
 const P=dataset('small');
 assert.equal(new Set(bisect(P,3).at(-1).labels).size,3);
 const a=buckshot(P,3,42),b=buckshot(P,3,42);
 assert.deepEqual(a,b);assert.ok(a.at(-1).labels.every(n=>n!==null));
});
test('All UI parameter combinations yield finite steps and complete final DBSCAN labels',()=>{
 for(const kind of ['small','moons']){
 const P=dataset(kind);
 for(const eps of [.1,1,3])for(const min of [1,4,8])assert.ok(dbscan(P,eps,min).at(-1).labels.every(Number.isInteger));
 for(const k of [2,3,4,5]){
 assert.equal(new Set(bisect(P,k).at(-1).labels).size,k);
 for(const seed of [42,1,101]){
 const s=buckshot(P,k,seed);assert.ok(s.length>1);assert.equal(s.at(-1).labels.length,P.length);
 }
 }
 }
});
