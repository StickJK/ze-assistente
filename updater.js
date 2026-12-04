'use strict';
const {app,shell}=require('electron');
const {autoUpdater}=require('electron-updater');
let state={status:'idle',installed:app.getVersion(),version:null,notes:'',percent:null,error:null};
let notify=()=>{}, timer=null, initialized=false, operation=false;
const mac=process.platform==='darwin';
const releaseBase='https://github.com/StickJK/ze-assistente/releases/tag/v';
function newer(a,b){if(!/^\d+\.\d+\.\d+$/.test(a)||!/^\d+\.\d+\.\d+$/.test(b))return false;const x=a.split('.').map(Number),y=b.split('.').map(Number);for(let i=0;i<3;i++){if(x[i]!==y[i])return x[i]>y[i];}return false;}
async function checkMac(){emit({status:'checking',error:null,manual:true});const r=await fetch('https://api.github.com/repos/StickJK/ze-assistente/releases/latest',{headers:{Accept:'application/vnd.github+json','User-Agent':'Ze-Desktop'},signal:AbortSignal.timeout(12000),redirect:'error'});if(!r.ok)throw Error('GitHub: HTTP '+r.status);const d=await r.json();const version=typeof d.tag_name==='string'?d.tag_name.replace(/^v/,''):'';if(!newer(version,app.getVersion())||d.draft||d.prerelease){emit({status:'current',version:null,notes:'',percent:null,error:null});return;}const name='Ze-Mac-'+version+'-'+process.arch+'.dmg';if(!Array.isArray(d.assets)||!d.assets.some(a=>a.name===name&&a.state==='uploaded'))throw Error('Instalador para este Mac ainda indisponível.');emit({status:'available',version,notes:notes(d.body),percent:null,error:null,manual:true});}
function emit(p){state={...state,...p};notify({...state});}
function notes(value){if(typeof value==='string')return value.slice(0,12000);if(Array.isArray(value))return value.map(v=>`${v.version||''}\n${v.note||''}`).join('\n\n').slice(0,12000);return '';}
function fail(e){emit({status:'error',error:String(e?.message||e).slice(0,600)});}
function info(i){return {version:i.version,notes:notes(i.releaseNotes),error:null,percent:null};}
function init(send){notify=send;if(initialized)return;initialized=true;if(!app.isPackaged||(!mac&&process.platform!=='win32')){emit({status:'unsupported'});return;}if(mac){emit({manual:true});setTimeout(()=>void check(),5000);timer=setInterval(()=>void check(),60*60*1000);return;}
 autoUpdater.autoDownload=false;autoUpdater.autoInstallOnAppQuit=false;autoUpdater.allowPrerelease=false;autoUpdater.allowDowngrade=false;autoUpdater.disableWebInstaller=true;
 autoUpdater.on('error',fail);autoUpdater.on('checking-for-update',()=>emit({status:'checking',error:null}));autoUpdater.on('update-available',i=>emit({...info(i),status:'available'}));autoUpdater.on('update-not-available',()=>emit({status:'current',version:null,notes:'',percent:null,error:null}));autoUpdater.on('download-progress',p=>emit({status:'downloading',percent:Number.isFinite(p.percent)?Math.max(0,Math.min(100,p.percent)):null}));autoUpdater.on('update-downloaded',i=>emit({...info(i),status:'ready',percent:100}));
 setTimeout(()=>void check(),5000);timer=setInterval(()=>void check(),60*60*1000);
}
async function check(){if(!initialized||operation||['unsupported','available','downloading','ready','installing'].includes(state.status))return {...state};operation=true;try{if(mac)await checkMac();else await autoUpdater.checkForUpdates();}catch(e){fail(e);}finally{operation=false;}return {...state};}
async function download(){if(operation||state.status!=='available')return {...state};operation=true;try{if(mac){if(!/^\d+\.\d+\.\d+$/.test(state.version||''))throw Error('Versão inválida.');await shell.openExternal(releaseBase+state.version);return {...state};}emit({status:'downloading',percent:null,error:null});await autoUpdater.downloadUpdate();}catch(e){fail(e);}finally{operation=false;}return {...state};}
function canInstall(){return !mac&&state.status==='ready'&&!operation;}
function install(){if(!canInstall())return false;emit({status:'installing'});autoUpdater.quitAndInstall(false,true);return true;}
function stop(){if(timer)clearInterval(timer);}
module.exports={init,check,download,canInstall,install,stop,get:()=>({...state})};
