// Motor de dibujo con textura de impresión
const Z=+(new URLSearchParams(location.search).get('z')||1),W=1080,H=1920,T=Math.PI*2,YB=1236;
const CY='#9ceeea',CY2='#62dedd',CO='#ff8f7d',YE='#ffd257',K='#0d0d10',WH='#fff';
const mk=()=>{const c=document.createElement('canvas');c.width=W*Z;c.height=H*Z;return c.getContext('2d')};
document.getElementById('c').width=W*Z;document.getElementById('c').height=H*Z;document.querySelectorAll('feTurbulence').forEach(e=>e.setAttribute('baseFrequency',.055/Z));document.querySelectorAll('feDisplacementMap').forEach(e=>e.setAttribute('scale',5*Z));
const out=document.getElementById('c').getContext('2d'),A=mk();
const cl=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),ez=x=>1-Math.pow(1-cl(x),3),io=x=>{x=cl(x);return x*x*(3-2*x)},lp=(a,b,u)=>a+(b-a)*u;
const back=x=>{x=cl(x)-1;return 1+2.3*x*x*x+1.3*x*x};
const rnd=s=>{const x=Math.sin(s*127.1+3.7)*43758.5453;return x-Math.floor(x)};
let KF=0;const img={},cache=new Map,sp=document.createElementNS('http://www.w3.org/2000/svg','path');
// convierte un trazo en segmentos rectos con ligera irregularidad (corte de gubia)
function cut(d){const key=KF+d;let q=cache.get(key);if(q)return q;q=new Path2D;let sd=d.length;
 for(const sub of d.match(/M[^M]*/g)){const z=/Z/i.test(sub);let pts;
  if(!/[CQAchqasSvVhHTt]/.test(sub)&&!/l/.test(sub)){const n=sub.match(/-?\d*\.?\d+/g).map(Number);const v=[];for(let i=0;i<n.length;i+=2)v.push([n[i],n[i+1]]);if(z)v.push(v[0]);pts=[];
   for(let i=0;i<v.length-1;i++){const D=Math.hypot(v[i+1][0]-v[i][0],v[i+1][1]-v[i][1]),m=Math.max(1,Math.round(D/70));for(let j=0;j<m;j++)pts.push([lp(v[i][0],v[i+1][0],j/m),lp(v[i][1],v[i+1][1],j/m)])}if(!z)pts.push(v[v.length-1])}
  else{sp.setAttribute('d',sub);const l=sp.getTotalLength(),n=Math.max(8,Math.round(l/cl(l/22,7,24)));pts=[];for(let i=0;i<(z?n:n+1);i++){const p=sp.getPointAtLength(l*i/n);pts.push([p.x,p.y])}}
  const L=pts.length>1?Math.hypot(pts[1][0]-pts[0][0],pts[1][1]-pts[0][1]):9,j=Math.min(2.4,L*.09);
  pts.forEach((p,i)=>{const x=p[0]+(rnd(i*3.1+sd+KF*17)-.5)*2*j,y=p[1]+(rnd(i*5.7+sd*1.3+KF*29)-.5)*2*j;i?q.lineTo(x,y):q.moveTo(x,y)});if(z)q.closePath();sd+=11}
 if(cache.size>6000)cache.clear();cache.set(key,q);return q}
function F(d,f=K,s=K,w=9,pat){const p=cut(d);A.fillStyle=f;A.fill(p);if(pat){A.save();A.clip(p);pat();A.restore()}if(s&&w){A.strokeStyle=s;A.lineWidth=w;A.lineJoin='round';A.stroke(p)}}
function L(d,w=8,c=K){A.strokeStyle=c;A.lineWidth=w;A.lineCap='butt';A.lineJoin='miter';A.miterLimit=3;A.stroke(cut(d))}
const E=(x,y,a,b=a)=>`M${x-a} ${y}C${x-a} ${y-b*.55} ${x-a*.55} ${y-b} ${x} ${y-b}C${x+a*.55} ${y-b} ${x+a} ${y-b*.55} ${x+a} ${y}C${x+a} ${y+b*.55} ${x+a*.55} ${y+b} ${x} ${y+b}C${x-a*.55} ${y+b} ${x-a} ${y+b*.55} ${x-a} ${y}Z`;
function at(x,y,f,s=1,r=0,sx=1){A.save();A.translate(x,y);A.rotate(r);A.scale(s*sx,s);f();A.restore()}
const mir=f=>{f(1);A.save();A.scale(-1,1);f(-1);A.restore()};
const heart=s=>`M0 ${s}C${-s*1.5} ${-s*.1} ${-s*.95} ${-s*1.05} 0 ${-s*.38}C${s*.95} ${-s*1.05} ${s*1.5} ${-s*.1} 0 ${s}Z`;
const star=(a,b=a*.45,n=5)=>'M'+[...Array(n*2)].map((_,i)=>{const r=i%2?b:a,q=-Math.PI/2+i*Math.PI/n;return`${(Math.cos(q)*r).toFixed(1)} ${(Math.sin(q)*r).toFixed(1)}`}).join('L')+'Z';
// textura de impresión: huecos blancos y falta de tinta
function mkTex(sd){const c=mk(),n=mk(),s=mk();const q=s.createImageData(270,480);let r=sd*9301+7;const R=()=>(r=(r*1103515245+12345)%2147483648)/2147483648;
 for(let i=0;i<270*480;i++){q.data[i*4]=q.data[i*4+1]=q.data[i*4+2]=255;q.data[i*4+3]=R()*34}
 s.putImageData(q,0,0);c.imageSmoothingEnabled=true;c.globalAlpha=.75;c.drawImage(s.canvas,0,0,270,480,0,0,W*Z,H*Z);
 const f=n.createImageData(W*Z,H*Z);for(let i=0;i<W*H*Z*Z;i++){const v=R();f.data[i*4]=f.data[i*4+1]=f.data[i*4+2]=255;f.data[i*4+3]=v>.94?110:v*12}n.putImageData(f,0,0);c.globalAlpha=1;c.drawImage(n.canvas,0,0);
 c.setTransform(Z,0,0,Z,0,0);c.fillStyle=c.strokeStyle='#fff';for(let i=0;i<520;i++){const x=R()*W,y=R()*H,z=1+R()*R()*4.2;c.beginPath();for(let k=0;k<5;k++)c.lineTo(x+Math.cos(k*T/5+R())*z*(.6+R()*.7),y+Math.sin(k*T/5+R())*z*(.6+R()*.7));c.fill()}
 for(let i=0;i<70;i++){const x=R()*W,y=R()*H,a=R()*T;c.lineWidth=1+R()*1.8;c.beginPath();c.moveTo(x,y);c.lineTo(x+Math.cos(a)*(8+R()*22),y+Math.sin(a)*(8+R()*22));c.stroke()}return c.canvas}
const TEX=[1,2,3].map(mkTex);
window.ready=Promise.all([new Promise(r=>{const i=new Image;i.onload=()=>{img.logo=i;r()};i.src='logo.png'}),document.fonts.load('500 60px Lora'),document.fonts.load('600 60px Lora')]);
