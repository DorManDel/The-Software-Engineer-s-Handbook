import test from 'node:test';
import assert from 'node:assert/strict';
import {points,inspect,canonical,bestAngle,xor,lift} from '../labs/svm/engine.mjs';
test('max margin geometry and canonical values',()=>{const m=inspect(points,bestAngle);assert.equal(m.valid,true);assert.equal(m.gap,2);assert.equal(m.minDist,1);assert.deepEqual(m.supports,['A','B','C']);const c=canonical(m);assert.equal(c.w[0],0);assert.equal(c.w[1],-1);assert.equal(c.b,2);assert.deepEqual(points.map(p=>c.w[0]*p.x+c.w[1]*p.y+c.b),[1,1,-1,-2]);});
test('tilt reduces margin and shifting can misclassify',()=>{assert.ok(inspect(points,-68).minDist<1);assert.equal(inspect(points,-90,1.5).valid,false);assert.equal(inspect(points,-90,0).valid,true);});
test('angle sweep cannot exceed known optimal margin',()=>{for(let a=-180;a<=0;a++)assert.ok(inspect(points,a).gap<=2+1e-9);});
test('XOR lift yields correct signs',()=>assert.deepEqual(xor.map(p=>Math.sign(lift(p).z)),xor.map(p=>p.label)));
test('bad input rejected',()=>assert.throws(()=>inspect([],0)));
