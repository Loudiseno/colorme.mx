// "El camino": una caminante recorre el año; su bufanda crece con cada experiencia
const G0=1470,BL='#c8f5f3';
const poly=(p,c,w)=>{A.strokeStyle=c;A.lineWidth=w;A.lineCap=A.lineJoin='round';A.beginPath();p.forEach((q,i)=>i?A.lineTo(q[0],q[1]):A.moveTo(q[0],q[1]));A.stroke()};
const miembro=(p,w,c)=>{poly(p,K,w+11);poly(p,c,w)};
const codo=(a,b,l,s)=>{const x=b[0]-a[0],y=b[1]-a[1],D=Math.hypot(x,y)||1,d=Math.min(D,l*1.97),u=x/D,v=y/D,h=Math.sqrt(Math.max(0,l*l-d*d/4));return[[a[0]+u*d/2+v*h*s,a[1]+v*d/2-u*h*s],[a[0]+u*d,a[1]+v*d]]};
// tramos de la bufanda: cada experiencia agrega uno
const TR=[CO,WH,YE,CY2,K,CO,WH,CY,YE,K,CO,CY2,WH,YE,CO,CY,K,CO];
function bufanda(p,w=26){for(let i=p.length-2;i>=0;i--){const a=p[i],b=p[i+1],q=p[i+2]||[2*b[0]-a[0],2*b[1]-a[1]],z=p[i-1]||[2*a[0]-b[0],2*a[1]-b[1]],n=(u,v)=>{const x=v[0]-u[0],y=v[1]-u[1],d=Math.hypot(x,y)||1;return[-y/d*w/2,x/d*w/2]},m=n(z,b),k=n(a,q),t=Math.floor(i/2),c=TR[t%TR.length];
  A.beginPath();A.moveTo(a[0]+m[0],a[1]+m[1]);A.lineTo(b[0]+k[0],b[1]+k[1]);A.lineTo(b[0]-k[0],b[1]-k[1]);A.lineTo(a[0]-m[0],a[1]-m[1]);A.closePath();A.fillStyle=c;A.strokeStyle=c;A.lineWidth=2;A.fill();A.stroke();
  const M=(f)=>[a[0]+(b[0]-a[0])*f,a[1]+(b[1]-a[1])*f];if(t%3==1){A.strokeStyle=c==K?WH:K;A.lineWidth=4;for(const f of[.3,.75]){const g=M(f);A.beginPath();A.moveTo(g[0]+m[0]*.9,g[1]+m[1]*.9);A.lineTo(g[0]-m[0]*.9,g[1]-m[1]*.9);A.stroke()}}
  if(t%3==2){const g=M(.5);A.fillStyle=c==K?WH:K;A.beginPath();A.arc(g[0],g[1],w*.17,0,T);A.fill()}
  A.strokeStyle=K;A.lineWidth=6;A.lineCap='round';for(const s of[1,-1]){A.beginPath();A.moveTo(a[0]+m[0]*s,a[1]+m[1]*s);A.lineTo(b[0]+k[0]*s,b[1]+k[1]*s);A.stroke()}
  if(i==p.length-2){const x=b[0]-a[0],y=b[1]-a[1],d=Math.hypot(x,y)||1;for(let f=-1;f<=1;f++)poly([[b[0]+k[0]*f*.9,b[1]+k[1]*f*.9],[b[0]+k[0]*f+x/d*17,b[1]+k[1]*f+y/d*17]],K,5);poly([[b[0]+k[0],b[1]+k[1]],[b[0]-k[0],b[1]-k[1]]],K,6)}}}
const cola=(n,t,o={})=>[...Array(n+1)].map((_,i)=>{const u=i/Math.max(1,n);return[-10-i*(o.dx||21),-238+(o.up||0)*i+(14+i*(o.a||1.6))*Math.sin(t*(o.v||5)-i*.55)*Math.min(1,i/3)+(o.g||2.2)*i]});
function cabeza(o,t){const c=o.pelo||'bob',p=(t*.4+(o.sd||0))%1>.94;at(6,-291,()=>{
 if(c=='bob')F('M-6-52C-50-54-62-10-56 40L-14 48L20-30Z',K,K,5);if(c=='largo')F('M-6-52C-54-54-66-6-60 40C-66 74-62 96-44 104L-8 70L20-30Z',K,K,5);if(c=='chino')for(const[a,b,r]of[[-38,-18,26],[-30,-42,26],[0,-54,25],[24,-42,18],[-40,10,22]])F(E(a,b,r),K,null);
 F('M-30-22C-30-46 34-52 40-18C44-6 50 2 48 6C44 10 42 12 42 18C40 40 16 46 0 42C-24 38-32 10-30-22Z',WH,K,8);
 if(c=='bob'||c=='largo'){F('M-34 8C-44-48-6-66 26-50C40-42 42-30 40-22C20-18 0-24-10-34C-12-16-20-2-34 8Z',K,null)}if(c=='corto')F('M-34 10C-46-46-6-66 24-52C40-44 40-34 38-26C18-28-4-28-14-18C-16-6-24 4-34 10Z',K,null);if(c=='cano')F('M-34 10C-46-46-6-66 24-52C40-44 40-34 38-26C18-28-4-28-14-18C-16-6-24 4-34 10Z',WH,K,7);
 if(o.triste){L('M14 2Q22 10 30 3',5.5);L('M18 27Q26 20 34 25',5.5)}else{if(p||o.cer)L('M13 0Q22 8 30 0',5.5);else{A.fillStyle=K;A.beginPath();A.ellipse(23,-1,5.6,7.4,0,0,T);A.fill()};L(o.boca?'M14 19Q26 34 36 17':'M18 21Q27 28 35 20',5.5)}F(E(10,14,9,7),CO,null);
 if(o.gorro){F('M-44-20C-46-74 34-84 44-30Z',o.gorro,K,8);F('M-50-30Q0-46 48-40L48-20Q0-26-48-10Z',WH,K,7);F(E(-4,-74,13),YE,K,6)}},.9,o.cab||0,o.look||1)}
function fig(x,y,t,o={}){at(x,y,()=>{const w=o.w!=null,ph=o.w||0,bob=w?-5*Math.abs(Math.cos(ph)):0,R=o.pant||K,B=o.bota||CO;A.translate(0,bob-34);
 const n=o.n??3;if(n&&!o.frente)bufanda(cola(n,t,o.b||{}));
 const pie=(f,g)=>{const h=[f*7,-132],[k,e]=codo(h,[g[0],g[1]+34],76.2,1);miembro([h,k,e],17,R);at(e[0],e[1]-bob,()=>F('M-14-22L12-22C14-8 34-8 38 8L38 14L-14 14Z',B,K,7),1,g[2]||0)};
 const P=q=>w?[Math.cos(q)*31,-16-Math.max(0,-Math.sin(q))*24-bob*0,-.35*Math.max(0,-Math.sin(q))+.1]:null;
 const hb=o.hand2||(w?[-6-26*Math.cos(ph),-146]:[-22,-140]),hf=o.hand||(w?[18+30*Math.cos(ph),-146]:[24,-140]);
 const br=(a,b,c)=>{const[k,e]=codo(a,b,b[1]>-170?52:58,b[0]<a[0]-8?1:-1);miembro([a,k,e],20,c);at(e[0]+(e[0]-k[0])*.2,e[1]+(e[1]-k[1])*.2,()=>F(E(0,0,11),WH,K,6))};
 const c=o.c||CY2;br([-8,-222],hb,c);pie(-1,P(ph+Math.PI)||[-14,-16]);pie(1,P(ph)||[16,-16]);
 if(o.mochila!==0)F('M-34-226C-78-226-86-190-82-140Q-60-122-30-134Z',o.moch||YE,K,8);
 F('M-18-250Q8-262 28-248C40-200 48-150 62-92Q6-74-56-92C-46-150-34-200-18-250Z',c,K,9,o.p);if(!o.p){L('M22-246L34-92',5);for(let i=0;i<3;i++)F(E(17+i*3.4,-206+i*34,4.5),K,null)}
 cabeza(o,t);if(n)F('M-34-264Q4-240 40-262L46-236Q6-212-38-236Z',CO,K,8);
 br([6,-224],hf,c)},o.s||1.3,o.r||0,o.dir||1)}
// paisaje
const loma=(y,a,ph,c,w=9,k=1)=>{let d='';for(let i=0;i<=20;i++){const x=-60+i*60;d+=(i?'L':'M')+x+' '+(y+a*Math.sin(x*.0056*k+ph)).toFixed(1)}F(d+'L1140 1980L-60 1980Z',c,K,w)};
const vetas=(y0,y1,sd,c=WH,n=60)=>{for(let i=0;i<n;i++){const x=rnd(i*3+sd)*1120-20,y=lp(y0,y1,rnd(i*7+sd)),l=16+rnd(i+sd)*44;poly([[x,y],[x+l,y+4]],i%4?c:CY2,4)}};
const nube=(x,y,s,c=WH)=>at(x,y,()=>F('M-110 40C-160 36-154-22-104-22C-96-74-26-84-4-44C30-72 88-52 84-10C132-10 136 40 96 40Z',c,K,8),s);
const pino=(x,y,s,c=K)=>at(x,y,()=>{poly([[0,0],[0,-40]],K,14);F('M-54-30L0-120L54-30Z',c,K,8);F('M-42-86L0-168L42-86Z',c,K,8)},s);
const arbol=(x,y,s,c=CY2)=>at(x,y,()=>{poly([[0,0],[0,-120]],K,15);poly([[0,-70],[26,-108]],K,9);F(E(0,-170,66,78),c,K,9);L('M-24-190l10 26M8-214l8 26M20-160l8 24M-10-140l8 20',5)},s);
const florc=(x,y,h,c,s)=>{poly([[x,y],[x+s,y-h]],K,6);at(x+s,y-h,()=>{for(let i=0;i<5;i++)F(E(Math.cos(i*T/5)*13,Math.sin(i*T/5)*13,10),c,K,4);F(E(0,0,7),c==YE?CO:YE,null)})};
const ave=(x,y,s,t,c=K,dir=1)=>at(x,y,()=>{const u=10+Math.sin(t*9)*16;A.strokeStyle=c;A.lineWidth=9;A.lineCap=A.lineJoin='round';A.beginPath();A.moveTo(-38,-u);A.quadraticCurveTo(-18,-u-8,0,6);A.quadraticCurveTo(18,-u-8,38,-u);A.stroke()},s,0,dir);
const sol=(x,y,r,t,c=YE)=>{for(let i=0;i<18;i++)at(x,y,()=>poly([[0,-r-24],[0,-r-(i%2?50:72)]],i%2?CY2:CO,9),1,i*T/18+t*.15);F(E(x,y,r),c,K,10)};
const N=[
function(t){loma(1330,26,.4,CY);loma(G0,8,2,BL);vetas(1520,1900,1);sol(540,760,92,t);
 // quien era y quien es
 at(0,0,()=>{A.globalAlpha=1;const x=250;at(x,G0+10,()=>{const d=['M-18-250Q8-262 28-248C40-200 48-150 62-92Q6-74-56-92C-46-150-34-200-18-250Z','M-6-348C-56-350-68-306-62-256C-30-250 20-246 44-262C58-300 50-346-6-348Z','M-22-92L-20-4L8-4L6-90','M20-90L18-4L44-4L38-92'];for(const q of d)F(q,WH,CY2,8)},1.3)});
 const u=ez(t/1);fig(lp(420,690,u),G0+10,t,{n:Math.round(lp(2,14,ez(t/1.6))),b:{a:1.2,g:.6},w:t<1?t*9:null,boca:1})},
function(t){loma(1300,50,1.6,BL);arbol(130,1346,.9);arbol(960,1346,.75,CY);loma(G0,22,.2,CY,9,1.2);vetas(1540,1900,2);for(let i=0;i<16;i++)florc(30+i*70,1610+rnd(i)*200,46+rnd(i*2)*40,[CO,WH,YE][i%3],7*Math.sin(t*3+i));
 const kx=790+36*Math.sin(t*1.7),ky=690+26*Math.sin(t*2.3);const h=[430+130,1492-418];poly([h,[lp(h[0],kx,.5)+20,lp(h[1],ky,.5)+46],[kx,ky+70]],K,4);
 at(kx,ky,()=>{F('M0-100L70 0L0 92L-70 0Z',CO,K,9);F('M0-100L70 0L0 0Z',YE,K,6);F('M0 92L-70 0L0 0Z',WH,K,6);let p=[];for(let i=0;i<9;i++)p.push([Math.sin(t*6-i*.8)*13,92+i*17]);poly(p,K,5);for(const i of[2,5,8])at(p[i][0],p[i][1],()=>F('M-18-9L18 9L18-9L-18 9Z',CY2,K,4))},1,.3+.1*Math.sin(t*2));
 fig(430,1492,t,{n:4,w:t*9,hand:[100,-284],boca:1,b:{g:-1}})},
function(t){loma(1360,30,2.6,BL);loma(G0,14,1,CY2);vetas(1530,1900,3,WH);nube(300,640,1.5,K);nube(760,600,1.7,K);for(let i=0;i<64;i++){const y=((rnd(i)*900+t*1250)%860)+680,x=((rnd(i+40)*1300-t*300-(y-680)*.35)%1300+1300)%1300-60;poly([[x,y],[x-17,y+48]],i%4?CY2:K,5)}
 const z=6*Math.sin(t*13);at(790,1014,()=>{poly([[0,206],[0,-20]],K,11);F('M-120 -84C-100 10-40 26 0 20C44 28 104 6 124-84C90-50 66-44 44-66C20-40-22-40-44-66C-66-42-92-50-120-84Z',CO,K,9);L('M-44-66L0 20M44-66L0 20',5)},1,.58+z*.006);
 fig(520,1486,t,{n:5,w:t*4,r:.2,hand:[74,-228],hand2:[62,-206],triste:1,b:{v:14,a:1.3,g:-.6,dx:25}})},
function(t){loma(1340,20,0,BL);F('M-40 1640L300 1500L430 1500L200 1960L-40 1960Z',WH,K,9);F('M470 1500L600 1500L1140 1640L1140 1960L900 1960Z',WH,K,9);loma(1500,0,0,'rgba(0,0,0,0)',0);
 pino(110,1370,1);pino(210,1350,.75,CY2);pino(990,1360,.95);const sp=t<1.7?(1-ez(t/1.7))*22:.05*Math.sin(t*4);
 at(660,1500,()=>{F('M-13 0L-11-560L11-560L13 0Z',WH,K,8);[[-470,CO,1,'M-120-34L96-34L142 0L96 34L-120 34Z'],[-376,CY2,-1,'M-110-32L88-32L132 0L88 32L-110 32Z'],[-286,YE,1,'M-96-30L78-30L118 0L78 30L-96 30Z']].forEach(([y,c,d,q],i)=>at(0,y,()=>{F(q,c,K,9);L(i==0?'M-80-8L60-6M-80 12L20 12':i==1?'M-76-8L50-8M-76 12L70 12':'M-66 0L50 0',6)},1,i==1?.08:-.05,Math.cos(sp*(1+i*.3)+(d<0?Math.PI:0))||.02))});
 fig(330,1505,t,{n:6,hand:[50,-238],cab:-.1,b:{dx:19,a:1}})},
function(t){// el tren que se fue
 loma(1290,24,3,BL);const x=560+Math.pow(t,2.1)*105;at(x,1330,()=>{for(let k=0;k<4;k++)at(-20+k*430,0,()=>{F('M-205-270Q-205-300-175-300L175-300Q205-300 205-270L205 0L-205 0Z',k%2?CY:CY2,K,10);for(let j=-1;j<2;j++)F(`M${j*122-46}-236L${j*122+46}-236L${j*122+46}-140L${j*122-46}-140Z`,WH,K,8);L('M-205-92L205-92',12,CO);for(const w of[-130,130]){F(E(w,12,36),K,K,6);F(E(w,12,13),WH,null)}})});
 F('M-40 1372L1120 1372L1120 1396L-40 1396Z',K,null);for(let i=0;i<14;i++)poly([[i*86,1398],[i*86-14,1430]],K,11);F('M-40 1466L1120 1462L1120 1980L-40 1980Z',CY,K,9);F('M-40 1494L1120 1490L1120 1514L-40 1518Z',YE,K,5);vetas(1560,1900,5);
 at(840,1466,()=>{F('M-10 0L-8-420L8-420L10 0Z',K,null);F(E(0,-470,62),WH,K,9);poly([[0,-470],[0,-512]],K,8);poly([[0,-470],[30,-456]],K,8);F(E(0,-470,7),CO,null)});
 fig(400,1500,t,{n:7,triste:1,b:{v:3,a:.8,g:3,dx:17},hand:[30,-138]});at(462,1500,()=>{F('M-44-74L52-74L52-4L-44-4Z',CO,K,9);L('M-14-74L-14-92L22-92L22-74',7);L('M-24-74L-24-4M32-74L32-4',5)})},
function(t){loma(1300,40,2.2,BL);nube(230,680,.9);nube(830,620,1.1);// puente
 F('M-40 1700Q260 1640 540 1700T1120 1700L1120 1980L-40 1980Z',CY2,K,9);vetas(1740,1930,6);F('M-40 1500Q540 1420 1120 1500L1120 1552Q540 1476-40 1552Z',WH,K,10);for(let i=0;i<13;i++){const x=10+i*88,y=1500-38*(1-Math.pow((x-540)/560,2));L(`M${x} ${y}l0 50`,5)}for(const x of[200,880])F(`M${x-26} 1534L${x+26} 1534L${x+34} 1800L${x-34} 1800Z`,WH,K,9);
 const yp=x=>1502-40*(1-Math.pow((x-540)/560,2));const a=lp(1240,770,io(t/1.9));fig(a,yp(a),t,{dir:-1,n:0,w:t<1.9?t*8:null,c:YE,pelo:'chino',bota:K,moch:CY2,boca:1,s:1.22,sd:.3});
 const b=lp(330,-200,io((t-.7)/2.1));fig(b,yp(b),t,{dir:-1,n:0,w:t>.7?t*8:null,c:CO,pelo:'cano',bota:YE,pant:K,moch:WH,gorro:CY2,s:1.18,sd:.6});
 fig(545,yp(545),t,{n:8,look:t>1.5?1:-1,hand2:t>1.4?[-98,-272+12*Math.sin(t*12)]:null,b:{dx:15,g:5,a:.6,v:3},s:1.24})},
function(t){// laberinto desde arriba
 const M=['1111111111111','1000100000001','1010101111101','1010001000101','1011111010101','1000001010001','1110101011111','1000101000001','1011101111101','1010001000101','1010111010101','1000000010001','1111111111111'],q=72,x0=540-6.5*q,y0=640;at(540,y0+6.5*q,()=>{F(`M${-6.5*q-30} ${-6.5*q-30}L${6.5*q+30} ${-6.5*q-30}L${6.5*q+30} ${6.5*q+30}L${-6.5*q-30} ${6.5*q+30}Z`,BL,K,10);
 M.forEach((r,j)=>[...r].forEach((c,i)=>{if(c=='1'){const x=(i-6.5)*q,y=(j-6.5)*q;A.fillStyle=(i+j)%5?CY2:'#4fd2d1';A.fillRect(x-1,y-1,q+2,q+2)}}));M.forEach((r,j)=>[...r].forEach((c,i)=>{if(c!='1')return;const x=(i-6.5)*q,y=(j-6.5)*q,g=(a,b)=>(M[j+b]||'')[i+a]!='1';if(g(1,0))poly([[x+q,y],[x+q,y+q]],K,9);if(g(-1,0))poly([[x,y],[x,y+q]],K,9);if(g(0,1))poly([[x,y+q],[x+q,y+q]],K,9);if(g(0,-1))poly([[x,y],[x+q,y]],K,9);const s=rnd(i*13+j);poly([[x+20,y+18+s*20],[x+34,y+12+s*20]],WH,5);poly([[x+42,y+44],[x+54,y+38]],WH,5)}));
 const R=[[1,1],[1,5],[5,5],[5,7],[9,7],[9,7],[11,7],[11,11],[9,11],[9,9],[7,9],[7,11],[1,11]].map(([a,b])=>[(a-6)*q,(b-6)*q]);const D=[[1,1],[3,1],[3,3],[5,3],[5,1],[11,1],[11,5],[9,5],[9,3],[7,3],[7,7],[11,7],[11,11]].map(([a,b])=>[(a-6)*q,(b-6)*q]);
 let tot=0;const seg=D.slice(1).map((p,i)=>{const l=Math.hypot(p[0]-D[i][0],p[1]-D[i][1]);tot+=l;return l});const pt=s=>{s=cl(s,0,tot);for(let i=0;i<seg.length;i++){if(s<=seg[i])return[lp(D[i][0],D[i+1][0],s/seg[i]),lp(D[i][1],D[i+1][1],s/seg[i])];s-=seg[i]}return D[D.length-1]};
 const s=lp(500,tot*.93,io(t/3.2)),tr=[];for(let i=0;i<22;i++)tr.push(pt(s-i*24));bufanda(tr,24);const h=pt(s);at(h[0],h[1],()=>{F(E(0,0,34,28),CY,K,8);F(E(0,0,21),K,null);L('M-8-10Q2-16 10-8',4,WH)})})},
function(t){// taza en la ventana
 F('M190 620L890 612L896 1330L184 1336Z',WH,K,12);F('M230 660L850 654L854 1296L226 1300Z',BL,K,9);A.save();A.clip(cut('M230 660L850 654L854 1296L226 1300Z'));sol(700,830,64,t);F('M200 1180Q380 1040 560 1150T900 1110L900 1330L200 1330Z',CY2,K,8);pino(330,1190,.8);pino(410,1170,.6,CY);A.restore();L('M540 656L541 1300M228 940L852 934',12);
 F('M110 1330L970 1324L978 1382L104 1388Z',WH,K,11);mirc(()=>F('M-440-760C-300-740-300-420-350-300C-380-220-390-60-380 20L-470 20Z',CO,K,10));
 at(450,1326,()=>{for(let i=0;i<3;i++){const s=12*Math.sin(t*3+i);poly([...Array(7)].map((_,k)=>[-44+i*44+Math.sin(t*3+k*.9+i)*11,-196-k*17]),i==1?CO:K,7)}F('M-104-168L104-168C104-60 72-6 40 0L-40 0C-72-6-104-60-104-168Z',YE,K,11);F('M100-140C172-150 164-46 74-52',null||'rgba(0,0,0,0)',K,13);F(E(0,-168,104,20),K,K,6);at(0,-76,()=>F(heart(34+2*Math.sin(t*6)),WH,K,8))},1.05);
 at(712,1322,()=>{const j=Math.max(0,Math.sin(t*5))*16;A.translate(0,-j);F('M-56-10C-70-70-10-104 30-88C62-76 66-30 36-8Z',CY2,K,9);F('M-52-24L-104-14L-60-2Z',CY2,K,8);F('M44-70L78-58L46-48Z',YE,K,6);F(E(28,-66,6),K,null);F('M-30-44Q-4-66 16-34Q-14-18-30-44Z',WH,K,6);poly([[-6,-8],[-8,8+j]],K,6);poly([[14,-8],[14,8+j]],K,6)},1);
 // la bufanda descansa en el alféizar
 bufanda([...Array(17)].map((_,i)=>i<9?[180+i*21,1352+6*Math.sin(i)]:[348+(i-8)*3,1352+(i-8)*27+0]),30);loma(1740,8,1,CY);vetas(1770,1910,8)},
function(t){loma(1290,46,.9,BL);arbol(150,1320,1);arbol(940,1330,1.1,CY);loma(G0,10,3,CY);vetas(1540,1900,9);const u=io(t/.9),a=lp(60,330,u),b=lp(1020,750,u);
 fig(b,1492,t,{dir:-1,n:0,w:t<.9?t*9:null,c:WH,pelo:'corto',bota:YE,moch:CO,hand:t>.8?[70,-206]:null,boca:1,sd:.5});fig(a,1492,t,{n:9,w:t<.9?t*9:null,hand:t>.8?[70,-206]:null,boca:1,b:{dx:16,g:4,a:.8}});
 const q=back((t-.9)/.4);if(t>.9){at(540,1012,()=>F(heart(62+4*Math.sin(t*7)),CO,K,10),Math.max(.01,q));for(let i=0;i<8;i++)at(540,1008,()=>poly([[0,-104],[0,-134]],i%2?CY2:YE,10),Math.max(.01,q),i*T/8)}},
function(t){// cuesta con faroles
 loma(1290,30,2,BL);const y=x=>1650-(x+60)*.42;F(`M-60 ${y(-60)}L1140 ${y(1140)}L1140 1980L-60 1980Z`,CY2,K,10);vetas(1640,1920,10);for(let i=0;i<5;i++){const x=((i*290-t*150)%1450+1450)%1450-160,g=y(x);at(x,g,()=>{poly([[0,0],[0,-300]],K,12);poly([[0,-300],[54,-300],[54,-276]],K,9);for(let k=0;k<8;k++)at(54,-236,()=>poly([[0,-50],[0,-68]],YE,8),1,k*T/8);F('M30-276L78-276L86-206L22-206Z',YE,K,8)},.95)}
 const x=500;fig(x,y(x)+6,t,{n:10,w:t*8,r:-.05,b:{g:5.5,a:1},boca:1})},
function(t){// árbol de corazones
 loma(1340,20,1,BL);loma(G0,10,.5,CY);vetas(1540,1900,11);at(690,1490,()=>{F('M-34 0C-20-120-34-240-60-340L-30-352L0-250L34-372L62-360C40-240 24-120 44 0Z',K,K,6);F('M0-820C180-840 290-700 250-560C300-420 170-300 20-330C-130-290-270-410-230-550C-290-700-160-840 0-820Z',CY2,K,11);for(let i=0;i<17;i++){const q=i*2.4,r=42+i*10.5;at(Math.cos(q)*r,-566+Math.sin(q)*r*.98,()=>F(heart(22),[CO,WH,YE][i%3],K,6),1+.12*Math.sin(t*4+i),.2*Math.sin(t*2+i))}});
 for(let i=0;i<8;i++){const u=(t*.3+i/8)%1;at(480+rnd(i)*420+30*Math.sin(u*8+i),1080+u*400,()=>F(heart(17),[CO,WH,YE][i%3],K,5),Math.min(1,6*(1-u),6*u),Math.sin(u*9+i))}
 fig(290,1492,t,{n:11,hand:[32,-206],hand2:[40,-196],cer:1,cab:.1,b:{v:2.4,a:.6,dx:12,g:12}})},
function(t){// barquito de papel que se deja ir
 loma(1240,34,.3,BL);pino(870,1270,.9);pino(960,1280,.7,CY2);F('M-40 1330Q300 1300 620 1340T1120 1320L1120 1980L-40 1980Z',CY,K,9);for(let i=0;i<34;i++){const x=((rnd(i)*1200+t*70)%1200)-60,y=1370+rnd(i*3)*520;poly([[x,y],[x+16,y-7],[x+32,y],[x+48,y-7],[x+64,y]],i%3?WH:CY2,5)}
 F('M-40 1500C140 1470 330 1490 400 1560C440 1640 330 1760-40 1800Z',WH,K,10);for(let i=0;i<12;i++)L(`M${20+rnd(i)*290} ${1560+rnd(i*2)*150}l16 3`,5,CY2);
 const u=io(t/2.6);at(lp(500,930,u),lp(1530,1400,u)+7*Math.sin(t*4),()=>{F('M-120-34L120-34L78 34L-78 34Z',WH,K,10);F('M-62-34L0-138L62-34Z',WH,K,10);L('M0-138L0-34',6);at(0,2,()=>F(heart(18),CO,K,6));poly([[-90,46],[90,46]],WH,6)},lp(1.1,.72,u),.05*Math.sin(t*3));
 fig(230,1540,t,{n:12,hand:[70,-190+12*Math.sin(t*7)],cab:.06,b:{v:3,dx:14,a:.9,g:5}})},
function(t){// todo lo recorrido
 F('M-40 1180L190 860L330 1010L560 700L760 960L890 840L1130 1140L1130 1500L-40 1500Z',CY,K,10);F('M560 700L484 806L540 790L580 826L632 792Z',WH,K,7);F('M190 860L140 930L190 920L232 906Z',WH,K,7);F('M890 840L844 880L892 890L942 890Z',WH,K,7);
 F('M-40 1330Q300 1220 600 1330T1130 1270L1130 1980L-40 1980Z',BL,K,9);const P=[[-50,1730],[380,1706],[760,1670],[830,1590],[560,1540],[260,1500],[200,1410],[480,1366],[760,1320],[800,1220],[660,1130],[520,1030],[610,900],[560,730]];const u=ez(t/2.2)*(P.length-1);const q=P.slice(0,Math.floor(u)+1);if(u<P.length-1){const i=Math.floor(u),f=u-i;q.push([lp(P[i][0],P[i+1][0],f),lp(P[i][1],P[i+1][1],f)])}
 const w=[];for(let i=0;i<q.length-1;i++)for(let k=0;k<5;k++)w.push([lp(q[i][0],q[i+1][0],k/5),lp(q[i][1],q[i+1][1],k/5)]);w.push(q[q.length-1]);const sm=w.map((p,i)=>{const a=w[Math.max(0,i-2)],b=w[Math.min(w.length-1,i+2)];return[(a[0]+p[0]*2+b[0])/4,(a[1]+p[1]*2+b[1])/4]});if(sm.length>1)bufanda(sm,24);
 nube(150,1390,.55,K);at(890,1470,()=>{F('M-60-60L60-60L60 0L-60 0Z',CO,K,8);F('M-40-46L-6-46L-6-22L-40-22Z',WH,K,5);F('M8-46L42-46L42-22L8-22Z',WH,K,5);F(E(-30,6,13),K,null);F(E(30,6,13),K,null)});at(130,1610,()=>F('M0-50L36 0L0 46L-36 0Z',YE,K,7),1,.3);arbol(640,1490,.42);at(970,1690,()=>{poly([[0,40],[0,-60]],K,9);F('M-50-60L40-60L62-40L40-20L-50-20Z',CY2,K,7)});
 if(t>1.7){const z=back((t-1.7)/.35);at(560,718,()=>{poly([[0,0],[0,-130]],K,9);F(`M4-130L${84+6*Math.sin(t*7)}-104L4-74Z`,CO,K,8)},Math.max(.01,z))}},
function(t){// rompecabezas al que le falta una pieza
 const q=172,x0=600-1.5*q,y0=500,C_=[[CY,CY2,CY],[CY2,YE,CY2],[CY,CY2,CO]];const pz=(i,j,c)=>{const n=(d,o)=>{/* lado con muesca */return o==0?`L${d[0]} ${d[1]}`:''};const e=(v,x1,y1,x2,y2)=>{if(!v)return`L${x2} ${y2}`;const mx=(x1+x2)/2,my=(y1+y2)/2,dx=(x2-x1)/q,dy=(y2-y1)/q,nx=dy*v,ny=-dx*v;return`L${mx-dx*18} ${my-dy*18}C${mx-dx*46+nx*52} ${my-dy*46+ny*52} ${mx+dx*46+nx*52} ${my+dy*46+ny*52} ${mx+dx*18} ${my+dy*18}L${x2} ${y2}`};const s=(i+j)%2?1:-1;return F(`M0 0`+e(j?s:0,0,0,q,0)+e(i<2?s:0,q,0,q,q)+e(j<2?s:0,q,q,0,q)+e(i?s:0,0,q,0,0)+'Z',c,K,9)};
 for(let j=0;j<3;j++)for(let i=0;i<3;i++){if(i==2&&j==1)continue;at(x0+i*q,y0+j*q,()=>pz(i,j,C_[j][i]))}
 at(600,y0+1.5*q,()=>F(heart(36),WH,K,8));cerrar();
 loma(G0,12,1.3,BL);vetas(1540,1900,14,CY);const x=lp(170,350,io(t/1.6));fig(x,1494,t,{n:14,w:t<1.6?t*7:null,hand:[102,-262],hand2:[92,-240],boca:1,b:{dx:14,g:6,a:.8}});
 at(x+176,1494-406+5*Math.sin(t*4),()=>{A.translate(-q/2*.6,-q/2*.6);A.scale(.6,.6);pz(2,1,CO)},1,.12*Math.sin(t*2))},
function(t){// puerta al año nuevo
 loma(1320,24,1.2,BL);loma(G0,8,.2,CY);const u=ez((t-.2)/1.1);A.save();for(let i=0;i<13;i++){const a=-Math.PI*(i+.5)/13;poly([[700+Math.cos(a)*lp(120,330,u),1120+Math.sin(a)*lp(160,420,u)],[700+Math.cos(a)*lp(130,430,u),1120+Math.sin(a)*lp(170,540,u)]],i%2?YE:CO,14)}A.restore();
 F('M540 1494L540 900Q540 780 700 780Q860 780 860 900L860 1494Z',WH,K,12);F('M572 1494L572 910Q572 812 700 812Q828 812 828 910L828 1494Z',YE,K,9);A.save();A.clip(cut('M572 1494L572 910Q572 812 700 812Q828 812 828 910L828 1494Z'));F(E(700,1240,82),WH,K,8);F('M540 1330Q640 1270 720 1330T880 1310L880 1500L540 1500Z',CY2,K,8);A.restore();
 const k=lp(1,.22,u);F(`M828 ${lp(1494,1520,u)}L828 ${lp(812,850,u)}L${lp(572,900,u)} ${lp(812,800,u)}L${lp(572,900,u)} ${lp(1494,1570,u)}Z`,CO,K,10);F(E(lp(604,886,u),1200,11),YE,K,6);
 F('M560 1494L840 1494L1000 1980L300 1980Z',YE,null);vetas(1560,1900,15);fig(lp(180,370,io(t/2)),1530,t,{n:15,w:t<2?t*7:null,boca:1,b:{dx:14,g:5,a:1}})},
function(t){// mira hacia atrás y ve su camino hecho bufanda
 loma(1130,40,2.4,BL);pino(140,1130,.6);pino(220,1150,.45,CY2);arbol(420,1160,.5);loma(1290,60,3.9,CY,9,1.1);F('M-60 1760C300 1720 520 1480 760 1390C900 1350 1020 1380 1140 1400L1140 1980L-60 1980Z',CY2,K,10);vetas(1720,1920,16);
 const p=[];for(let i=0;i<64;i++){const u=i/63,x=800-900*u+90*Math.sin(u*9)*u,y=1044+lp(0,364,Math.min(1,u*2.2))-lp(0,330,Math.max(0,(u-.42)/.58))+(8+22*u)*Math.sin(t*3-i*.35);p.push([x,y])}bufanda(p.slice(0,Math.round(lp(20,64,ez(t/1.8)))),lp(30,30,1));
 fig(808,1398,t,{n:0,look:-1,boca:1,hand:[24,-140]});at(808,1354,()=>F('M-34-264Q4-240 40-262L46-236Q6-212-38-236Z',CO,K,8),1.3);for(let i=0;i<3;i++)ave(200+i*130+t*30,600+i*46,.9,t+i*.3)},
function(t){// de espaldas, brazos abiertos frente al amanecer
 const u=ez(t/1.4);sol(540,lp(1240,960,u),250,t);for(let i=0;i<5;i++)ave(150+i*200+20*Math.sin(t+i),600+60*Math.sin(i*2)-t*16,1.1,t+i*.4,K,i%2?1:-1);loma(1330,30,1,CY);loma(1500,10,2,BL);vetas(1560,1900,17,CY);
 at(540,1530,()=>{const k=lp(.75,1,back(t/.9)),w=6*Math.sin(t*3);A.translate(0,-30);for(const m of[-1,1])bufanda([...Array(10)].map((_,i)=>[m*(8+i*20),-236+i*2.5+(8+i*2)*Math.sin(t*5-i*.6+(m>0?1:0))+i*(m>0?3:1)]),25);
  for(const m of[-1,1]){miembro([[m*13,-120],[m*15,-46],[m*16,14]],17,K);F(`M${m*16-15} 6L${m*16+15} 6L${m*16+18} 42L${m*16-18} 42Z`,CO,K,7);const a=lp(1.25,-.42,k);const e=[m*(20+58*Math.cos(a)),-226+58*Math.sin(a)],h=[e[0]+m*56*Math.cos(a-.22),e[1]+56*Math.sin(a-.22)];miembro([[m*16,-228],e,h],20,CY2);F(E(h[0]+m*11,h[1]-5,12),WH,K,6)}
  F('M-26-252Q0-262 26-252C38-200 50-150 60-90Q0-74-60-90C-50-150-38-200-26-252Z',CY2,K,9);L('M0-246L0-86',5);F('M0-342C-42-342-48-304-43-262Q0-246 43-262C48-304 42-342 0-342Z',K,K,6);L('M-20-336Q-32-306-28-272M4-340L4-262M26-332Q34-304 30-272',4,WH);F('M-44-262Q0-240 44-262L48-234Q0-212-48-234Z',CO,K,8)},1.55)},
function(t){// gracias, 2026
 loma(1370,26,.4,BL);loma(G0+30,10,2,CY);vetas(1570,1900,18);arbol(120,1390,.8);pino(980,1400,.9);sol(540,790,80,t);const x=lp(120,960,t/3.4);
 for(let i=0;i<50;i++){const a=rnd(i)*1080,y=560+((rnd(i+20)*800+t*(90+70*rnd(i*3)))%800);at(a,y,()=>i%5==0?F(star(15),YE,K,4):F('M-7-16L8-14L7 16L-8 14Z',[CY2,CO,K,CY2][i%4],null),1,t*2+i)}
 const p=[];for(let i=0;i<54;i++)p.push([x-14-i*21,1146+(16+i*.7)*Math.sin(t*4-i*.42)*Math.min(1,i/4)+Math.min(i,12)*2]);bufanda(p,32);fig(x,1512,t,{n:0,w:t*9,boca:1,hand:[98,-282+10*Math.sin(t*9)]});at(x,1468-5*Math.abs(Math.cos(t*9))*1.3,()=>F('M-34-264Q4-240 40-262L46-236Q6-212-38-236Z',CO,K,8),1.3);
}
];
function mirc(f){A.save();A.translate(540,1300);f();A.scale(-1,1);f();A.restore()}
function cerrar(){}
const SC=[[3.2,['No eres la misma persona','que comenzó *este año*.'],'c'],[2.8,['Viviste momentos','que te hicieron *feliz*,'],'w'],[2.5,['otros que te pusieron','*a prueba*'],'w'],[3,['y algunos que cambiaron','tus planes *por completo*.'],'w'],[3.2,['Quizá hubo cosas que no sucedieron','*como esperabas*,'],'w'],[3,['personas que *llegaron*,','otras que se fueron'],'w'],[3.4,['y experiencias que todavía estás','aprendiendo a *comprender*.'],'w'],[2.8,['Pero también hubo','*pequeños momentos*,'],'c'],[2.5,['aprendizajes,','*encuentros*'],'w'],[2.6,['y razones para','*seguir adelante*.'],'w'],[2.3,['*Agradece*','lo que fue,'],'w'],[2.7,['*acepta*','lo que no pudo ser'],'w'],[3,['y *reconoce* todo','lo que has atravesado.'],'w'],[2.7,['No necesitas tener','*todo resuelto*'],'c'],[3,['para recibir un nuevo año','con *esperanza*.'],'w'],[3.6,['Que al mirar atrás puedas reconocer','tu historia *con cariño*'],'w'],[3.4,['y recibir lo que viene','con el *corazón abierto*.'],'w'],[3.4,['Gracias,','*2026.*'],'c']];
let q_=0;const ST=SC.map(s=>{const a=q_;q_=+(q_+s[0]).toFixed(3);return a}),TE_=q_,DUR=q_+3;
function texto(s,t,big){const fs=big?118:52,lh=big?134:74,ls=s[1],y0=(big?330:330)-(ls.length-1)*lh/2+16;let n=0;A.font=`${big?600:500} ${fs}px Lora`;A.textAlign='left';A.textBaseline='alphabetic';
 ls.forEach((l,li)=>{const pl=l.replace(/\*/g,''),w=A.measureText(pl).width;let x=(W-w)/2;const y=y0+li*lh,m=l.match(/^(.*)\*(.*)\*/);
  if(m){const a=x+A.measureText(m[1]).width,k=A.measureText(m[2]).width,u=io((t-.45)/.4);if(u>0){const p=[];if(s[2]=='c'){for(let i=0;i<=60*u;i++){const q=-2.4+i/60*T*1.1;p.push([a+k/2+Math.cos(q)*(k/2+24),y-fs*.32+Math.sin(q)*fs*.76])}}else for(let i=0;i<=50*u;i++)p.push([a-4+(k+8)*i/50,y+19+4*Math.sin(i/50*k/13)]);if(p.length>1)poly(p,CY2,big?11:8)}}
  A.fillStyle='#000';for(const wd of pl.split(/(?<= )/)){const u=ez((t-n*.045)/.22);A.globalAlpha=u;A.fillText(wd,x,y+16*(1-u));x+=A.measureText(wd).width;n++}A.globalAlpha=1})}
window.draw=fr=>{const t=fr/12;KF=Math.floor(fr/2)%3;A.setTransform(Z,0,0,Z,0,0);A.globalAlpha=1;A.fillStyle=WH;A.fillRect(0,0,W,H);
 let i=SC.length-1;while(ST[i]>t+1e-6)i--;const fin=t>=TE_-1e-6;let TXT=null;
 if(!fin){const lt=t-ST[i],D=.36,sl=i&&lt<D?1-io((lt+.04)/D):0; // el paisaje avanza hacia la izquierda
  const E_=(j,lt,dx)=>{A.save();A.beginPath();A.rect(dx,440,W,H);A.clip();A.translate(dx,0);N[j](lt);A.restore()};
  if(sl>0){E_(i-1,lt+SC[i-1][0],-(1-sl)*W)}E_(i,lt,sl*W);TXT=()=>texto(SC[i],i?lt:lt+.4,i==SC.length-1)}
 else{const lt=t-TE_;F('M-40-40L1120-40L1120 1960L-40 1960Z','#C2F1F2',null);const p=[];const n=Math.round(lp(2,58,ez(lt/1.1)));for(let k=0;k<n;k++)p.push([-60+k*21,1240+26*Math.sin(k*.33-t*3)]);if(n>1)bufanda(p.reverse(),30)}
 out.setTransform(Z,0,0,Z,0,0);out.imageSmoothingQuality='high';out.globalAlpha=1;out.filter=`url(#b${KF})`;out.drawImage(A.canvas,0,0,W,H);out.filter='none';out.drawImage(TEX[KF],0,0,W,H);
 if(TXT){A.setTransform(Z,0,0,Z,0,0);A.clearRect(0,0,W,H);TXT();out.drawImage(A.canvas,0,0,W,H);out.drawImage(img.logo,(W-150)/2,1770,150,150*img.logo.height/img.logo.width)}
 else{const lt=t-TE_,a=ez((lt-.12)/.35),w=760,h=w*img.logo.height/img.logo.width;out.globalAlpha=a;out.drawImage(img.logo,(W-w)/2,810+24*(1-a),w,h);out.fillStyle='#000';out.textAlign='center';out.globalAlpha=ez((lt-.35)/.35);out.font='500 45px Lora';out.fillText('Tanatología y Arte como terapia',W/2,1062);out.globalAlpha=ez((lt-.55)/.35);out.font='600 50px Lora';out.fillText('www.colorme.mx',W/2,1610);out.globalAlpha=1}
 return true};
