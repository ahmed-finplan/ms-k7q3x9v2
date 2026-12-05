const {contextBridge,ipcRenderer}=require('electron');
contextBridge.exposeInMainWorld('desktop',{toMp4:b=>ipcRenderer.invoke('to-mp4',b),remux:(b,k)=>ipcRenderer.invoke('remux',b,k)});
