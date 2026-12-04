'use strict';
const test=require('node:test'),assert=require('node:assert/strict'),i=require('../public/intelligence');
const config={memories:[{id:'1',text:'Meu projeto se chama Aurora.'},{id:'2',text:'Gosto de respostas curtas.'}]};
test('explicit commands',()=>{assert.equal(i.explicit('Zé, lembre que meu projeto é Aurora.'),'meu projeto é Aurora.');assert.equal(i.explicit('Qual é meu projeto?'),'');});
test('memory recall and disable',()=>{assert.ok(i.prompt(config,'Qual é meu projeto?').includes('Aurora'));assert.ok(!i.prompt({...config,enabled:false},'Qual é meu projeto?').includes('Aurora'));assert.ok(!i.prompt({memories:[]},'Qual é meu projeto?').includes('Aurora'));});
test('bounds and preferences',()=>{assert.equal(i.normalize({instructions:'a'.repeat(999),length:'bad'}).instructions.length,500);assert.equal(i.normalize({length:'bad'}).length,'normal');assert.ok(i.prompt({style:'direct',length:'short'},'oi').includes('respostas curtas'));});
test('reasoning opt-in',()=>{assert.equal(i.shouldThink({},'Resolva a equação',false),false);assert.equal(i.shouldThink({auto:true},'Resolva a equação',false),true);assert.equal(i.shouldThink({},'Oi',true),true);});
