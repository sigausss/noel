import test from 'node:test';
import assert from 'node:assert/strict';
import {coverPoint,nextMood,scores,smooth} from '../app/logic.mjs';
test('cover reproduces a cropped portrait viewport',()=>{
 assert.deepEqual(coverPoint({x:.5,y:.5},400,600,1280,720),{x:200,y:300});
 assert.ok(coverPoint({x:0,y:.5},400,600,1280,720).x<0);
});
test('hysteresis prevents mode flicker and grumpy has precedence',()=>{
 assert.equal(nextMood('neutre',.5,0,50),'noel');
 assert.equal(nextMood('noel',.32,0,50),'noel');
 assert.equal(nextMood('noel',.29,0,50),'neutre');
 assert.equal(nextMood('noel',.9,.9,50),'grincheux');
 assert.equal(nextMood('grincheux',.9,.58,50),'grincheux');
 assert.equal(nextMood('grincheux',.9,0,50),'noel');
});
test('smoothing is stable across frame rates',()=>{
 const one=smooth(0,1,.1),two=smooth(smooth(0,1,.05),1,.05);
 assert.ok(Math.abs(one-two)<1e-12);
});
test('missing scores default to neutral',()=>assert.deepEqual(scores({}),{smile:0,frown:0}));

test('ordinary frown scores do not trigger grumpy at default sensitivity',()=>{ assert.equal(nextMood('neutre',0,.6,50),'neutre'); assert.equal(nextMood('neutre',0,.8,50),'grincheux'); });
