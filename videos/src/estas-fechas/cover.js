// Portada del reel: node cover.js salida.png  (contenido dentro del recorte 3:4 de la cuadrícula, y 240..1680)
const{chromium}=require('playwright'),fs=require('fs');(async()=>{
const b=await chromium.launch({args:['--allow-file-access-from-files','--disable-web-security']});const p=await b.newPage();p.on('pageerror',e=>console.log('ERR',e.message));
await p.goto('file://'+__dirname+'/index.html');await p.evaluate(()=>window.ready.then(()=>1));
const d=await p.evaluate(()=>{const k=1,t=1.75;for(const c of[I,C,M,TX]){c.setTransform(1,0,0,1,0,0);c.clearRect(0,0,W,H)}
 out.globalAlpha=1;out.filter='none';out.fillStyle='#fff';out.fillRect(0,0,W,H);BD=[];
 at(0,0,1,0,()=>{both(c=>c.translate(0,-60));garl(t)});
 at(540,1500,.92,0,()=>{both(c=>c.translate(-540,-1468));SCN.sola(t)});
 TX.font='500 72px Lora';TX.fillStyle=K;TX.textAlign='left';
 [['Si estas fechas te ','duelen',','],['esto es para ti.','','']].forEach((l,i)=>{const w=TX.measureText(l.join('')).width,x=(W-w)/2,y=405+i*96;TX.fillText(l.join(''),x,y);
  if(l[1]){at(0,0,1,0,()=>{const a=TX.measureText(l[0]).width,ww=TX.measureText(l[1]).width;C.strokeStyle=CY2;C.lineWidth=11;C.lineCap='round';C.beginPath();for(let j=0;j<=60;j++)C.lineTo(x+a-4+(ww+8)*j/60,y+24+5*Math.sin(j/60*ww/16));C.stroke()})}});
 grain(C,'gcol',k);grain(I,'gink',k);out.filter='url(#b1)';out.drawImage(C.canvas,0,0);out.drawImage(I.canvas,0,0);out.filter='none';out.drawImage(TX.canvas,0,0);
 out.drawImage(img.logo,(W-170)/2,1605,170,170*img.logo.height/img.logo.width);return document.getElementById('c').toDataURL('image/png')});
fs.writeFileSync(process.argv[2],Buffer.from(d.split(',')[1],'base64'));await b.close()})()
