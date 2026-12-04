'use strict';
const {app}=require('electron');
const {autoUpdater}=require('electron-updater');
let state={status:'idle',installed:app.getVersion(),version:null,notes:'',percent:null,error:null};
let notify=()=>{}, timer=null, initialized=false, operation=false;
function emit(p){state={...state,...p};notify({...state});}
function notes(value){if(typeof value==='string')return value.slice(0,12000);if(Array.isArray(value))return value.map(v=>`${v.version||''}\n${v.note||''}`).join('\n\n').slice(0,12000);return '';}
function fail(e){emit({status:'error',error:String(e?.message||e).slice(0,600)});}
function info(i){return {version:i.version,notes:notes(i.releaseNotes),error:null,percent:null};}
function init(send){notify=send;if(initialized)return;initialized=true;if(!app.isPackaged||process.platform!=='win32'){emit({status:'unsupported'});return;}
 autoUpdater.autoDownload=false;autoUpdater.autoInstallOnAppQuit=false;autoUpdater.allowPrerelease=false;autoUpdater.allowDowngrade=false;autoUpdater.disableWebInstaller=true;
 autoUpdater.on('error',fail);autoUpdater.on('checking-for-update',()=>emit({status:'checking',error:null}));autoUpdater.on('update-available',i=>emit({...info(i),status:'available'}));autoUpdater.on('update-not-available',()=>emit({status:'current',version:null,notes:'',percent:null,error:null}));autoUpdater.on('download-progress',p=>emit({status:'downloading',percent:Number.isFinite(p.percent)?Math.max(0,Math.min(100,p.percent)):null}));autoUpdater.on('update-downloaded',i=>emit({...info(i),status:'ready',percent:100}));
 setTimeout(()=>void check(),5000);timer=setInterval(()=>void check(),60*60*1000);
}
async function check(){if(!initialized||operation||['unsupported','available','downloading','ready','installing'].includes(state.status))return {...state};operation=true;try{await autoUpdater.checkForUpdates();}catch(e){fail(e);}finally{operation=false;}return {...state};}
async function download(){if(operation||state.status!=='available')return {...state};operation=true;emit({status:'downloading',percent:null,error:null});try{await autoUpdater.downloadUpdate();}catch(e){fail(e);}finally{operation=false;}return {...state};}
function canInstall(){return state.status==='ready'&&!operation;}
function install(){if(!canInstall())return false;emit({status:'installing'});autoUpdater.quitAndInstall(false,true);return true;}
function stop(){if(timer)clearInterval(timer);}
module.exports={init,check,download,canInstall,install,stop,get:()=>({...state})};
