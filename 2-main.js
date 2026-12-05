const {app,BrowserWindow,ipcMain,dialog,session,desktopCapturer}=require('electron');
const path=require('path'),fs=require('fs'),os=require('os'),{spawn}=require('child_process');
let ffmpegPath;try{ffmpegPath=require('ffmpeg-static');if(ffmpegPath.includes('app.asar'))ffmpegPath=ffmpegPath.replace('app.asar','app.asar.unpacked')}catch(e){ffmpegPath='ffmpeg'}
function createWindow(){const w=new BrowserWindow({width:1400,height:900,title:'Moghazy Studio',backgroundColor:'#0f1220',webPreferences:{preload:path.join(__dirname,'preload.js'),contextIsolation:true}});
 w.setMenuBarVisibility(false);w.loadFile(path.join(__dirname,'index.html'))}
ipcMain.handle('to-mp4',async(e,buf)=>{
 const win=BrowserWindow.getFocusedWindow();
 const r=await dialog.showSaveDialog(win,{defaultPath:'video.mp4',filters:[{name:'MP4',extensions:['mp4']}]});
 if(r.canceled)return {canceled:true};
 const tmp=path.join(os.tmpdir(),'katab-'+Date.now()+'.webm');fs.writeFileSync(tmp,Buffer.from(buf));
 return await new Promise(res=>{const p=spawn(ffmpegPath,['-y','-i',tmp,'-c:v','libx264','-preset','medium','-crf','20','-pix_fmt','yuv420p','-c:a','aac','-b:a','192k','-movflags','+faststart',r.filePath]);let err='';
  p.stderr.on('data',d=>err+=d);p.on('error',x=>res({ok:false,error:x.message}));p.on('close',c=>{try{fs.unlinkSync(tmp)}catch(_){}res(c===0?{ok:true,path:r.filePath}:{ok:false,error:err.slice(-300)})})})});
ipcMain.handle('remux',async(e,buf,kind)=>{
 const i=path.join(os.tmpdir(),'katab-in-'+Date.now()+'.webm'),o=path.join(os.tmpdir(),'katab-out-'+Date.now()+(kind=='audio'?'.m4a':'.mp4'));fs.writeFileSync(i,Buffer.from(buf));
 const args=kind=='audio'?['-y','-i',i,'-vn','-c:a','aac','-b:a','192k',o]:['-y','-i',i,'-c:v','libx264','-preset','veryfast','-crf','20','-pix_fmt','yuv420p','-c:a','aac','-b:a','192k','-movflags','+faststart',o];
 return await new Promise(res=>{const p=spawn(ffmpegPath,args);p.on('error',x=>res({ok:false,error:x.message}));p.on('close',c=>{let data;try{if(c===0)data=fs.readFileSync(o)}catch(_){}try{fs.unlinkSync(i);fs.unlinkSync(o)}catch(_){}res(data?{ok:true,data}:{ok:false})})})});
app.whenReady().then(()=>{
 session.defaultSession.setPermissionRequestHandler((wc,perm,cb)=>cb(['media','display-capture'].includes(perm)));
 session.defaultSession.setDisplayMediaRequestHandler((req,cb)=>{desktopCapturer.getSources({types:['screen']}).then(s=>{try{cb({video:s[0],audio:'loopback'})}catch(e){cb({video:s[0]})}})});
 createWindow();try{const {autoUpdater}=require('electron-updater');if(app.isPackaged)autoUpdater.checkForUpdatesAndNotify()}catch(e){}
 app.on('activate',()=>{if(!BrowserWindow.getAllWindows().length)createWindow()})});
app.on('window-all-closed',()=>app.quit());
