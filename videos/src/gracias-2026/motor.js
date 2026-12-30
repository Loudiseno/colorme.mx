// Motor "grabado": contornos cortados a navaja, textura de impresión y letras propias
const Z=+(new URLSearchParams(location.search).get('z')||1),W=1080,H=1920,T=Math.PI*2,YB=1236;
const CY='#9ceeea',CY2='#62dedd',CO='#ff8f7d',YE='#ffd257',K='#0d0d10',WH='#fff';
const mk=()=>{const c=document.createElement('canvas');c.width=W*Z;c.height=H*Z;return c.getContext('2d')};
document.getElementById('c').width=W*Z;document.getElementById('c').height=H*Z;document.querySelectorAll('feTurbulence').forEach(e=>e.setAttribute('baseFrequency',.055/Z));document.querySelectorAll('feDisplacementMap').forEach(e=>e.setAttribute('scale',7*Z));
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
// estampados (en coordenadas locales)
const X0=-420,X1=420,Y0=-60,Y1=460;
const pLun=(a=K,b=CO,g=66,r=13)=>()=>{let n=0;for(let y=Y0;y<Y1;y+=g*.8,n++)for(let x=X0+(n%2)*g/2,m=0;x<X1;x+=g,m++)F(E(x,y,r),(n+m*2)%5==0?b:a,null)};
const pRay=(c=K,g=46,w=20)=>()=>{for(let y=Y0;y<Y1;y+=g)L(`M${X0} ${y}L${X1} ${y+4}`,w,c)};
const pVer=(c=K,g=40,w=12)=>()=>{for(let x=X0;x<X1;x+=g)L(`M${x} ${Y0}L${x+5} ${Y1}`,w,c)};
const pCua=(c=K,g=64,w=8)=>()=>{for(let x=X0;x<X1;x+=g)L(`M${x} ${Y0}L${x+4} ${Y1}`,w,c);for(let y=Y0;y<Y1;y+=g)L(`M${X0} ${y}L${X1} ${y+4}`,w,c)};
const pZig=(c=K,g=54,w=12)=>()=>{for(let y=Y0;y<Y1;y+=g){let d='M'+X0+' '+y;for(let x=X0+30,i=0;x<X1;x+=30,i++)d+=`L${x} ${y+(i%2?0:26)}`;L(d,w,c)}};
const pTri=(c=K,g=60)=>()=>{let n=0;for(let y=Y0;y<Y1;y+=48,n++)for(let x=X0+(n%2)*g/2;x<X1;x+=g)F(`M${x-15} ${y+13}L${x} ${y-15}L${x+15} ${y+13}Z`,c,null)};
const pRom=(c=K,g=76)=>()=>{let n=0;for(let y=Y0;y<Y1;y+=50,n++)for(let x=X0+(n%2)*g/2;x<X1;x+=g)F(`M${x-20} ${y}L${x} ${y-26}L${x+20} ${y}L${x} ${y+26}Z`,c,null)};
const pPez=(c=K,g=62)=>()=>{let n=0;for(let y=Y0;y<Y1;y+=32,n++)for(let x=X0+(n%2)*g/2;x<X1;x+=g)L(`M${x-g/2} ${y}Q${x} ${y+44} ${x+g/2} ${y}`,6,c)};
const pFlo=(c=WH,m=CO,g=92)=>()=>{let n=0;for(let y=Y0;y<Y1;y+=66,n++)for(let x=X0+(n%2)*g/2;x<X1;x+=g){for(let i=0;i<5;i++)F(E(x+Math.cos(i*T/5)*14,y+Math.sin(i*T/5)*14,10),c,null);F(E(x,y,7),m,null)}};
// espacios cyan: una forma distinta detrás de cada animal
const BL='#c8f5f3';
const poli=(p,c)=>{A.fillStyle=c;A.beginPath();p.forEach((q,i)=>i?A.lineTo(q[0],q[1]):A.moveTo(q[0],q[1]));A.closePath();A.fill()};
const circ=(x,y,r,c)=>poli([...Array(80)].map((_,i)=>{const q=i*T/80,z=r+(rnd(i+KF*9)-.5)*8;return[x+Math.cos(q)*z,y+Math.sin(q)*z]}),c);
const todo=c=>poli([[-20,-20],[W+20,-20],[W+20,H],[-20,H]],c);
const onda=(y,a,c,t,k=.7)=>poli([...[...Array(28)].map((_,i)=>[-60+i*45,y+a*Math.sin(i*k+t)]),[W+60,H],[-60,H]],c);
const FD=[
t=>circ(540,790,lp(400,520,Math.min(3,Math.floor(t/.78))/3),CY),
t=>{circ(540,760,500,CY);circ(540,760,400,WH);circ(540,760,330,CY2)},
t=>todo(CY2),
t=>{const a=60*Math.sin(t*1.4);poli([[-20,980+a],[W+20,420-a],[W+20,H],[-20,H]],CY)},
t=>{for(let i=0;i<4;i++)poli([...Array(41)].map((_,k)=>{const q=Math.PI*(1+k/40),z=530-i*110;return[540+Math.cos(q)*z,YB-120+Math.sin(q)*z*1.25]}).concat([[540+530-i*110,H],[540-530+i*110,H]]),[CY,WH,CY2,WH][i])},
t=>{onda(760,70,BL,.6,.3);onda(960,50,CY,2.4,.42)},
t=>{todo(CY);circ(540,740,430,WH)},
t=>{poli([[250,470],[830,462],[838,H],[244,H]],CY2);poli([[286,506],[796,500],[802,H],[280,H]],BL)},
t=>at(540,800,()=>{A.fillStyle=CY;A.fill(cut(heart(430+8*Math.sin(t*6))))}),
t=>onda(900,120,CY,1.2,.16),
t=>{circ(540,760,560,BL);circ(540,790,440,CY)},
t=>{poli([[-20,-20],[540,-20],[540,H],[-20,H]],CY2);poli([[540,-20],[1100,-20],[1100,H],[540,H]],BL)},
t=>{for(let i=0;i<16;i+=1)at(540,740,()=>poli([[0,0],[-170,-1500],[170,-1500]],i%2?CY:WH),1,i*T/16+t*.08)},
t=>{todo(CY);for(let i=0;i<7;i++)onda(330+i*150,34,i%2?CY:BL,t+i,.5)},
t=>{},
t=>{poli([...Array(41)].map((_,k)=>{const q=Math.PI*(1+k/40);return[540+Math.cos(q)*430,900+Math.sin(q)*470]}).concat([[970,H],[110,H]]),CY)},
t=>{circ(540,700,520,BL)},
t=>{circ(540,980,640,CY);circ(540,980,520,BL)}];
function halo(){}
// --- letras cortadas a mano (dibujadas para este video)
const O_=[[.3,0],[.7,0],[1,.27],[1,.73],[.7,1],[.3,1],[0,.73],[0,.27],[.3,0],[.7,0]];
const G={A:[[[0,1.04],[.5,0],[1,1.04]],[[.18,.68],[.82,.68]]],B:[[[0,0],[.7,0],[.94,.24],[.66,.47],[0,.47]],[[.62,.47],[1,.74],[.72,1],[0,1]],[[0,-.1],[0,1.1]]],C:[[[1,.16],[.72,0],[.3,0],[0,.28],[0,.72],[.3,1],[.72,1],[1,.84]]],D:[[[0,0],[.58,0],[1,.32],[1,.68],[.58,1],[0,1]],[[0,-.1],[0,1.1]]],E:[[[1,0],[0,0],[0,1],[1,1]],[[0,.5],[.8,.5]]],F:[[[1,0],[0,0],[0,1.1]],[[0,.5],[.8,.5]]],G:[[[1,.16],[.72,0],[.3,0],[0,.28],[0,.72],[.3,1],[.72,1],[1,.8],[1,.54],[.55,.54]]],H:[[[0,-.1],[0,1.1]],[[1,-.1],[1,1.1]],[[0,.5],[1,.5]]],I:[[[0,-.1],[0,1.1]]],J:[[[1,-.1],[1,.72],[.7,1],[.3,1],[0,.76]]],K:[[[0,-.1],[0,1.1]],[[1,-.04],[.06,.56]],[[.36,.4],[1,1.05]]],L:[[[0,-.1],[0,1],[1,1]]],M:[[[0,1.1],[0,.02],[.5,.62],[1,.02],[1,1.1]]],N:[[[0,1.1],[0,.05],[1,.95],[1,-.1]]],O:[O_],P:[[[0,1.1],[0,0],[.7,0],[1,.27],[.7,.56],[0,.56]]],Q:[O_,[[.58,.68],[1.06,1.14]]],R:[[[0,1.1],[0,0],[.7,0],[1,.26],[.7,.52],[0,.52]],[[.46,.52],[1,1.08]]],S:[[[1,.14],[.7,0],[.28,0],[.02,.22],[.24,.46],[.78,.54],[1,.78],[.72,1],[.28,1],[0,.86]]],T:[[[-.06,0],[1.06,0]],[[.5,0],[.5,1.1]]],U:[[[0,-.1],[0,.72],[.3,1],[.7,1],[1,.72],[1,-.1]]],V:[[[0,-.06],[.5,1],[1,-.06]]],X:[[[0,-.05],[1,1.05]],[[1,-.05],[0,1.05]]],Y:[[[0,-.06],[.5,.5],[1,-.06]],[[.5,.46],[.5,1.1]]],Z:[[[0,0],[1,0],[0,1],[1,1]]],'2':[[[0,.22],[.28,0],[.72,0],[1,.25],[.94,.46],[0,1],[1.04,1]]],'0':[O_],'6':[[[.92,.1],[.68,0],[.3,0],[0,.3],[0,.72],[.3,1],[.7,1],[1,.74],[.7,.46],[.1,.5]]]};
const GW={I:.02,M:.78,A:.62,V:.6,O:.58,Q:.58,N:.56,T:.54,Y:.58,E:.44,F:.44,L:.42,J:.42,'0':.54};
const AC={'Á':'A','É':'E','Í':'I','Ó':'O','Ú':'U','Ñ':'N'},gw=c=>c==' '?.3:c==','||c=='.'?.02:(GW[AC[c]||c]??.52);
const TK=.2,GAP=.13;const tw=(s,h)=>[...s].reduce((a,c)=>a+(c==' '?.46:gw(c)+TK+GAP),-GAP)*h;
function letters(s,x,y,h,col,sd=0){A.strokeStyle=A.fillStyle=col;A.lineCap='butt';A.lineJoin='miter';A.miterLimit=2.2;let cx=x;[...s].forEach((c,i)=>{if(c==' '){cx+=.46*h;return}
  const w=gw(c)*h,j=(a)=>(rnd(a+sd+i*13.7)-.5)*.055*h+(rnd(a*3+sd+i*7+KF*31)-.5)*.022*h,ox=cx+TK*h/2,ih=h*(1-TK),oy=y-h+TK*h/2+(rnd(i+sd)-.5)*.05*h;A.lineWidth=h*TK*(.94+rnd(i*5+sd)*.14);
  const st=(P,n)=>{A.beginPath();P.forEach((p,q)=>{const X=ox+p[0]*w+j(q+n),Y=oy+p[1]*ih+j(q*2+n+5);q?A.lineTo(X,Y):A.moveTo(X,Y)});A.stroke()};
  if(c==','||c=='.'){A.beginPath();const q=h*.115;A.moveTo(ox-q+j(1),y-q*2);A.lineTo(ox+q,y-q*2+j(2));A.lineTo(ox+q+j(3)*.5,y);if(c==',')A.lineTo(ox-q*.7,y+q*1.7);else A.lineTo(ox-q,y+j(4)*.5);A.closePath();A.fill()}
  else{G[AC[c]||c].forEach((P,n)=>st(P,n*9));if('ÁÉÍÓÚ'.includes(c)){A.lineWidth*=.8;st([[c=='Í'?0:.42,-.24],[c=='Í'?0:.42,-.24]],3);const mx=ox+w/2;A.beginPath();A.moveTo(mx-h*.07,y-h*1.1);A.lineTo(mx+h*.13,y-h*1.36);A.stroke()}
   if(c=='Ñ'){A.lineWidth*=.7;st([[-.02,-.3],[.3,-.42],[.68,-.28],[1.04,-.42]],3)}}cx+=w+(TK+GAP)*h})}
function text(ls,t,o={}){const h0=o.h||54,lh=o.lh||92,cy=o.cy||1456;let n=0;const mw=Math.max(...ls.map(l=>tw(l.replace(/\*/g,'').toUpperCase(),h0))),h=h0*Math.min(1,900/mw);
 ls.forEach((l,li)=>{l=l.toUpperCase();const pl=l.replace(/\*/g,''),y=cy+(li-(ls.length-1)/2)*lh+h/2;let x=(W-tw(pl,h))/2;const a=l.indexOf('*'),b=l.lastIndexOf('*');
  const run=(s,kw)=>{if(!s)return;if(kw){const u=ez((t+.04-n*.055)/.16),w=tw(s.trim(),h);if(u>0)F(`M${x-22} ${y-h-19}L${x-22+(w+44)*u} ${y-h-24}L${x-24+(w+48)*u} ${y+21}L${x-19} ${y+17}Z`,K,null)}
   for(const m of s.match(/\S+\s*/g)||[]){const u=cl((t-.08-n*.055)/.16),w=tw(m.trimEnd(),h);if(u>0)at(x+w/2,y-h/2,()=>letters(m.trimEnd(),-w/2,h/2,h,kw?WH:K,n*3.3+li),lp(1.35,1,ez(u)));n++;x+=w+(m.length-m.trimEnd().length?.46*h+GAP*h:GAP*h)}};
  if(a<0)run(pl);else{if(a){x-=h*.16}run(l.slice(0,a));if(a)x+=h*.32;run(l.slice(a+1,b),1);run(l.slice(b+1))}})}
// textura de impresión: huecos blancos y falta de tinta
function mkTex(sd){const c=mk(),n=mk(),s=mk();const q=s.createImageData(270,480);let r=sd*9301+7;const R=()=>(r=(r*1103515245+12345)%2147483648)/2147483648;
 for(let i=0;i<270*480;i++){q.data[i*4]=q.data[i*4+1]=q.data[i*4+2]=255;q.data[i*4+3]=R()*34}
 s.putImageData(q,0,0);c.imageSmoothingEnabled=true;c.globalAlpha=.75;c.drawImage(s.canvas,0,0,270,480,0,0,W*Z,H*Z);
 const f=n.createImageData(W*Z,H*Z);for(let i=0;i<W*H*Z*Z;i++){const v=R();f.data[i*4]=f.data[i*4+1]=f.data[i*4+2]=255;f.data[i*4+3]=v>.94?110:v*12}n.putImageData(f,0,0);c.globalAlpha=1;c.drawImage(n.canvas,0,0);
 c.setTransform(Z,0,0,Z,0,0);c.fillStyle=c.strokeStyle='#fff';for(let i=0;i<520;i++){const x=R()*W,y=R()*H,z=1+R()*R()*4.2;c.beginPath();for(let k=0;k<5;k++)c.lineTo(x+Math.cos(k*T/5+R())*z*(.6+R()*.7),y+Math.sin(k*T/5+R())*z*(.6+R()*.7));c.fill()}
 for(let i=0;i<70;i++){const x=R()*W,y=R()*H,a=R()*T;c.lineWidth=1+R()*1.8;c.beginPath();c.moveTo(x,y);c.lineTo(x+Math.cos(a)*(8+R()*22),y+Math.sin(a)*(8+R()*22));c.stroke()}return c.canvas}
const TEX=[1,2,3].map(mkTex);
function band(t){F(`M-30 ${YB}L130 ${YB-5}L300 ${YB+4}L470 ${YB-3}L650 ${YB+3}L830 ${YB-5}L960 ${YB+3}L1110 ${YB-2}L1110 1960L-30 1960Z`,CY,K,9);
 for(let i=0;i<150;i++){const s=rnd(i+3)<.5,e=Math.pow(rnd(i*3.3),1.7)*250,x=s?e:W-e,y=YB+24+rnd(i*6.1)*650,l=14+rnd(i*2.2)*44;A.strokeStyle=i%5?WH:CY2;A.lineWidth=2.5+rnd(i*8)*3;A.beginPath();A.moveTo(x-l/2,y+(rnd(i+KF)-.5)*3);A.lineTo(x+l/2,y+(rnd(i*2)-.5)*9);A.stroke()}}
window.ready=Promise.all([new Promise(r=>{const i=new Image;i.onload=()=>{img.logo=i;r()};i.src='logo.png'}),document.fonts.load('500 60px Lora'),document.fonts.load('600 60px Lora')]);
