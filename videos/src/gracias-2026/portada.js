const{chromium}=require('playwright'),fs=require('fs');(async()=>{const b=await chromium.launch({args:['--allow-file-access-from-files','--disable-web-security']});const p=await b.newPage();p.on('pageerror',e=>console.log('ERR',e.message));
await p.goto('file://'+__dirname+'/index.html?z=2');await p.evaluate(()=>window.ready.then(()=>1));
const d=await p.evaluate(()=>{SC[SC.length-1][1]=['¿A ti también','te cambió','*2026?*'];const o=text;text=(l,t,q)=>o(l,t,{h:84,lh:122,cy:1464});draw(618);return document.getElementById('c').toDataURL('image/png')});
fs.writeFileSync('portada.png',Buffer.from(d.split(',')[1],'base64'));await b.close()})()
