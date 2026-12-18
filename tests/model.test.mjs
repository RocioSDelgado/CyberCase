import test from 'node:test';
import assert from 'node:assert/strict';
import {total,ending,cases} from '../src/model.ts';
test('Siete decisiones con pruebas y opciones existentes',()=>{assert.equal(cases.length,7);for(const c of cases){assert(c.files[c.key]);assert(c.choices[c.correct])}});
const log=cases.map(c=>({file:c.key,action:c.correct,hint:false}));
test('Pistas y puntuación',()=>{assert.equal(total(log),70);assert.equal(total(log.map(d=>({...d,hint:true}))),63)});
test('Desenlaces distintos',()=>{
 const fail=log.map(d=>({file:(d.file+1)%3,action:(d.action+1)%3,hint:false}));
 assert.equal(new Set([ending(log),ending(fail),ending([...log.slice(0,6),fail[6]])]).size,3)
});
