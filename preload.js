'use strict';
const {contextBridge,ipcRenderer}=require('electron');
contextBridge.exposeInMainWorld('zeUpdates',{
 get:()=>ipcRenderer.invoke('ze:update:get'),check:()=>ipcRenderer.invoke('ze:update:check'),download:()=>ipcRenderer.invoke('ze:update:download'),install:()=>ipcRenderer.invoke('ze:update:install'),
 onState:fn=>{if(typeof fn!=='function')return;ipcRenderer.on('ze:update:state',(_e,s)=>fn(s));}
});
