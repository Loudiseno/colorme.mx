// Portadas: node portada.js -> portada-zorro.png, portada-perro.png, portada-gallo.png
const{chromium}=require('playwright'),fs=require('fs');(async()=>{const b=await chromium.launch({args:['--allow-file-access-from-files','--disable-web-security']});
await Promise.all(['zorro','perro','gallo'].map(async n=>{const p=await b.newPage();p.on('pageerror',e=>console.log('ERR',e.message));
await p.goto('file://'+__dirname+'/index.html?z=2');await p.evaluate(()=>window.ready.then(()=>1));
const d=await p.evaluate(n=>{const S=SC[SC.length-1];S[1]=['¿A ti también','te cambió','*2026?*'];
const zoom=(s,f)=>{A.save();A.translate(540,YB);A.scale(s,s);A.translate(-540,-YB);f();A.restore()};
const D={zorro(){A.save();A.translate(0,24);const o=HD.zorro;HD.zorro=()=>{o(1,0);[-1,1].forEach(m=>{F(E(m*72,-260,20),K,null);F(E(m*72-7,-268,7),WH,null);cachete(m*98,-186,20)});mir(()=>L('M-4-20Q-34-18-50-48',8))};N.zorro(0);HD.zorro=o;A.restore()},
 perro(){zoom(1.1,()=>N.perro(1.38))},
 gallo(){halo(540,760,430,420,5,1,300);zoom(1.14,()=>N.gallo(1.6))}};
S[2]=D[n];const o=text;text=(l,t,q)=>o(l,t,{h:84,lh:122,cy:1464});draw(618);return document.getElementById('c').toDataURL('image/png')},n);
fs.writeFileSync(`portada-${n}.png`,Buffer.from(d.split(',')[1],'base64'))}));await b.close()})()
