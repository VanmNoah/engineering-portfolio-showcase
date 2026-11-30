import test from 'node:test';
import assert from 'node:assert/strict';
import {trace} from '../src/trace.mjs';

test('straight paths retain both endpoints',()=>{
 assert.equal(trace([{x:0,y:0},{x:20,y:0}]),'M0.000 0.000 L20.000 0.000');
});
test('orthogonal corners use equal chamfer setbacks',()=>{
 assert.equal(trace([{x:0,y:0},{x:30,y:0},{x:30,y:30}]),'M0.000 0.000 L21.000 0.000 L30.000 9.000 L30.000 30.000');
});
test('short segments limit the chamfer to available space',()=>{
 assert.equal(trace([{x:0,y:0},{x:5,y:0},{x:5,y:10}]),'M0.000 0.000 L3.400 0.000 L5.000 1.600 L5.000 10.000');
});
test('repeated adjacent points do not produce invalid coordinates',()=>{
 const path=trace([{x:0,y:0},{x:0,y:0},{x:10,y:0}]);
 assert.equal(path,'M0.000 0.000 L0.000 0.000 L10.000 0.000');
 assert.doesNotMatch(path,/NaN|Infinity/);
});
test('multiple corners preserve endpoints and input coordinates',()=>{
 const points=[{x:10,y:10},{x:40,y:10},{x:40,y:50},{x:70,y:50}];
 const before=JSON.stringify(points);
 const path=trace(points);
 assert.equal(path,'M10.000 10.000 L31.000 10.000 L40.000 19.000 L40.000 41.000 L49.000 50.000 L70.000 50.000');
 assert.equal(JSON.stringify(points),before);
 assert.equal(trace(points),path);
});
