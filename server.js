const http = require('node:http');
const fs = require('node:fs');
const path = require('node:path');
const PORT = 3211, HOST = '127.0.0.1';
const engine = require('./engine');
const intelligence = require('./public/intelligence');
const {OLLAMA, MODEL} = engine;
const publicFiles = {'/':['index.html','text/html; charset=utf-8'],'/style.css':['style.css','text/css; charset=utf-8'],'/app.js':['app.js','text/javascript; charset=utf-8'],'/intelligence.js':['intelligence.js','text/javascript; charset=utf-8'],'/logo.png':['logo.png','image/png']};
let busy = false;
function json(res, status, body) {res.writeHead(status, {'Content-Type':'application/json; charset=utf-8','Cache-Control':'no-store'});res.end(JSON.stringify(body));}
const server = http.createServer(async (req,res)=>{
  const url = req.url;
  if(req.headers.host !== `${HOST}:${PORT}` && req.headers.host !== `localhost:${PORT}`) return json(res,403,{error:'Acesso apenas local.'});
  if(req.headers.origin && ![`http://${HOST}:${PORT}`,`http://localhost:${PORT}`].includes(req.headers.origin)) return json(res,403,{error:'Origem não permitida.'});
  res.setHeader('X-Content-Type-Options','nosniff');
  res.setHeader('Content-Security-Policy',"default-src 'self'; style-src 'self'; script-src 'self'; connect-src 'self'; img-src 'self' data:; frame-ancestors 'none'; base-uri 'none'");
  if(req.method==='GET' && publicFiles[url]) {const [file,type]=publicFiles[url];res.writeHead(200,{'Content-Type':type,'Cache-Control':'no-store'});return fs.createReadStream(path.join(__dirname,'public',file)).pipe(res);}
  if(req.method==='GET' && url==='/api/status') {
    const d=await engine.tags();if(!d)void engine.ensure();return json(res,200,{ready:d?.models?.some(m=>m.name===MODEL || m.model===MODEL)===true,connected:!!d,model:MODEL,startError:engine.getError()});
  }
  if(req.method!=='POST' || url!=='/api/chat') return json(res,404,{error:'Não encontrado.'});
  if(!['same-origin','none',undefined].includes(req.headers['sec-fetch-site'])) return json(res,403,{error:'Origem não permitida.'});
  if(!String(req.headers['content-type']).startsWith('application/json')) return json(res,415,{error:'Formato inválido.'});
  if(busy) return json(res,409,{error:'Já existe uma resposta em andamento. Tente novamente.'});
  const controller=new AbortController();res.on('close',()=>{if(!res.writableEnded) controller.abort();});
  busy=true;
  try {
    let raw='';for await(const part of req){raw+=part;if(raw.length>1000000) {json(res,413,{error:'Mensagem muito grande.'});return;}}
    let body;try{body=JSON.parse(raw);}catch{return json(res,400,{error:'JSON inválido.'});}
    if(!Array.isArray(body.messages)||!body.messages.length||body.messages.length>500||body.messages.some(m=>!m||!['user','assistant'].includes(m.role)||typeof m.content!=='string'||m.content.length>50000)||body.messages.at(-1).role!=='user') return json(res,400,{error:'Histórico inválido.'});
    const config=intelligence.normalize(body.intelligence);const question=body.messages.at(-1).content;const system=intelligence.prompt(config,question,body.past);const think=intelligence.shouldThink(config,question,body.think);const history=[];let budget=10000;for(let i=body.messages.length-1;i>=0;i--){const m=body.messages[i];if(m.content.length>budget){if(!history.length)return json(res,400,{error:'Mensagem excede o limite inicial de 10.000 caracteres.'});break;}history.unshift({role:m.role,content:m.content});budget-=m.content.length;if(i===body.messages.length-1)budget=Math.max(0,budget-system.length);}while(history[0]?.role==='assistant')history.shift();
    const available=await engine.ensure();if(!available)return json(res,503,{error:'Motor local indisponível. Aguarde a inicialização ou confira a instalação do Ollama.'});if(!available.models.some(m=>m.name===MODEL||m.model===MODEL))return json(res,503,{error:'Modelo qwen3.5:4b não encontrado no Ollama.'});if(controller.signal.aborted)return;engine.markUsed();
    const upstream=await fetch(OLLAMA+'/api/chat',{method:'POST',headers:{'Content-Type':'application/json'},signal:controller.signal,body:JSON.stringify({model:MODEL,stream:true,think,keep_alive:'5m',options:{num_ctx:4096,num_predict:think?1800:1000},messages:[{role:'system',content:system},...history]})});
    if(!upstream.ok) return json(res,502,{error:'Ollama: '+(await upstream.text()).slice(0,500)});
    res.writeHead(200,{'Content-Type':'application/x-ndjson; charset=utf-8','Cache-Control':'no-store'});
    for await(const chunk of upstream.body){if(controller.signal.aborted)break; if(!res.write(Buffer.from(chunk))) await new Promise(resolve=>{res.once('drain',resolve);res.once('close',resolve);});}
    res.end();
  }catch(e){if(!controller.signal.aborted){if(!res.headersSent)json(res,502,{error:'Não foi possível comunicar com o Ollama. Confira a instalação do motor local. '+e.message});else {res.write(JSON.stringify({error:e.message})+'\n');res.end();}}}finally{busy=false;}
});
function start(){return new Promise((resolve,reject)=>{server.once('error',reject);server.listen(PORT,HOST,()=>{server.removeListener('error',reject);resolve(`http://${HOST}:${PORT}`);});});}
function stop(){server.close();server.closeAllConnections();}
module.exports={start,stop};
if(require.main===module)start().then(url=>console.log('Zé: '+url)).catch(e=>{console.error(e);process.exit(1);});
