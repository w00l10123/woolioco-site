import {spawn} from 'node:child_process'; import {writeFileSync} from 'node:fs';
// Checks the page in headless Chrome at 390 and 1440 px, with and without reduced motion.
// Usage: node tools/check.mjs [folder or URL]   (default: this repo). Screenshots go to a temp folder.
import {mkdtempSync} from 'node:fs'; import {tmpdir} from 'node:os'; import {join} from 'node:path';
const T=mkdtempSync(join(tmpdir(),'site-check-')), D=(process.argv[2]??join(import.meta.dirname,'..')).replaceAll('\\','/'); const Z=ms=>new Promise(r=>setTimeout(r,ms));
const ch=spawn('C:/Program Files/Google/Chrome/Application/chrome.exe',['--headless=new','--remote-debugging-port=0','--user-data-dir='+T+'/cdp'+process.pid,'--allow-file-access-from-files','about:blank'],{stdio:['ignore','ignore','pipe']});
const url=await new Promise(r=>{let b='';ch.stderr.on('data',d=>{b+=d;const m=b.match(/ws:\/\/\S+/);if(m)r(m[0])})});
const ws=new WebSocket(url); await new Promise(r=>ws.onopen=r); let id=0; const p={},log={};
ws.onmessage=e=>{const m=JSON.parse(e.data);if(m.id)p[m.id]?.(m.result??m);else if(['Runtime.exceptionThrown','Network.loadingFailed'].includes(m.method))(log[m.sessionId]??=[]).push(JSON.stringify(m.params).slice(0,200));else if(m.method=='Network.requestWillBeSent'&&!/^(file|data)/.test(m.params.request.url))(log[m.sessionId]??=[]).push('external '+m.params.request.url)};
const send=(method,params={},sessionId)=>new Promise(r=>{p[++id]=r;ws.send(JSON.stringify({id,method,params,sessionId}))});
await Promise.all([[390,'no-preference'],[1440,'no-preference'],[390,'reduce'],[1440,'reduce']].map(async([w,mo])=>{
 const {targetId}=await send('Target.createTarget',{url:'about:blank',newWindow:true}); const {sessionId:s}=await send('Target.attachToTarget',{targetId,flatten:true});
 const ev=async e=>{const r=await send('Runtime.evaluate',{expression:e,awaitPromise:true,returnByValue:true},s);return r.result?.value??JSON.stringify(r)};
 await send('Runtime.enable',{},s);await send('Network.enable',{},s);
 await send('Emulation.setDeviceMetricsOverride',{width:w,height:900,deviceScaleFactor:1,mobile:w<500},s);await send('Emulation.setEmulatedMedia',{features:[{name:'prefers-reduced-motion',value:mo}]},s);
 await send('Page.navigate',{url:D.startsWith('http')?D:`file:///${D}/index.html`},s);await Z(3000);
 console.log(w,mo,await ev(`(async()=>{document.documentElement.style.scrollBehavior='auto';for(let y=0;y<document.body.scrollHeight;y+=250){scrollTo(0,y);await new Promise(r=>setTimeout(r,90))}await new Promise(r=>setTimeout(r,2600));const q=s=>[...document.querySelectorAll(s)];
 const hid=q('main *,#contact *,footer *').filter(e=>!e.closest('details')&&getComputedStyle(e).opacity<1).length;const cut=q('main *,#contact *,footer *,header *').filter(e=>{const r=e.getBoundingClientRect();return r.width&&!e.closest('.ph')&&(r.right>innerWidth+1||r.left<-1)}).length;
 return JSON.stringify({mo:document.documentElement.className,overflow:document.documentElement.scrollWidth-document.documentElement.clientWidth,cut,hid,clipped:q('.ph').filter(e=>!['none','inset(0px)'].includes(getComputedStyle(e).clipPath)).length,broken:q('img').filter(i=>!i.complete||!i.naturalWidth).length,deadAnchors:q('a[href^="#"]').filter(a=>!document.querySelector(a.getAttribute('href'))).length,font:document.fonts.check('500 20px Geist')&&[...document.fonts].map(f=>f.status).join(),counts:q('[data-to]').map(e=>e.textContent)})})()`));
 await ev(`scrollTo(0,0)`);await Z(400);
 if(mo=='no-preference'){const H=await ev('document.documentElement.scrollHeight');const r=await send('Page.captureScreenshot',{format:'png',captureBeyondViewport:true,clip:{x:0,y:0,width:w,height:H,scale:1}},s);writeFileSync(`${T}/full_${w}.png`,Buffer.from(r.data,'base64'));
  const r2=await send('Page.captureScreenshot',{format:'png'},s);writeFileSync(`${T}/top_${w}.png`,Buffer.from(r2.data,'base64'))}
 console.log('  log',log[s]??'clean');
}));console.log('screenshots:',T);ch.kill();process.exit(0);
