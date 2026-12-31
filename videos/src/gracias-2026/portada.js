const{chromium}=require('playwright'),fs=require('fs');(async()=>{const b=await chromium.launch({args:['--allow-file-access-from-files','--disable-web-security']});const p=await b.newPage();p.on('pageerror',e=>console.log('ERR',e.message));
await p.goto('file://'+__dirname+'/index.html?z=2');await p.evaluate(()=>window.ready.then(()=>1));
const d=await p.evaluate(()=>{const S=SC[SC.length-1];S[1]=['¿A ti también','te cambió','*2026?*'];
S[2]=t=>{halo(540,760,400,400,3,t,520);
 [[120,420,30,0],[950,380,34,1],[210,300,24,2],[80,830,24,0],[1000,850,26,1],[330,400,20,1],[745,330,22,0]].forEach(([x,y,q,k])=>at(x,y,()=>k==0?F(star(q),YE,K,6):F(heart(q),k==1?CO:CY2,K,6),1,(x%7-3)*.08));
 at(540,945,()=>{cuerpo(WH,pZig(CY2,60,18),.98,{sin:1});tortuga(CO,80);
  const R=CO,c=CY;mir(m=>[-.95,-.42,.1].forEach((q,k)=>at(150,-222+k*26,()=>{for(let j=0;j<6;j++){L(`M${34+j*22} 0L${50+j*24} ${-46+j*4}`,10,R);L(`M${34+j*22} 0L${50+j*24} ${46-j*4}`,10,R)}F('M-10-22C50-34 130-26 184 0C130 26 50 34-10 22Z',R,K,9)},1,q)));
  F('M0-346C116-346 202-280 206-184C206-78 116-18 0-16C-116-18-206-78-206-184C-202-280-116-346 0-346Z',c,K,11);
  [-1,1].forEach(m=>{F(E(m*104,-206,40),K,null);F(E(m*104-13,-221,14),WH,null);F(E(m*104+13,-192,7),WH,null);L(`M${m*104-26} -272Q${m*104} -290 ${m*104+26} -272`,8);cachete(m*150,-142,28)});
  F('M-62-142Q0-124 62-142C58-74 30-52 0-52C-30-52-58-74-62-142Z',K,K,8);F('M-34-78Q0-104 34-78Q18-58 0-58Q-18-58-34-78Z',CO,null);mir(()=>L('M16-172L18-165',8));
  at(-6,-338,()=>gorrito(0,0,YE,-.06,1.25));
  at(0,136,()=>{for(let i=0;i<16;i++)at(0,0,()=>L('M0-92L0-118',9,YE),1,i*T/16+.2);F(heart(76),CO,K,11);L('M-52-10Q-54-34-36-42',8,WH)});
  mir(()=>{F('M-232 130C-262 210-236 318-190 324C-136 326-100 280-62 236L-96 178C-122 210-150 236-166 224Z',WH,K,10,pZig(CY2,60,18));F('M-100 186C-92 150-46 142-34 168C-24 198-42 236-72 238C-96 236-108 212-100 186Z',c,K,9)});
 },1.24)};
const o=text;text=(l,t,q)=>o(l,t,{h:84,lh:122,cy:1464});draw(618);return document.getElementById('c').toDataURL('image/png')});
fs.writeFileSync('portada.png',Buffer.from(d.split(',')[1],'base64'));await b.close()})()
