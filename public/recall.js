'use strict';
(function(root,factory){if(typeof module==='object'&&module.exports)module.exports=factory();else root.ZeRecall=factory();})(globalThis,function factory(){
 const fold=s=>String(s??'').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'');
 const clip=(s,n)=>typeof s==='string'?s.trim().slice(0,n):'';
 const stop=new Set('qual quais foi eram era que como quando onde voce voces para pelo pela pelos pelas por com uma uns umas meu minha meus minhas seu sua seus suas este esta esse essa isso isto aquele aquela aqui ali outra outras outro outros conversa conversas chat chats antes anterior anteriores passado passadas falei disse mandei pedi pedir sobre pode consegue poderia me mim nosso nossa lembro lembra lembre lembrar lembrou memorizar memorize memorizou memoria decore decorar decorou guarde guardar guardou salve salvar salvou agora tambem quero queria apenas gostaria fazer podemos vamos ja nao sim mais muito ainda tem tenho tinha esta estou estamos qual seria quais eram tudo coisa coisas ficou fizemos falando falamos conversamos tratamos discutimos'.split(' '));
 const groups=[
 ['empresa','negocio','grafica','loja','estabelecimento','comercio','firma'],
 ['nome','chama','chamado','chamada','denominacao'],
 ['projeto','sistema','aplicativo','app','programa','software','desenvolvimento'],
 ['versao','atualizacao','release','build'],
 ['valor','preco','custo','orcamento','quantia','pagar','pagamento'],
 ['numero','algarismo','codigo','numeral'],
 ['preferencia','gosto','prefiro','favorito','favorita','preferido','preferida'],
 ['treino','exercicio','academia','musculacao','ficha'],
 ['viagem','destino','ferias','viajar','passeio'],
 ['problema','erro','falha','bug','defeito'],
 ['tarefa','pendencia','etapa','passo','proximo','planejamento'],
 ['computador','pc','notebook','maquina','desktop','hardware'],
 ['objetivo','meta','alvo','pretendo'],
 ['cor','cores','paleta','tonalidade'],
 ['trabalho','emprego','profissao','ocupacao'],
 ['aniversario','nascimento','idade'],
 ['esposa','mulher','companheira','conjuge']
 ];
 const aliases=new Map();groups.forEach((g,i)=>g.forEach(w=>aliases.set(w,'@'+i)));
 function terms(s){const set=new Set();for(let w of fold(s).match(/[a-z0-9]{2,}/g)||[]){if(stop.has(w)||w.length<3&&!/^\d+$/.test(w))continue; if(!aliases.has(w)&&w.endsWith('s')&&w.length>4)w=w.slice(0,-1);if(stop.has(w))continue;set.add(w);if(aliases.has(w))set.add(aliases.get(w));}return set;}
 function intent(q){const s=fold(q);return /\b(outra[s]? conversa[s]?|chat[s]? anterior|conversa[s]? anterior|ultima conversa|ultimo chat|historico|lembra|lembre|recorda|recordar|recupere|ja te (?:falei|disse|contei|pedi)|(?:falei|disse|contei|pedi|combinamos|conversamos|falamos|decidimos|trabalhamos|discutimos) (?:antes|ontem|anteriormente|na|sobre)|o que (?:conversamos|falamos|combinamos|decidimos|fizemos)|onde paramos|retome|continuar de onde|continue de onde|qual era|quais eram)\b/.test(s);}
 function recentIntent(q){return /\b(ultima conversa|ultimo chat|onde paramos|continuar de onde|continue de onde|retome de onde)\b/.test(fold(q));}
 function personal(q){return /\b(meu|minha|meus|minhas|nosso|nossa|eu te|sobre mim)\b/.test(fold(q));}
 function followup(q){return /^(?:e\s+)?(?:qual|quais|quanto|como|onde|quando|por que|o que|me diga)\b/i.test(fold(q))&&/\b(ele|ela|isso|esse|essa|dele|dela|aquele|aquela|nesse|nessa|disso|mais detalhes|tambem)\b/.test(fold(q));}
 function candidatePool(config,chats,activeId,question,current=[]){
  if(config?.enabled===false||config?.history===false||!Array.isArray(chats))return {candidates:[],askModel:false,recent:false};
  const recall=intent(question),recent=recentIntent(question),q=terms(question);
  if(followup(question)&&Array.isArray(current)){const prev=current.filter(m=>m?.role==='user'&&typeof m.content==='string'&&m.content!==question).slice(-2);for(const m of prev)for(const t of terms(m.content.slice(0,450)))q.add(t);}
  if(!q.size&&!recall&&!personal(question))return {candidates:[],askModel:false,recent:false};
  const raw=[];let scanned=0,characters=0;
  const list=chats.filter(c=>c&&c.id!==activeId&&typeof c.id==='string'&&Array.isArray(c.messages)).slice(0,500);
  for(let ci=0;ci<list.length&&scanned<12000&&characters<2400000;ci++){
   const c=list[ci], title=clip(c.title,80)||'Conversa sem título', tterms=terms(title);
   const titleHits=[...q].filter(w=>tterms.has(w)).length;
   const messages=c.messages;
   for(let j=messages.length-1;j>=0&&scanned<12000&&characters<2400000;j--,scanned++){
    const m=messages[j];if(!m||!['user','assistant'].includes(m.role)||m.error||m.pending||m.stopped||typeof m.content!=='string'||!m.content.trim())continue;
    // Each long message is searched in bounded windows, not truncated to its opening.
    const content=m.content.slice(0,20000);characters+=content.length;
    for(let pos=0;pos<content.length;pos+=480){
     const part=content.slice(pos,pos+650).trim();if(!part)continue;
     const ts=terms(part),hits=[...q].filter(w=>ts.has(w));
     const exact=hits.filter(w=>!w.startsWith('@')).length;
     const concept=hits.length-exact;
     const score=exact*5+concept*3+titleHits*2+(m.role==='user'?2:0);
     // Keep recent entries for broad/semantic recall even with zero lexical matches.
     if(!hits.length&&!titleHits&&!(recall||personal(question)))continue;
     const nearby=[];
     for(const k of [j-1,j+1]){
      const n=messages[k];if(n&&n.role!==m.role&&['user','assistant'].includes(n.role)&&!n.error&&!n.pending&&!n.stopped&&typeof n.content==='string')nearby.push({role:n.role,text:clip(n.content,240)});
     }
     raw.push({id:c.id,title,role:m.role,text:part,nearby,score,match:hits.length+titleHits,ci,j,pos});
    }
   }
  }
  raw.sort((a,b)=>b.score-a.score||a.ci-b.ci||b.j-a.j||a.pos-b.pos);
  const selected=[],seen=new Set(),counts=new Map();
  function add(c){if(!c||selected.length>=24)return;const key=c.id+'|'+c.j+'|'+c.pos;if(seen.has(key)||(counts.get(c.id)||0)>=6)return;seen.add(key);counts.set(c.id,(counts.get(c.id)||0)+1);selected.push(c);}
  if(recent){const latest=raw.filter(c=>c.ci===0).sort((a,b)=>b.j-a.j||a.pos-b.pos);latest.slice(0,6).forEach(add);}
  raw.filter(c=>c.match>0).slice(0,18).forEach(add);
  if(recall||personal(question)){const recentRows=[...raw].sort((a,b)=>a.ci-b.ci||b.j-a.j||a.pos-b.pos);const distinct=new Set();for(const c of recentRows){if(!distinct.has(c.id)){distinct.add(c.id);add(c);}}for(const c of recentRows)add(c);}
  const candidates=selected.map(({id,title,role,text,nearby,score,match})=>({id,title,role,text,nearby,score,match}));
  return {candidates,askModel:!recent&&candidates.length>0&&(recall||personal(question)||followup(question))&&(candidates.length>4||candidates[0].match<2),recent};
 }
 function normalizePool(pool){
  if(!pool||!Array.isArray(pool.candidates))return {candidates:[],askModel:false,recent:false};
  return {askModel:pool.askModel===true,recent:pool.recent===true,candidates:pool.candidates.filter(c=>c&&typeof c.id==='string'&&['user','assistant'].includes(c.role)&&typeof c.text==='string'&&c.text.trim()).slice(0,24).map(c=>({id:clip(c.id,100),title:clip(c.title,80),role:c.role,text:clip(c.text,650),nearby:Array.isArray(c.nearby)?c.nearby.filter(n=>n&&['user','assistant'].includes(n.role)&&typeof n.text==='string').slice(0,2).map(n=>({role:n.role,text:clip(n.text,240)})):[],score:Number.isFinite(c.score)?Math.min(500,Math.max(0,c.score)):0,match:Number.isFinite(c.match)?Math.min(100,Math.max(0,c.match)):0}))};
 }
 function pick(pool,indices=null){
  const p=normalizePool(pool),c=p.candidates;
  let chosen;
  if(Array.isArray(indices))chosen=[...new Set(indices.filter(i=>Number.isInteger(i)&&i>=0&&i<c.length))].slice(0,4).map(i=>c[i]);
  else chosen=(p.recent?c:c.filter(x=>x.match>0)).slice(0,4);
  return chosen.map(x=>({id:x.id,title:x.title,role:x.role,text:x.text,nearby:x.nearby}));
 }
 function modelCatalog(pool){return normalizePool(pool).candidates.map((c,i)=>({i,title:c.title.slice(0,60),role:c.role,text:c.text.slice(0,160),neighbor:c.nearby[0]?.text.slice(0,70)||''}));}
 function sourceRefs(evidence){const out=[],seen=new Set();for(const x of evidence){if(x.id&&!seen.has(x.id)){seen.add(x.id);out.push({id:x.id,title:x.title});}}return out;}
 return {terms,intent,personal,candidatePool,normalizePool,pick,modelCatalog,sourceRefs};
});
