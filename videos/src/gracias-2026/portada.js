// Portadas: node portada.js -> portada-jirafas.png
const{chromium}=require('playwright'),fs=require('fs');(async()=>{const b=await chromium.launch({args:['--allow-file-access-from-files','--disable-web-security']});
for(const n of ['jirafas']){const p=await b.newPage();p.on('pageerror',e=>console.log('ERR',e.message));
await p.goto('file://'+__dirname+'/index.html?z=2');await p.evaluate(()=>window.ready.then(()=>1));
const d=await p.evaluate(n=>{const S=SC[SC.length-1];S[1]=['¿A ti también','te cambió','*2026?*'];
const deco=l=>l.forEach(([x,y,q,k])=>at(x,y,()=>k==0?F(star(q),YE,K,6):F(heart(q),k==1?CO:CY2,K,6),1,(x%7-3)*.07));
const D={jirafas(){halo(540,740,440,400,9,1,460);
  A.save();A.translate(540,YB);A.scale(1.22,1.22);A.translate(-540,-YB);const h=halo;halo=()=>{};eval('({'+N.jirafas.toString().replaceAll('300)','288)')+'})').jirafas(1.8);halo=h;A.restore();
  at(540,YB+(520-YB)*1.22+24,()=>{for(let i=0;i<14;i++)at(0,0,()=>L('M0-120L0-146',10,i%2?YE:CO),1,i*T/14+.1);F(heart(108),CO,K,11);L('M-70-14Q-72-46-46-56',9,WH)});
  deco([[540,930,40,2],[470,1050,26,1],[612,1075,30,0],[540,1180,22,1]])}};
S[2]=D[n];const o=text;text=(l,t,q)=>o(l,t,{h:84,lh:122,cy:1464});draw(618);return document.getElementById('c').toDataURL('image/png')},n);
fs.writeFileSync(`portada-${n}.png`,Buffer.from(d.split(',')[1],'base64'));await p.close()}await b.close()})()
