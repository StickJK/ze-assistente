'use strict';
const test=require('node:test'),assert=require('node:assert/strict'),r=require('../public/recall');
const chats=[
 {id:'company',title:'Cadastro de loja',messages:[{role:'user',content:'Minha gráfica se chama Oficina Azul.'},{role:'assistant',content:'Vamos organizar os pedidos.'}]},
 {id:'project',title:'Treinos',messages:[{role:'user',content:'Criei um aplicativo chamado Horizonte.'},{role:'assistant',content:'A próxima etapa é registrar os exercícios.'}]},
 {id:'number',title:'Memorização',messages:[{role:'user',content:'decore o número 2356'},{role:'assistant',content:'Pronto, 2356.'}]},
 {id:'current',title:'Atual',messages:[{role:'user',content:'Não use esta conversa na busca.'}]}
];
test('aliases recover user facts without exact vocabulary',()=>{const p=r.candidatePool({},chats,'current','Qual o nome da minha empresa?');assert.ok(r.pick(p).some(c=>c.id==='company'&&c.text.includes('Oficina Azul')));assert.ok(p.candidates.every(c=>c.id!=='current'));});
test('existing chats and number regression',()=>{const p=r.candidatePool({},chats,'current','qual foi o número que eu mandei você decorar na outra conversa?');assert.ok(r.pick(p).some(c=>c.role==='user'&&c.text.includes('2356')));});
test('broad recent conversation recall',()=>{const p=r.candidatePool({},chats,'current','O que conversamos na última conversa?');assert.equal(p.recent,true);assert.equal(r.pick(p)[0].id,'company');});
test('semantic selector can choose candidate even without word overlap',()=>{const p=r.candidatePool({},chats,'current','O que conversamos anteriormente sobre alimentação?');const ix=p.candidates.findIndex(c=>c.id==='project');assert.ok(ix>=0);assert.equal(r.pick(p,[ix])[0].id,'project');assert.equal(r.pick(p,[999,-1,NaN]).length,0);assert.ok(r.modelCatalog(p).length<=24);});
test('unrelated queries do not pull random history',()=>{assert.deepEqual(r.candidatePool({},chats,'current','Qual é a capital da França?').candidates,[]);});
test('memory/history disabled and deleted chats',()=>{for(const config of [{enabled:false},{history:false}])assert.deepEqual(r.candidatePool(config,chats,'current','Qual o nome da minha empresa?').candidates,[]);assert.ok(r.candidatePool({},chats.filter(c=>c.id!=='company'),'current','Qual o nome da minha empresa?').candidates.every(c=>c.id!=='company'));});
test('long message is searched beyond the beginning',()=>{const p=r.candidatePool({},[{id:'long',title:'Notas',messages:[{role:'user',content:'texto genérico '.repeat(220)+'Meu orçamento do telhado é 4300 reais.'}]}],'current','Qual o orçamento do telhado?');assert.ok(r.pick(p).some(c=>c.text.includes('4300')));});
test('nearby messages and unique source references',()=>{const p=r.candidatePool({},chats,'current','Qual o nome da minha empresa?');const picked=r.pick(p);assert.ok(picked.some(c=>c.nearby.length));const refs=r.sourceRefs([...picked,...picked]);assert.equal(refs.length,new Set(picked.map(c=>c.id)).size);assert.ok(refs.every(x=>typeof x.title==='string'));});
test('follow-up uses recent user subject',()=>{const p=r.candidatePool({},chats,'current','E qual era o nome dele?',[{role:'user',content:'Sobre meu aplicativo de treino'}]);assert.ok(r.pick(p).some(c=>c.id==='project'));});
test('untrusted pool bounded',()=>{const p=r.normalizePool({candidates:Array.from({length:40},()=>({id:'x',role:'user',text:'x'.repeat(5000),nearby:[{role:'assistant',text:'y'.repeat(900)}]}))});assert.equal(p.candidates.length,24);assert.equal(p.candidates[0].text.length,650);assert.equal(p.candidates[0].nearby[0].text.length,240);});
