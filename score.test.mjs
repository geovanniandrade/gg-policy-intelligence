import test from 'node:test';import assert from 'node:assert/strict';import {score,average,defaults,addMonths} from './score.mjs';
const p={type:'politica',status:'Publicada',coverage:100,quality:100,date:'2025-01-01',trigger:false};
test('dentro do prazo',()=>assert.equal(score(p,defaults,new Date('2025-12-01')).value,100));
test('decaimento',()=>assert.equal(score(p,defaults,new Date('2026-04-01')).value,91));
test('piso e sem data',()=>{assert.equal(score(p,defaults,new Date('2030-01-01')).value,50);assert.equal(score({...p,date:''}).value,50)});
test('teto',()=>assert.equal(score({...p,trigger:true},defaults,new Date('2025-12-01')).value,60));
test('inexistente na média',()=>assert.equal(average([p,{...p,status:'Inexistente'}],defaults,new Date('2025-12-01')),50));
test('fim do mês',()=>assert.equal(addMonths(new Date('2025-01-31'),1).toISOString().slice(0,10),'2025-02-28'));