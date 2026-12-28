const W=1080,H=1920,T=Math.PI*2;
const CY='#9ceeea',CY2='#62dedd',CO='#ff8f7d',YE='#ffd257',TE='#2fb3ad',K='#0b0b0b';
const mk=()=>{const c=document.createElement('canvas');c.width=W;c.height=H;return c.getContext('2d')};
const out=document.getElementById('c').getContext('2d'),I=mk(),C=mk(),M=mk(),TX=mk();
const img={};const names=['logo','gcol','gink'];
window.ready=Promise.all([...names.map(n=>new Promise(r=>{const i=new Image;i.onload=()=>{img[n]=i;r()};i.src=n+'.png'})),
 document.fonts.load('500 60px Lora'),document.fonts.load('600 60px Lora'),document.fonts.load('italic 500 60px Lora')]);
const cl=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),ez=x=>1-Math.pow(1-cl(x),3),io=x=>{x=cl(x);return x*x*(3-2*x)};
const rnd=s=>{const x=Math.sin(s*127.1+3.7)*43758.5453;return x-Math.floor(x)};
const both=f=>{f(I);f(C)};
const P=d=>d instanceof Path2D?d:new Path2D(d);
// shape: knock out what is behind, fill with colour, outline in black
function S(d,col,w=13){const p=P(d);both(c=>{c.save();c.globalCompositeOperation='destination-out';c.fill(p);c.restore()});
 if(col){C.fillStyle=col;C.fill(p);C.strokeStyle=col;C.lineWidth=5;C.stroke(p)} if(w)L(p,w)}
function L(d,w=11,col=K,ctx=I){const p=P(d);ctx.strokeStyle=col;ctx.lineCap=ctx.lineJoin='round';ctx.lineWidth=w;ctx.stroke(p)}
function Kf(d){I.fillStyle=K;I.fill(P(d))}
const E=(x,y,rx,ry=rx,r=0)=>{const p=new Path2D;p.ellipse(x,y,rx,ry,r,0,T);return p};
function at(x,y,s,r,f){both(c=>{c.save();c.translate(x,y);c.rotate(r);c.scale(s,s)});f();both(c=>c.restore())}
const star=(R,r=R*.45,n=5)=>{let d='';for(let i=0;i<n*2;i++){const a=-T/4+i*T/n/2,q=i%2?r:R;d+=(i?'L':'M')+(Math.cos(a)*q).toFixed(1)+' '+(Math.sin(a)*q).toFixed(1)}return d+'Z'};
const spark=R=>`M0 ${-R}Q${R*.12} ${-R*.12} ${R*.7} 0Q${R*.12} ${R*.12} 0 ${R}Q${-R*.12} ${R*.12} ${-R*.7} 0Q${-R*.12} ${-R*.12} 0 ${-R}Z`;
const heart=R=>`M0 ${R*.9}C${-R*1.5} ${-R*.1} ${-R*.8} ${-R*1.1} 0 ${-R*.4}C${R*.8} ${-R*1.1} ${R*1.5} ${-R*.1} 0 ${R*.9}Z`;
const cloudP='M-150 60C-235 60-235-40-150-42C-150-125-40-140-10-85C40-135 135-105 125-35C205-40 215 60 135 60Z';
function sp(x,y,R,col,t,i){at(x,y,.8+.2*Math.sin(t*4+i*2),0,()=>S(spark(R),col,6))}
function shadow(x,y,w){for(let i=0;i<3;i++)L(`M${x-w+i*30} ${y+i*13}L${x+w-i*42} ${y+i*13-3}`,7,CY,C)}
function rain(x,y,w,h,t,n){for(let i=0;i<n;i++){const u=(rnd(i+5)+t*.75)%1,px=x+(i+.5)/n*w+rnd(i)*20-10,py=y+u*h;L(`M${px} ${py}l-5 34`,9,i%3?CY2:TE,C)}}
function cloud(x,y,s,dark){at(x,y,s,0,()=>{S(cloudP,dark?CY:'#fff',12);
 if(dark)for(let i=0;i<9;i++)L(`M${-140+i*31} ${42-(i%2)*8}L${-105+i*27} ${-25-(i%3)*14}`,8)})}
// ---------- scenes (art lives in y 700..1480)
const A=[];
A[3]=t=>{ // corazón partido + osito
 L('M90 770Q540 860 990 765',7);const sw=.05*Math.sin(t*3),gap=20+45*ez((t-.5)/.6);
 at(480-gap,815,.86,sw+.05,()=>{S('M0 380C-260 210-290-10-130-10C-60-10-20 30 0 70L-34 130L20 190L-26 250L10 310Z',CO);S('M-120-45L-96-46L-94 14L-118 15Z',YE,8)});
 at(500+gap,815,.86,-sw-.05,()=>{S('M0 380C260 210 290-10 130-10C60-10 20 30 0 70L-34 130L20 190L-26 250L10 310Z',CY);S('M100-45L124-46L126 14L102 15Z',YE,8)});
 shadow(815,1462,150);
 at(815,1290,1,.025*Math.sin(t*2.4),()=>{S(E(-62,-172,34),CY);S(E(62,-172,34),CY);S(E(0,62,100,104),CY);S(E(0,70,56,62),'#fff',8);S(E(-98,20,30,62,.5),CY);S(E(98,20,30,62,-.5),CY);S(E(-72,142,50,36,-.2),CY);S(E(72,142,50,36,.2),CY);
  S(E(0,-96,104,92),CY);S(E(0,-68,42,32),'#fff',8);Kf(E(-38,-108,8,10));Kf(E(38,-108,8,10));Kf(E(0,-80,13,9));L('M-16-52Q0-64 16-52',7);S('M0 0L-46-20L-46 24ZM0 0L46-20L46 24Z',CO,9)});
 at(240,1330,1,0,()=>{ // botitas de niño
  shadow(20,132,120);for(const x of[-70,60])at(x,0,1,0,()=>{S('M-48-90L38-94L40 30Q104 40 100 118L-50 120Z',CY2);S('M-58-128L48-132L48-88L-58-84Z','#fff',11);L('M-44 92L92 90',7)})});
};
A[5]=t=>{ // planes y globo desinflado
 shadow(390,1462,230);
 at(390,1130,1,-.04+.01*Math.sin(t*2),()=>{S('M-230-310L230-316L236 312L120 318L-226 316Z','#fff',14);S('M-60-345L60-347L66-290L-66-288Z',CY2,11);
  I.fillStyle=K;I.font='italic 500 58px Lora';I.textAlign='center';I.fillText('Mis planes',0,-212);L('M-130-190Q-60-176 0-190T130-192',8,CY2,C);
  for(let i=0;i<4;i++){const y=-120+i*104;S(`M-180 ${y}l52-2l2 52l-52 2Z`,'#fff',10);L(`M-92 ${y+28}q40-14 80 0t80 0t${i%2?50:90}-4`,8);}
  const u=cl((t-.6)/.5);both(c=>0);if(u>0)for(let i=1;i<4;i++){const v=cl(u*3-i+1);if(v>0)L(`M-104 ${12+i*104-104}L${-104+290*v} ${8+i*104-104-8*v}`,13,CO,C)}});
 const d=ez(t/1.4);shadow(830,1462,120);
 L(`M800 ${1240+100*d}Q770 1400 850 1420T900 1452`,6);
 at(830,1130+180*d,1,.25*d+.03*Math.sin(t*3),()=>{at(0,0,1,0,()=>{both(c=>c.scale(1+.12*d,1-.24*d));S('M0 118C-120 60-130-125 0-128C130-125 120 60 0 118Z',CY)});L('M-46-52Q-34-84-6-88',8,'#fff',C);S('M-16 112L16 112L0 88Z',CY,9);if(d>.6)L('M-20 74L-8 40M14 78L18 44',7)});
};
function chair(x,m,col){at(x,0,1,0,()=>{both(c=>c.scale(m,1));L('M70 1290L62 1455M-68 1290L-76 1455M42 1290L38 1420M-40 1290L-44 1420',13);S('M58 960Q60 936 78 938Q98 940 96 964L88 1285L50 1285Z',col,12);S('M-88 1262L94 1258L98 1296L-92 1300Z',col,12)})}
const dog='M690 1455L700 1360C690 1330 694 1300 716 1290C770 1276 810 1290 850 1276C862 1240 856 1200 884 1186C912 1174 936 1184 946 1204L986 1218Q992 1240 966 1248L934 1254C930 1300 926 1330 914 1356L916 1455M886 1455L880 1376C840 1386 790 1384 744 1376L728 1455M700 1300C660 1290 650 1250 664 1222M884 1190C860 1200 858 1240 872 1258';
function W_(d,w=6){I.save();I.globalCompositeOperation='destination-out';L(d,w);I.restore()}
// ---------- personajes editoriales: extremidades de grosor variable + siluetas unidas
function limb(p){const q=new Path2D,n=p.length,g=i=>p[Math.max(0,Math.min(n-1,i))];for(let i=0;i<n-1;i++){const a=g(i-1),b=g(i),c=g(i+1),d=g(i+2),N=Math.max(6,Math.ceil(Math.hypot(c[0]-b[0],c[1]-b[1])/5));
 for(let j=0;j<=N;j++){const t=j/N,f=k=>.5*(2*b[k]+(c[k]-a[k])*t+(2*a[k]-5*b[k]+4*c[k]-d[k])*t*t+(3*b[k]-a[k]-3*c[k]+d[k])*t*t*t),r=Math.max(3,f(2)/2),x=f(0),y=f(1);q.moveTo(x+r,y);q.arc(x,y,r,0,T)}}return q}
function U(parts,col,w=10,pat){parts=(Array.isArray(parts)?parts:[parts]).map(P);
 for(const p of parts)both(c=>{c.save();c.globalCompositeOperation='destination-out';c.fill(p);c.restore()});
 for(const p of parts){L(p,2*w);I.save();I.translate(3.5,4.5);L(p,2*w);I.restore();if(col==K){I.fillStyle=K;I.fill(p)}}
 if(col!=K)for(const p of parts){I.save();I.globalCompositeOperation='destination-out';I.fill(p);I.restore();if(col&&col!='#fff'){C.fillStyle=col;C.fill(p)}}
 if(pat)for(const p of parts){I.save();C.save();I.clip(p);C.clip(p);pat();I.restore();C.restore()}}
let BD=[];
function body(d,...a){U(d,...a);BD.push([P(d),I.getTransform()])}
function SL(p,col,w,pat){U(limb(p),col,w,pat);const a=p[0],b=p[1],l=Math.hypot(b[0]-a[0],b[1]-a[1]),q=a[2]*.28,x=a[0]-(b[0]-a[0])/l*q,y=a[1]-(b[1]-a[1])/l*q-4;
 for(const[d,m]of BD){I.save();const now=I.getTransform();I.setTransform(m);I.clip(d);I.setTransform(now);I.globalCompositeOperation='destination-out';I.fill(E(x,y,a[2]*.5+12));I.restore()}}
const dash=()=>{for(let i=0;i<34;i++)for(let j=0;j<62;j++){const x=-300+i*40+(j%2)*20,y=-300+j*34;L(`M${x} ${y}l${9+6*rnd(i*31+j)} ${13-5*rnd(i+j*17)}`,6)}};
const stripes=(col=K,w=9,g=36)=>()=>{const c=col==K?I:C;for(let j=-12;j<66;j++)L(`M-500 ${j*g}Q200 ${j*g+34} 1300 ${j*g-10}`,w,col,c)};
const smudge=(x,y,r)=>{C.fillStyle=CO;C.fill(E(x,y,r*1.2,r,-.3))};
function HN(x,y,r,s=1,pose='rel',m=1){at(x,y,s,r,()=>{both(c=>c.scale(1,m));
 if(pose=='fist'){U([limb([[-34,0,34],[-8,0,40],[14,0,58]])],'#fff',7);L('M8-18Q30-20 34-12M10-4Q34-6 38 2M10 11Q32 10 34 18',6);return}
 const o=pose=='open',F=[[60,-1],[72,-.35],[68,.3],[52,1]].map(([l,a],i)=>{const an=a*(o?.42:.12)+(o?0:.12),y0=-17+i*11.5;return limb([[24,y0,16],[24+l*.55*Math.cos(an),y0+l*.55*Math.sin(an),14],[24+l*Math.cos(an+(o?-.1:.28)),y0+l*Math.sin(an+(o?-.1:.28)),10]])});
 U([limb([[-34,0,30],[-6,0,40],[24,1,48]]),limb(o?[[0,-14,18],[14,-42,16],[30,-66,11]]:[[0,-12,18],[22,-32,15],[48,-36,11]]),...F],'#fff',7);
 if(!o)L('M40-10L66-6M40 2L68 8M38 14L62 21',5)})}
function FT(x,y,r,m=1,col=K){at(x,y,1,r,()=>{both(c=>c.scale(m,1));U(limb([[0,-46,34],[0,-14,34]]),'#fff',8);
 U('M-24-22C-10-8 14-18 24-24C40-8 78-6 98 6Q108 18 92 22L-20 22Q-34 6-24-22Z',col,7);if(col==K)W_('M-14 12L82 13',4);else L('M-22 12L94 13',6)})}
function HD(x,y,s,r,o={}){at(x,y,s,r,()=>{const h=o.sway||0,k=o.hair||'long',hc=o.hc,HF=p=>hc?U(p,hc,7):Kf(p),HL=(d,w)=>hc?L(d,w):W_(d,w);
 if(o.flip)both(c=>c.scale(-1,1));
 if(k=='long')HF(`M14-94C-58-108-108-62-102 2C-98 44-${134-h} 72-${142-h*1.4} 124C-${150-h*1.6} 178-${110-h} 214-${84-h} 196C-104 190-100 170-84 176C-40 188-10 150-22 104C-28 80-20 60-20 40L44-40C62-70 46-88 14-94Z`);
 if(k=='pony'){HF(`M-20-84C-60-140-130-130-${160+h}-70C-${190+h}-14-${150+h} 40-${190+h} 74C-120 82-86 10-96-26C-92-56-60-60-40-50Z`);HF('M10-90C-50-98-76-50-62 8L-20 30L40-50Z')}
 if(k=='short')Kf('M10-92C-60-100-84-40-62 24L-30 34L30-50Z');
 if(k=='bob')HF('M12-94C-64-104-106-56-98 4C-94 40-98 58-88 72C-54 90-24 78-18 50L44-40C62-70 46-88 12-94Z');
 if(k=='crop')Kf('M12-92C-50-98-68-52-60-10C-58 8-54 22-46 28L-28 10L30-50Z');
 if(k=='bun'){HF(E(-64,-74,34,31));HF('M12-92C-54-100-74-52-64-8C-60 14-52 28-40 32L-24 10L30-50Z');L('M-80-84Q-64-98-50-80M-78-66Q-64-56-50-66',5)}
 if(k=='afro')for(const[a,b,c]of[[-70,-20,40],[-76,-66,42],[-40,-104,44],[10,-116,44],[52,-94,40],[-52,20,32],[66,-58,26]])Kf(E(a,b,c));
 if(o.neck!==0)U([limb([[-10,34,40],[-16,o.nl||104,46]])],'#fff',9);
 U(['M-42-44C-52 8-40 40-6 62C14 73 34 64 42 42C52 14 50-14 46-46C30-74-28-74-42-44Z'],'#fff',9);
 if(o.neck!==0){I.save();I.globalCompositeOperation='destination-out';I.fill(limb([[-12,38,34],[-15,70,38]]));I.restore();L('M-6 62C10 72 32 66 41 44',9)}
 smudge(-12,24,13);smudge(41,20,7);
 if(k=='scarf'){U('M-50 6C-72-60-30-104 16-98C54-94 66-58 52-30C22-46-22-34-50 6Z',o.cap||CO,9);if(!o.cap)U('M-48-2C-92-4-104 26-120 54C-92 62-62 40-44 14Z',CO,8);L('M-34-28C-20-60 10-70 40-66M-20-80Q10-92 34-82',6);}
 else if(k=='crop'){Kf('M-50 16C-66-40-44-90 10-94C54-94 66-64 52-34C30-46 0-52-24-44C-32-26-38-4-50 16Z');W_('M-34-60C-20-80 0-84 20-82M-46-34C-42-50-36-58-28-66',5)}
 else if(k=='afro'){for(const[a,b,c]of[[-46,-50,28],[-20,-72,30],[18,-74,29],[46,-56,20]])Kf(E(a,b,c));W_('M-84-70q10-16 24-6M-50-112q14-12 28 0M4-126q14-10 28 2M-84-22q8-14 22-6M-30-80q12-10 24 0M46-100q14-6 20 8',5)}
 else{HF('M-48 26C-66-36-46-86 8-92C50-94 68-60 56-22C48-44 30-56 10-58C-6-30-28-22-34-4C-38 6-44 14-48 26Z');
  if(k!='short'){HL('M-6-80C-40-74-64-46-66-6M16-82C-6-78-34-58-46-30',5);if(k=='long')HL(`M-80 6C-82 50-${110-h} 78-${116-h} 126M-60 40C-58 80-${84-h} 110-${84-h} 150`,5)}
  else{for(const[a,b,c]of[[-44,-62,26],[-14,-88,28],[24,-88,27],[48,-62,20],[-60,-26,22]])Kf(E(a,b,c));W_('M-54-64q10-14 22-4M-22-94q12-10 24 0M18-94q12-8 22 4',5)}}
 if(o.beard){Kf('M-44 6C-46 50-20 76 8 76C36 74 50 46 48 18C40 34 34 28 18 30C-6 30-28 34-44 6Z')}
 const up=o.eyes=='up';if(up){Kf(E(4,-6,6,8));Kf(E(35,-8,6,8))}else{L('M-8-1Q3 10 15 1M27 0Q35 8 45-2',7.5)}
 L(o.sad?'M-10-16Q0-25 14-27M28-28Q38-27 47-19':'M-10-21Q2-31 14-25M28-27Q38-32 47-24',7);
 if(o.glasses){L(E(4,0,16,15),5);L(E(38,-1,12,14),5);L('M20-2L27-3M-12-2L-34-6',5)}
 L('M21-12C22 4 34 12 30 20C26 25 20 25 15 22',6.5);
 if(o.beard)U('M8 41Q22 46 38 38Q34 56 20 56Q10 54 8 41Z','#fff',4);
 else if(o.laugh)U('M4 36Q22 42 40 33Q38 56 20 56Q8 54 4 36Z',CO,6);
 else L(o.sad?'M12 45Q22 37 33 42':'M7 38Q22 51 37 35',7);
 if(o.tear!=null)U(`M0 ${8+o.tear*15}q-11 17 0 21q11-4 0-21Z`,CY2,4)})}
// figura sentada de perfil; cadera en 0,0; piso en y=175
function sit(o={}){const top=o.top||CY,br=o.br||0;
 if(o.back)o.back();
 FT(244,153,0,1);U(limb([[20,0,120],[130,4,104],[222,22,96],[240,90,88],[238,134,96]]),'#fff',10,o.pants===K?null:dash);
 FT(202,153,0,1);U(limb([[0,0,136],[110,-8,116],[190,10,104],[206,80,94],[198,134,104]]),o.pants||'#fff',10,o.pants?null:dash);
 body(`M-74 52C-112-70-96-${200+br} 0-${238+br}C70-${262+br} 124-${196+br} 110-120L96 40Q0 78-74 52Z`,top,10,o.tp);
 HD(o.hx??66,(o.hy??-338)-br,o.hs||1.02,o.hr??.28,o.head||{sad:1});
 if(o.arm){if(o.hand)o.hand();U(limb(o.arm),top,10,o.tp);both(c=>{});}}
const bench=(x,y,w,h,col)=>U(`M${x} ${y}L${x+w} ${y-4}L${x+w+4} ${y+h}L${x-3} ${y+h+2}Z`,col,10);
const garl=(t)=>{both(c=>c.save());both(c=>c.translate(0,-22));L('M40 700Q280 800 540 735T1040 700',7);const cs=[CO,CY,YE,TE];for(let i=0;i<9;i++){const x=90+i*112,u=(x-40)/500,y=x<540?700*(1-u)**2+2*(1-u)*u*800+u*u*735:735*(2-u)**2+2*(2-u)*(u-1)*670+(u-1)**2*700;at(x,y+4,1,.12*Math.sin(t*5+i),()=>S('M-8 0L8 0Q26 28 0 48Q-26 28-8 0Z',(Math.floor(t*4)+i)%4?cs[i%4]:'#fff',8))}both(c=>c.restore())};
const SCN={
fiesta(t){garl(t);const s=Math.sin(t*4.2),c2=Math.cos(t*4.2),h=16*s;shadow(330,1472,170);shadow(770,1472,150);
 at(545,1465,.95,.025*s,()=>{both(c=>c.translate(-545,-1465));
 // ella
 HN(96,870+8*s,-1.75,1,'open',-1);
 SL([[262,985,70],[160,1010,58],[112,930,44],[100,885+8*s,36]],YE,10,stripes(CO,12,38));
 FT(292,1442,0,-1);U(limb([[300,1270,70],[286,1350,54],[292,1410,40]]),'#fff',9);
 FT(438+h,1410,.7,1);U(limb([[390,1260,74],[470,1335,56],[440+h,1390,38]]),'#fff',9);
 HD(292,868,1.02,-.16+.03*s,{hair:'pony',laugh:1,sway:14*s});
 body(`M228 965C262 938 336 936 366 970C376 1060 404 1130 ${520+h*2} 1262C${470+h} 1300 420 1282 380 1310C330 1332 290 1300 240 1316C200 1318 170 1300 ${142+h} 1282C214 1180 240 1070 228 965Z`,YE,10,stripes(CO,12,38));
 L(`M330 1120Q350 1220 ${384+h} 1290M286 1130Q270 1230 ${238+h} 1300`,7);
 // el
 HN(1000,868-8*s,-1.4,1,'open');
 FT(985,1196+h,-1.75,1,CO);U(limb([[800,1215,118],[886,1300,96],[950,1262,74],[976,1210+h,60]]),K,8);
 FT(716,1440,0,-1,CO);U(limb([[770,1215,124],[748,1330,98],[716,1412,80]]),K,8);
 HD(800,846,1.02,.12+.03*c2,{hair:'short',beard:1,flip:1});
 body(`M716 965C760 930 850 930 884 966C900 1060 884 1150 ${880+h} 1236Q790 1256 706 1232C708 1130 696 1050 716 965Z`,CY,10);
 SL([[868,985,76],[960,1020,62],[992,940,46],[1000,888-8*s,38]],CY,10);
 SL([[738,985,76],[660,1040,64],[592,960,46],[566,905,38]],CY,10);
 HN(560,896,-1.95,1,'fist');
 SL([[344,988,68],[430,1040,58],[506,970,44],[536,915,36]],YE,10,stripes(CO,12,38));HN(540,898,-1.25,.98,'fist')});
 const cs=[CO,CY,YE,TE];for(let i=0;i<14;i++){const x=[50,100,540,600,500,1010,1040,560][i%8]+rnd(i)*26,y=840+((rnd(i+30)*580+t*120)%580);if(Math.abs(x-560)<70&&y<1060)continue;at(x,y,1,i+t*2,()=>L('M-10 0L10 0',10,cs[i%4],C))}},
sola(t){const br=5*Math.sin(t*2.6);rain(250,880,560,540,t,11);shadow(530,1474,300);cloud(520,775,1.2,true);
 FT(806,1446,0,1);U(limb([[470,1400,130],[610,1330,112],[748,1170,96],[790,1290,86],[800,1400,96]]),'#fff',10,dash);
 body(`M300 1452C230 1290 280 1120 ${430+br} 1080C540 1052 640 1110 628 1230C620 1330 610 1400 590 1456Q440 1480 300 1452Z`,CY,10);
 L('M346 1300Q340 1220 384 1160M390 1430Q470 1440 520 1400',7);
 FT(742,1446,0,1);U(limb([[440,1396,146],[580,1320,124],[694,1172,104],[728,1290,92],[736,1400,104]]),'#fff',10,dash);
 HD(640,1068+br,1.16,.52,{sad:1,neck:0,tear:(t*.7)%1,sway:3*Math.sin(t*2)});
 HN(812,1300,.35,1.05,'rel');SL([[430,1190+br,118],[500,1330,112],[640,1356,84],[784,1300,52]],CY,10);L('M470 1262Q500 1300 540 1312',6)},
silla(t){const f=1+.09*Math.sin(t*13);shadow(260,1474,190);shadow(650,1474,170);shadow(930,1474,120);
 at(925,8,1,0,()=>chair(0,1,CY));S('M984 936Q1006 918 1036 938L1030 1110L996 1112Z',CO,10);L('M994 988L1030 986M996 1038L1028 1036',8,'#fff',C);L('M1000 1114l-2 24M1014 1114l0 24M1026 1112l2 24',6);
 at(212,1295,1,0,()=>sit({br:3*Math.sin(t*2.4),hr:.42,hx:84,hy:-330,head:{sad:1,sway:3*Math.sin(t*2)},back(){at(-20,-1292,1,0,()=>chair(0,-1,YE))}}));
 L('M450 1200L440 1460M838 1200L850 1460',14);bench(396,1166,496,38,'#fff');for(let i=0;i<9;i++)L(`M${420+i*52} 1202l30-30`,7,CY,C);
 S('M660 1000L800 996L804 1160L662 1162Z','#fff',11);S('M682 1022L780 1018L783 1138L684 1141Z',CY,7);at(732,1082,1,0,()=>S(heart(31),CO,8));
 S('M828 1070L872 1069L874 1162L828 1163Z',YE,10);L('M850 1068L851 1050',7);at(851,1052,.85,.08*Math.sin(t*7),()=>S(`M0 0C-34-26-12-56 0 ${-86*f}C12-56 34-26 0 0Z`,CO,9));
 for(let i=0;i<6;i++){const a=-T/4+(i-2.5)*.5,q=112+8*Math.sin(t*9);L(`M${851+Math.cos(a)*92} ${1012+Math.sin(a)*92}L${851+Math.cos(a)*q} ${1012+Math.sin(a)*q}`,8,YE,C)}
 HN(560,1136,.05,1.05,'rel');SL([[262,1110,104],[330,1196,98],[450,1160,68],[534,1136,48]],CY,10)},
camino(t){const s=Math.sin(t*5),b=6*Math.abs(Math.cos(t*5));shadow(470,1474,240);
 at(20,0,1,0,()=>{L(dog,11,CY2,C);L('M906 1212l2 2',11,CY2,C);S('M852 1268Q890 1290 932 1270L930 1290Q890 1312 850 1290Z',CO,9);at(890,1318,1,.1*s,()=>{S(E(0,0,17),YE,8);at(0,0,.25,0,()=>Kf(heart(34)))})});
 at(150,1455,1,.2,()=>{L('M-36-270L-36-404L44-404L44-270',13);U('M-105-250Q-105-275-80-275L84-277Q108-277 108-252L104-30Q104-10 84-10L-80-8Q-102-8-102-30Z',CY,10);L('M-62-272L-60-12M66-272L66-12',8);at(2,-150,.8,-.1,()=>{S('M-50-36L50-36L50 36L-50 36Z','#fff',10);L('M-32 4L0-22L34 4M-22 0L-20 24L22 22L24 0',8)});at(4,-60,1,.2,()=>S(star(30),YE,8));Kf(E(-70,2,17));Kf(E(72,0,17))});
 at(0,-b,1,0,()=>{
 HN(270,1078,2.75,1,'fist');
 SL([[440,970,96],[380,1080,88],[310,1080,56]],CY,10);
 FT(340-26*s,1412+b,.42,1);U(limb([[480,1200,124],[440-10*s,1310,108],[352-26*s,1388,96]]),'#fff',10,dash);
 FT(634+26*s,1446+b,-.04,1);U(limb([[540,1200,128],[606+10*s,1300,112],[628+26*s,1404,108]]),'#fff',10,dash);
 HD(540,832,1.08,.1+.02*s,{sad:1,sway:-14-10*s});
 body('M428 962C476 916 576 914 616 962C640 1050 640 1150 630 1226Q520 1250 414 1224C404 1130 404 1040 428 962Z',CY,10);L('M452 1220Q446 1170 434 1140M600 1220Q606 1180 602 1150',7);
 U(limb([[466,950,46],[530,968,52],[592,942,46]]),CO,9);U(limb([[470,966,44],[424-14*s,1020,52],[360-26*s,1036+8*s,58]]),CO,9);
 L(`M740 1096Q800 ${1240+10*s} 880 1284`,8);HN(724,1088,.2,1,'fist');SL([[588,1000,96],[628,1090,86],[700,1088,50]],CY,10)})},
diagnostico(t){const n=(t*620)%1500;I.save();
 let d='M20 800L250 800L286 770L320 800L360 800L392 690L436 880L470 800L640 800L676 772L708 800L748 800L780 700L824 878L858 800L1060 800';C.save();C.beginPath();C.rect(0,600,Math.min(1080,t*900),400);C.clip();L(d,13,CY2,C);C.restore();I.restore();
 shadow(520,1474,330);U('M270 1300L800 1294L806 1350L268 1354Z',CY,10);L('M310 1354L300 1460M760 1350L772 1460',14);
 U('M250 1268L560 1262L566 1302L252 1306Z','#fff',9);
 at(430,1262,1,0,()=>{sit({br:4*Math.sin(t*2.4),hr:.42,hx:80,head:{sad:1,sway:3*Math.sin(t*2)}});});
 at(790,1120,1,.1+.015*Math.sin(t*3),()=>{U('M-94-128L96-132L100 120L-90 126Z','#fff',10);S('M-66-100L-46-100L-46-120L-20-120L-20-100L0-100L0-74L-20-74L-20-54L-46-54L-46-74L-66-74Z',CO,7);L('M24-92L70-94M22-66L68-68M-62-14L66-18M-62 18L62 14M-60 50L68 46M-60 82L10 80',8)});
 HN(684,1150,.0,1.05,'fist');SL([[474,1066,106],[530,1176,100],[610,1176,70],[660,1152,46]],CY,10)},
tratamiento(t){shadow(300,1474,260);shadow(830,1474,190);const br=3*Math.sin(t*2.2);
 L('M84 760L84 1462M36 1462L134 1460M50 762L122 760',11);U('M52 784L118 782L122 890Q86 914 50 892Z',CY2,9);L('M66 830L104 829',6,'#fff',C);const dr=(t*1.3)%1;U(E(85,926+dr*46,6,9),CY2,4);
 U('M150 1462L128 1060C126 960 262 950 276 1050L300 1290L300 1462Z',YE,10);
 FT(552,1448,0,1);U(limb([[300,1300,140],[430,1296,124],[520,1322,116],[540,1400,116]]),CY,10,stripes(TE,9,34));
 body(`M212 1330C186 1200 206 1100 290 ${1070-br}C370 1056 410 1110 402 1190L396 1300Q300 1340 212 1330Z`,'#fff',10,stripes(CO,10,34));
 HD(330,952-br,1.04,.02,{hair:'scarf'});
 L(`M84 976Q110 1300 260 1236T470 1200`,7,TE,I);
 // acompañante
 at(822,1296,1,0,()=>{both(c=>c.scale(-1,1));sit({br:br,hr:.16,hx:70,head:{sway:3*Math.sin(t*2)},back(){U('M-84 60L70 56L74 96L-86 98Z',CO,9);L('M-60 98L-72 172M48 96L58 172',13)}})});
 HN(556,1186,.12,1.05,'rel');SL([[290,1130,88],[350,1220,84],[450,1204,58],[524,1182,42]],'#fff',10,stripes(CO,10,34));
 HN(620,1172,3.0,1.05,'rel',-1);SL([[782,1110,104],[740,1210,96],[690,1186,62],[646,1170,46]],CY,10);
 for(let i=0;i<3;i++){const u=(t*.45+i/3)%1;at(585+18*Math.sin(t*3+i*2),1080-u*250,Math.sin(u*Math.PI)*1.1,.25*Math.sin(t*2+i),()=>S(heart(26),[CO,YE,CY][i],8))}},
dinero(t){const s=Math.sin(t*2.6),sh=6*Math.sin(t*2.6);shadow(540,1474,220);
 for(let i=0;i<7;i++){const x=[130,250,930,830,170,900,985][i],u=(rnd(i+3)+t*.16)%1,y=730+u*640;at(x+16*Math.sin(t*2+i),y,Math.min(1,6*u,6*(1-u)),.35*Math.sin(t*2+i*1.7),()=>{if(i%3==2){U(E(0,0,34,36),YE,8);I.fillStyle=K;I.font='600 46px Lora';I.textAlign='center';I.fillText('$',0,16)}else{U('M-38-56L40-58L38 48L26 38L13 50L0 38L-13 50L-26 38L-38 50Z','#fff',8);L('M-22-34L22-35M-22-14L22-15',6);L('M-22 10L22 8',8,CO,C)}})}
 FT(656,1446,0,1,CO);U(limb([[600,1190,136],[640,1310,116],[650,1408,112]]),K,8);
 FT(426,1446,0,-1,CO);U(limb([[482,1190,136],[446,1310,116],[432,1408,112]]),K,8);W_('M542 1260L542 1310',6);
 HD(556,836+sh,1.08,.16+.03*s,{sad:1,sway:6*s});
 body(`M424 ${972+sh}C476 ${922+sh} 598 ${922+sh} 650 ${972+sh}C672 1060 660 1150 654 1216Q540 1246 428 1216C416 1130 404 1050 424 ${972+sh}Z`,CY,10);
 for(const m of[1,-1])at(540,0,1,0,()=>{both(c=>c.scale(m,1));U(`M104 1232L182 1240L${204+4*s} 1372Q166 1404 126 1378Z`,'#fff',9);L('M134 1290L186 1286M136 1322L192 1316M150 1350l30-3',5);
  HN(176,1240,2.5,.98,'fist');SL([[92,1000+sh,100],[214,1100,92],[206,1206,56]],CY,10)})},
rumbo(t){const u=ez(t/2.3),s=Math.sin(t*2.6);shadow(420,1474,220);
 const sx=800+110*u,sy=930-150*u;L(`M${sx-6} ${sy+70}Q${sx-60} ${sy+150} ${sx-24} ${sy+210}T${sx-70} ${sy+310}`,6);
 at(sx,sy,1.12,.12*s,()=>{S(star(78,40),YE,11)});sp(660,740,24,CY,t,1);sp(985,1010,22,CO,t,2);sp(930,1180,28,CY,t,4);
 FT(290,1424,.4,1);U(limb([[420,1200,124],[370,1320,106],[300,1404,96]]),'#fff',10,dash);
 FT(498,1446,0,1);U(limb([[474,1200,128],[500,1310,112],[494,1404,106]]),'#fff',10,dash);
 HN(258,1168,2.2,1,'rel');SL([[390,1000,96],[320,1090,86],[272,1150,50]],CY,10);
 HD(478,848,1.08,-.26,{sad:1,eyes:'up',sway:8*s});
 body('M362 976C404 922 510 916 556 962C584 1050 572 1150 562 1224Q460 1250 350 1222C340 1130 336 1050 362 976Z',CY,10);L('M386 1216Q382 1170 372 1140M536 1218Q542 1180 540 1150',7);
 HN(722,846-6*s,-.75,1.05,'open');SL([[530,1000,98],[618,970,84],[704,866-6*s,48]],CY,10)},
abrazo(t){const b=1+.01*Math.sin(t*3);at(540,1480,b,0,()=>{both(c=>c.translate(-540,-1480));shadow(540,1478,360);
 HD(556,900,1.72,-.2+.03*Math.sin(t*1.5),{tear:(t*.5)%1,sway:6*Math.sin(t*1.6),nl:150});
 U('M214 1476C190 1300 250 1170 420 1124C500 1106 580 1106 660 1124C830 1170 890 1300 866 1476Q540 1498 214 1476Z',CY,12);
 U(limb([[430,1128,56],[530,1166,64],[640,1126,56]]),CY2,10);
 HN(366,1266,3.75,1.5,'rel',-1);U(limb([[800,1290,150],[770,1392,150],[600,1392,136],[404,1290,82]]),CY,12);
 HN(716,1262,-.6,1.5,'rel');U(limb([[280,1290,150],[310,1392,150],[480,1392,136],[678,1290,82]]),CY,12);
 L('M322 1330Q330 1370 366 1390M590 1370Q560 1392 530 1396M760 1330Q750 1366 720 1384',8)});
 for(let i=0;i<8;i++){const u=(t*.38+i/8)%1,q=i%2?1:-1,x=540+q*(330+rnd(i)*110)+18*Math.sin(t*3+i),y=1160-u*420;at(x,y,1.15*Math.sin(u*Math.PI),.3*Math.sin(t*2+i),()=>S(heart(32),[CO,YE,CY][i%3],8))}},
paraguas(t){const s=Math.sin(t*3);shadow(540,1474,220);rain(60,880,300,560,t,9);cloud(205,775,.88,true);
 for(let i=0;i<12;i++)at(905,790,1,t*.3+i*T/12,()=>L(`M0-104L0 ${-132-(i%2)*16}`,13,i%2?CO:YE,C));U(E(905,790,82),YE,10);L('M872 782Q882 770 892 782M922 782Q932 770 942 782M872 812Q906 846 938 810',8);
 at(540,1455,1,.03*s,()=>{both(c=>c.translate(-540,-1455));
 at(466,712,1.02,-.03,()=>{U('M-270 196C-258 40-130-20 0-20C130-20 258 40 270 196Q226 152 180 196Q134 154 90 196Q45 154 0 196Q-45 154-90 196Q-134 154-180 196Q-226 152-270 196Z',CY,10);
  U('M0-20C130-20 258 40 270 196Q226 152 180 196Q134 154 90 196Q45 154 0 196Z',YE,10);L('M0-20C-64 30-90 100-90 194M0-20C-140 20-174 100-180 194M0-20C64 30 90 100 90 194M0-20C140 20 174 100 180 194M0-20L0-50',8)});
 FT(404-14*s,1384,.62,1);U(limb([[546,1210,118],[500-8*s,1310,100],[420-14*s,1366,88]]),'#fff',10,dash);
 FT(610,1446,0,1);U(limb([[604,1210,122],[620,1316,106],[606,1408,104]]),'#fff',10,dash);
 HD(612,944,.98,.06+.03*s,{sway:8*s});
 body('M504 1062C548 1022 640 1022 682 1064C700 1130 694 1180 688 1234Q590 1256 492 1232C486 1170 484 1120 504 1062Z',CY,10);L('M520 1228Q518 1190 508 1166M664 1228Q668 1196 666 1172',7);
 HN(850,1010-14*s,-.65,1,'open');SL([[656,1092,90],[746,1128,78],[830,1028-14*s,44]],CY,10);
 L('M472 906L452 1290Q448 1322 422 1318',11);SL([[534,1092,90],[506,1190,80],[470,1150,48]],CY,10);HN(458,1116,-.12,1.05,'fist')});
 at(985,985,1,.1*s,()=>S(heart(26),CO,8));sp(930,1180,32,YE,t,1);sp(990,1110,20,CO,t,2);sp(900,1330,24,CY,t,3)}};
// ---------- figura estilizada: esqueleto con proporciones fijas
const LEG=203,ARM=113,LW=6.5;
function ik(a,b,l,s){const dx=b[0]-a[0],dy=b[1]-a[1],D=Math.hypot(dx,dy)||1,d=Math.min(D,l*1.985),u=dx/D,v=dy/D,h=Math.sqrt(Math.max(0,l*l-d*d/4));
 return[[a[0]+u*d/2+v*h*s,a[1]+v*d/2-u*h*s],[a[0]+u*d,a[1]+v*d]]}
const mid=(a,b,t)=>[a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t];
// tubo con codo/rodilla definidos (no infla la articulación)
function bone(a,k,b,w0,w1,w2){const m1=mid(a,k,.55),m2=mid(k,b,.45);return limb([[...a,w0],[...m1,(w0+w1)/2],[...mid(a,k,.93),w1],[...mid(k,b,.09),w1],[...m2,(w1+w2)/2],[...b,w2]])}
function shoe3(x,y,r,m,col=K){at(x,y,1,r,()=>{both(c=>c.scale(m,1));U(limb([[0,-34,20],[0,2,19]]),'#fff',LW);U('M-15-6C-6 4 10 6 22 0C36 6 56 10 66 17Q68 24 58 24L-13 24Q-20 10-15-6Z',col,4.5)})}
function leg(o,l){const[k,a]=ik(l.h||o.hip,l.a,l.bend?LEG:Math.hypot(l.a[0]-(l.h||o.hip)[0],l.a[1]-(l.h||o.hip)[1])*.5035,l.b??1);shoe3(a[0],a[1],l.f||0,l.m||1,o.shoe||K);
 const e=mid(k,a,.9);if(o.bare)U(bone(o.hip,k,e,46,33,22),'#fff',LW);else U(bone(o.hip,k,e,62,47,46),o.pants||'#fff',LW,o.pants?o.pp:dashS)}
function arm(o,m){const s=m.s||o.sh,[k,w]=ik([s[0],s[1]+18],m.w,m.st?Math.hypot(m.w[0]-s[0],m.w[1]-s[1]-18)*m.st:ARM,m.b??-FL(o)),fa=Math.atan2(w[1]-k[1],w[0]-k[0]),dr=m.r==null?0:Math.atan2(Math.sin(m.r-fa),Math.cos(m.r-fa)),r=fa+cl(dr,-.35,.35);
 const h=()=>HN(w[0]+Math.cos(r)*10,w[1]+Math.sin(r)*10,r,.66,m.p||'rel',m.m||FL(o));if(!m.over)h();
 const pts=[[s[0],s[1]+18],k,w],P1=bone(...pts,42,34,24);U(P1,o.top||CY,LW,o.tp);
 if(m.z!==-1)for(const[d,mt]of BD){I.save();const now=I.getTransform();I.setTransform(mt);I.clip(d);I.setTransform(now);I.globalCompositeOperation='destination-out';const j=mid(pts[0],k,-.06);I.fill(E(j[0],j[1],27));I.restore()}
 if(m.over)h()}
const dashS=()=>{for(let i=0;i<50;i++)for(let j=0;j<52;j++)L(`M${i*23+(j%2)*11} ${660+j*22-(i%3)*3}l5 9`,4)};
function fig(o){const h=o.hip,s=o.sh,arms=o.arms||[];
 arms.filter(a=>a.z===-1).forEach(a=>arm(o,a));
 if(!o.dress)(o.legs||[]).forEach(l=>leg(o,l));else o.legs.forEach(l=>leg({...o,bare:1},l));
 const d=[(s[0]-h[0]),(s[1]-h[1])],hx=s[0]+(o.hx??8),hy=s[1]+(o.hy??-88);
 HD(hx,hy,o.hs||.74,o.hr||0,{nl:118,...(o.head||{})});
 const t=limb([[s[0],s[1]+26,78+(o.bw||0)],[...mid(s,h,.45),72+(o.bw||0)*.6],[...mid(s,h,.68),67],[...mid(s,h,.84),72]]),hl=Math.hypot(...d),px=-d[1]/hl,py=d[0]/hl,hb=mid(s,h,.98);
 if(!o.dress)U(`M${mid(s,h,.6)[0]-px*33} ${mid(s,h,.6)[1]-py*33}L${mid(s,h,.6)[0]+px*33} ${mid(s,h,.6)[1]+py*33}L${hb[0]+px*41} ${hb[1]+py*41}L${hb[0]-px*41} ${hb[1]-py*41}Z`,o.top||CY,LW,o.tp);
 body(t,o.top||CY,LW,o.tp);
 if(!o.dress){I.save();I.clip(P(`M${mid(s,h,.7)[0]-px*33} ${mid(s,h,.7)[1]-py*33}L${mid(s,h,.7)[0]+px*33} ${mid(s,h,.7)[1]+py*33}L${hb[0]+px*41} ${hb[1]+py*41}L${hb[0]-px*41} ${hb[1]-py*41}Z`));I.globalCompositeOperation='destination-out';I.fillRect(0,0,W,H);I.restore();const q=mid(s,h,.9);L(`M${q[0]-px*36} ${q[1]-py*36}L${q[0]+px*36} ${q[1]+py*36}`,4.5)}
 U(limb([[s[0]-13,s[1]-10,24],[s[0]+13,s[1]-11,24]]),o.neck||CY2,LW);
 if(o.dress)o.dress();if(o.mid)o.mid();
 arms.filter(a=>a.z!==-1).forEach(a=>arm(o,a))}
const strS=stripes(CO,7,24);
Object.assign(SCN,{
fiesta(t){garl(t);const s=Math.sin(t*4.2),h=12*s;shadow(330,1474,130);shadow(740,1474,130);
 const cs=[CO,CY,YE,TE];for(let i=0;i<16;i++){const x=[60,110,540,560,520,1010,1030,200][i%8]+rnd(i)*40,y=830+((rnd(i+30)*600+t*120)%600);if(x>440&&y<900)continue;at(x,y,1,i+t*2,()=>L('M-9 0L9 0',9,cs[i%4],C))}
 at(540,1465,.9,.02*s,()=>{both(c=>c.translate(-540,-1465));
 const H=[330,1062];
 fig({hip:H,sh:[302,884],hr:-.16+.04*s,hx:-4,head:{hair:'pony',laugh:1,sway:12*s},top:YE,tp:strS,neck:CO,shoe:CO,legs:[{a:[448+h,1372],b:1,f:.75},{a:[306,1446],b:1}],
  arms:[{z:-1,w:[118,722+6*s],b:-1,p:'open',m:-1},{w:[532,796],b:-1,p:'rel',r:-.7}],
  dress(){U(`M297 1010C312 1000 346 1000 360 1012C372 1090 410 1160 ${452+h*1.6} 1226C${410+h} 1250 372 1236 344 1254C308 1266 280 1244 246 1256Q214 1254 ${196+h} 1236C254 1160 288 1090 297 1010Z`,YE,LW,strS);L(`M336 1080Q350 1160 ${372+h} 1234M314 1086Q300 1170 ${276+h} 1240`,5)}});
 fig({hip:[765,1058],sh:[790,878],hr:.14-.04*s,hx:4,head:{hair:'short',beard:1,flip:1},pants:K,shoe:CO,legs:[{a:[946,1300+h],b:-1,f:-1.5,m:-1},{a:[716,1446],b:-1,m:-1}],
  arms:[{z:-1,w:[978,716-6*s],b:1,p:'open'},{w:[560,800],b:1,p:'rel',r:-2.35,m:-1}]})})},
sola(t){const br=3*Math.sin(t*2.6);rain(270,880,520,540,t,11);shadow(530,1476,280);cloud(520,775,1.1,true);
 at(540,1470,1.42,0,()=>{both(c=>c.translate(-540,-1470));
 const H=[420,1424],S1=[462,1262+br];
 leg({hip:[430,1424]},{a:[668,1448],b:1});leg({hip:H},{a:[630,1448],b:1});
 const T0=limb([[S1[0]-6,S1[1]+22,76],[418,1330,74],[402,1390,72],[424,1424,76]]);
 HD(532,1212+br,.78,.62,{sad:1,tear:(t*.7)%1,sway:3*Math.sin(t*2),nl:104});
 body(T0,CY,LW);U(limb([[S1[0]-8,S1[1]-2,24],[S1[0]+16,S1[1]+8,24]]),CY2,LW);
 arm({sh:[S1[0]-4,S1[1]+4]},{w:[668,1366],b:-1,r:.25})})},
silla(t){const f=1+.09*Math.sin(t*13),br=2*Math.sin(t*2.4);shadow(260,1476,180);shadow(650,1476,170);shadow(930,1476,110);
 at(925,8,1,0,()=>chair(0,1,CY));S('M984 936Q1006 918 1036 938L1030 1110L996 1112Z',CO,8);L('M994 988L1030 986M996 1038L1028 1036',7,'#fff',C);L('M1000 1114l-2 24M1014 1114l0 24M1026 1112l2 24',5);
 at(190,8,1,0,()=>chair(0,-1,YE));
 fig({hip:[212,1238],sh:[244,1056-br],hx:34,hy:-78,hr:.42,head:{sad:1,sway:3*Math.sin(t*2)},legs:[{a:[452,1446],b:1},{a:[414,1446],b:1}]});
 L('M470 1200L460 1460M838 1200L850 1460',11);U('M430 1166L892 1162L896 1198L428 1202Z','#fff',8);for(let i=0;i<9;i++)L(`M${446+i*50} 1198l28-26`,6,CY,C);
 U('M664 1004L796 1000L800 1156L666 1158Z','#fff',8);S('M684 1024L778 1020L781 1136L686 1139Z',CY,6);at(732,1082,1,0,()=>S(heart(30),CO,7));
 U('M830 1074L870 1073L872 1158L830 1159Z',YE,7);L('M850 1070L851 1052',6);at(851,1054,.8,.08*Math.sin(t*7),()=>S(`M0 0C-34-26-12-56 0 ${-86*f}C12-56 34-26 0 0Z`,CO,8));
 for(let i=0;i<6;i++){const a=-T/4+(i-2.5)*.5,q=112+8*Math.sin(t*9);L(`M${851+Math.cos(a)*92} ${1014+Math.sin(a)*92}L${851+Math.cos(a)*q} ${1014+Math.sin(a)*q}`,7,YE,C)}
 arm({sh:[244,1056-br]},{w:[506,1140],b:-1,r:.08})},
camino(t){const s=Math.sin(t*5),b=5*Math.abs(Math.cos(t*5));shadow(480,1476,230);
 at(24,0,1,0,()=>{L(dog,10,CY2,C);L('M906 1212l2 2',10,CY2,C);S('M852 1268Q890 1290 932 1270L930 1290Q890 1312 850 1290Z',CO,8);at(890,1318,1,.1*s,()=>{S(E(0,0,17),YE,7);at(0,0,.25,0,()=>Kf(heart(34)))})});
 at(212,1455,1,.2,()=>{L('M-32-250L-32-404L40-404L40-250',10);U('M-88-240Q-88-262-66-262L68-264Q90-264 90-242L88-30Q88-10 68-10L-66-8Q-86-8-86-30Z',CY,8);L('M-52-260L-50-12M54-262L54-12',6);at(2,-148,.72,-.1,()=>{S('M-50-36L50-36L50 36L-50 36Z','#fff',10);L('M-32 4L0-22L34 4M-22 0L-20 24L22 22L24 0',8)});at(4,-60,1,.2,()=>S(star(26),YE,7));Kf(E(-60,2,14));Kf(E(62,0,14))});
 at(0,-b,1,0,()=>{L(`M752 1050Q830 ${1230+10*s} 904 1284`,6);
 fig({hip:[500,1056],sh:[512,872],hx:12,hr:.1+.02*s,head:{sad:1,sway:-16-10*s},legs:[{a:[366-26*s,1410+b],b:1,f:.45},{a:[628+26*s,1446+b],b:1}],neck:CO,
  arms:[{z:-1,w:[300,1056+b],b:1,p:'fist',r:2.5},{w:[740,1046],b:-1,p:'fist',r:.1}],
  mid(){U(limb([[492,884,30],[440-12*s,920,36],[384-22*s,922+8*s,40]]),CO,LW);U(limb([[490,870,32],[516,880,34],[540,866,32]]),CO,LW)}})})},
diagnostico(t){C.save();C.beginPath();C.rect(0,600,Math.min(1080,t*900),400);C.clip();L('M20 790L250 790L286 760L320 790L360 790L392 680L436 870L470 790L640 790L676 762L708 790L748 790L780 690L824 868L858 790L1060 790',11,CY2,C);C.restore();
 shadow(520,1476,330);U('M270 1282L820 1278L824 1318L268 1322Z',CY,8);L('M306 1322L298 1460M780 1318L790 1460',11);U('M252 1256L540 1252L544 1282L254 1286Z','#fff',7);
 const br=2*Math.sin(t*2.4),o={hip:[430,1226],sh:[458,1046-br],hx:32,hy:-78,hr:.42,head:{sad:1,sway:3*Math.sin(t*2)}};
 fig({...o,legs:[{a:[676,1428],b:1,f:.1},{a:[634,1428],b:1,f:.1}]});
 at(792,1080,.92,.1+.015*Math.sin(t*3),()=>{U('M-94-128L96-132L100 120L-90 126Z','#fff',8);S('M-66-100L-46-100L-46-120L-20-120L-20-100L0-100L0-74L-20-74L-20-54L-46-54L-46-74L-66-74Z',CO,6);L('M24-92L70-94M22-66L68-68M-62-14L66-18M-62 18L62 14M-60 50L68 46M-60 82L10 80',6)});
 arm(o,{w:[694,1120],b:-1,p:'fist',r:-.1,over:1})},
tratamiento(t){shadow(300,1476,260);shadow(830,1476,190);const br=2*Math.sin(t*2.2);
 L('M84 760L84 1462M40 1462L130 1460M52 762L118 760',8);U('M54 784L114 782L118 884Q86 906 52 886Z',CY2,7);L('M66 826L102 825',6,'#fff',C);const dr=(t*1.3)%1;U(E(85,918+dr*46,5,8),CY2,4);
 U('M168 1462L146 1050C144 960 236 954 246 1040L268 1262L420 1258L424 1462Z',YE,8);L('M270 1300L420 1296',6);
 fig({hip:[312,1232],sh:[296,1054-br],hx:10,hr:.06,head:{hair:'scarf'},top:'#fff',tp:strS,neck:'#fff',pants:CY,pp:stripes(TE,6,24),shoe:CO,legs:[{a:[548,1446],b:1},{a:[512,1446],b:1}]});
 U('M752 1262L878 1258L880 1288L750 1292Z',CO,7);L('M770 1292L758 1462M862 1288L874 1462',10);
 const o={hip:[806,1232],sh:[784,1052-br],hx:-26,hr:-.16,head:{flip:1,sway:3*Math.sin(t*2)}};
 fig({...o,legs:[{a:[604,1446],b:-1,m:-1},{a:[640,1446],b:-1,m:-1}]});
 L(`M84 966Q110 1300 260 1220T420 1190`,5,TE);
 arm({sh:[296,1054-br],top:'#fff',tp:strS},{w:[528,1156],b:-1,r:.15});arm(o,{w:[566,1150],b:1,r:2.95,m:-1});
 for(let i=0;i<3;i++){const u=(t*.45+i/3)%1;at(545+18*Math.sin(t*3+i*2),1070-u*250,Math.sin(u*Math.PI)*1.1,.25*Math.sin(t*2+i),()=>S(heart(26),[CO,YE,CY][i],7))}},
dinero(t){const s=Math.sin(t*2.6),sh=4*s;shadow(540,1476,190);
 for(let i=0;i<8;i++){const x=[150,270,930,840,180,900,985,250][i],u=(rnd(i+3)+t*.16)%1,y=730+u*640;at(x+16*Math.sin(t*2+i),y,Math.min(1,6*u,6*(1-u)),.35*Math.sin(t*2+i*1.7),()=>{if(i%3==2){U(E(0,0,34,36),YE,7);I.fillStyle=K;I.font='600 46px Lora';I.textAlign='center';I.fillText('$',0,16)}else{U('M-38-56L40-58L38 48L26 38L13 50L0 38L-13 50L-26 38L-38 50Z','#fff',7);L('M-22-34L22-35M-22-14L22-15',5);L('M-22 10L22 8',7,CO,C)}})}
 const S1=[540,872+sh];
 leg({hip:[522,1060],pants:K,shoe:CO},{a:[478,1446],b:-1,m:-1,st:1});leg({hip:[560,1060],pants:K,shoe:CO},{a:[610,1446],b:1,st:1});
 fig({hip:[540,1062],sh:S1,hx:8,hr:.18+.03*s,head:{sad:1,sway:6*s},
  mid(){for(const m of[1,-1])at(540,0,1,0,()=>{both(c=>c.scale(m,1));U(`M34 1078L70 1072L${112+4*s} 1152Q94 1178 66 1168Z`,'#fff',LW);L('M60 1110L88 1098M68 1136L100 1122',4)})},
  arms:[{s:[512,874+sh],w:[424,1088],b:-1,p:'fist',r:1.1},{s:[568,874+sh],w:[656,1088],b:1,p:'fist',r:2.04,m:-1}]})},
rumbo(t){const u=ez(t/2.3),s=Math.sin(t*2.6);shadow(430,1476,190);
 const sx=810+110*u,sy=890-140*u;L(`M${sx-6} ${sy+70}Q${sx-60} ${sy+150} ${sx-24} ${sy+210}T${sx-70} ${sy+310}`,5);
 at(sx,sy,1.05,.12*s,()=>{S(star(76,38),YE,9)});sp(610,1080,24,CY,t,1);sp(985,1010,22,CO,t,2);sp(930,1220,28,CY,t,4);sp(700,1290,18,YE,t,5);
 fig({hip:[440,1052],sh:[474,872],hx:4,hr:-.26,head:{sad:1,eyes:'up',sway:10*s},legs:[{a:[326,1398],b:1,f:.55},{a:[476,1446],b:1}],
  arms:[{z:-1,w:[270,1040],b:1,r:2.4},{w:[684,722-6*s],b:-1,p:'open',r:-.8}]})},
abrazo(t){const b=1+.025*Math.sin(t*3.4);
 at(545,1060,b,0,()=>{C.fillStyle=CY;C.fill(P(heart(385)));L(heart(405),9,CY2,C)});shadow(545,1476,190);
 const s=Math.sin(t*1.5);
 leg({hip:[562,1058]},{a:[520,1446],b:-1,m:-1,st:1});leg({hip:[530,1058]},{a:[574,1446],b:1,st:1});
 // suéter coral para separarla del corazón
 fig({hip:[544,1064],sh:[544,872],top:YE,neck:CO,tp:strS,hx:8,hr:-.18+.03*s,hs:.8,hy:-94,head:{tear:(t*.5)%1,sway:6*s},
  arms:[{s:[574,878],w:[508,940],b:1,r:3.9,m:-1,over:1},{s:[514,878],w:[582,940],b:-1,r:-.75,over:1}]});
 for(let i=0;i<8;i++){const u=(t*.38+i/8)%1,q=i%2?1:-1,x=540+q*(330+rnd(i)*110)+18*Math.sin(t*3+i),y=1300-u*560;at(x,y,1.05*Math.sin(u*Math.PI),.3*Math.sin(t*2+i),()=>S(heart(28),[CO,YE][i%2],7))}},
paraguas(t){const s=Math.sin(t*3);shadow(560,1476,200);rain(60,880,300,560,t,9);cloud(205,775,.88,true);
 for(let i=0;i<12;i++)at(905,790,1,t*.3+i*T/12,()=>L(`M0-104L0 ${-132-(i%2)*16}`,12,i%2?CO:YE,C));U(E(905,790,82),YE,8);L('M872 782Q882 770 892 782M922 782Q932 770 942 782M872 812Q906 846 938 810',7);
 at(560,1465,.9,.03*s,()=>{both(c=>c.translate(-560,-1465));
 at(500,612,1,-.03,()=>{U('M-270 196C-258 40-130-20 0-20C130-20 258 40 270 196Q226 152 180 196Q134 154 90 196Q45 154 0 196Q-45 154-90 196Q-134 154-180 196Q-226 152-270 196Z',CY,8);
  U('M0-20C130-20 258 40 270 196Q226 152 180 196Q134 154 90 196Q45 154 0 196Z',YE,8);L('M0-20C-64 30-90 100-90 194M0-20C-140 20-174 100-180 194M0-20C64 30 90 100 90 194M0-20C140 20 174 100 180 194M0-20L0-50',6)});
 fig({hip:[590,1062],sh:[600,878],hx:8,hr:.06+.04*s,head:{sway:8*s},legs:[{a:[462-12*s,1396],b:1,f:.6},{a:[606,1446],b:1}],
  mid(){L('M505 800L492 1150Q488 1178 466 1174',8)},
  arms:[{s:[578,880],w:[506,980],b:1,p:'fist',r:-2.6,m:-1,over:1},{s:[622,880],w:[838,872-12*s],b:-1,p:'open',r:-.7}]})});
 at(985,985,1,.1*s,()=>S(heart(26),CO,7));sp(930,1180,32,YE,t,1);sp(990,1110,20,CO,t,2);sp(900,1330,24,CY,t,3)}});
// ---------- poses naturales + personajes distintos
function glass(x,y,r,c){at(x,y,1,r,()=>{S('M-17-58L17-58L11 4L-11 4Z','#fff',6);S('M-14-34L14-34L10 1L-10 1Z',c,3);L('M0 4L0 38M-13 40L13 40',6)})}
const strC=stripes(CY2,11,26),strT=stripes('#fff',8,26);
const FL=o=>o.head&&o.head.flip?-1:1;
Object.assign(SCN,{
fiesta(t){garl(t);const s=Math.sin(t*4.2),d=5*Math.abs(s),cs=[CO,CY,YE,TE];shadow(545,1476,300);
 for(let i=0;i<16;i++){const x=[90,170,900,960,230,1000,850,130][i%8]+rnd(i)*40,y=850+((rnd(i+30)*580+t*110)%580);at(x,y,1,i+t*2,()=>L('M-9 0L9 0',9,cs[i%4],C))}
 at(555,1465,.9,0,()=>{both(c=>c.translate(-555,-1465));
 at(395,1465,1,.012*s,()=>{both(c=>c.translate(-395,-1465-d));
 fig({hip:[395,1060],sh:[392,878],hr:-.05+.03*s,head:{hair:'pony',laugh:1,sway:8*s},top:CY,tp:strT,neck:CO,shoe:CO,legs:[{a:[372,1446+d]},{a:[428,1446+d]}],
  arms:[{z:-1,s:[376,880],w:[352,1088],p:'rel',st:.509},{w:[508,836],p:'fist',r:-.95}],
  dress(){at(65,0,1,0,()=>{U(`M297 1010C312 1000 346 1000 360 1012C372 1090 400 1160 ${424+4*s} 1226C400 1246 372 1236 344 1250C308 1260 280 1244 252 1250Q240 1244 ${236+4*s} 1232C268 1160 288 1090 297 1010Z`,CY,LW,strT);L(`M336 1080Q350 1160 362 1234M314 1086Q304 1170 290 1240`,5)})}})});
 at(715,1465,1,.012*s,()=>{both(c=>c.translate(-715,-1465-d));
 fig({hip:[715,1056],sh:[716,866],hr:.05-.03*s,hx:-8,bw:12,top:'#fff',tp:strC,neck:CY2,head:{hair:'short',beard:1,flip:1},pants:K,shoe:K,legs:[{a:[748,1446+d],b:-1,m:-1},{a:[690,1446+d],b:-1,m:-1}],
  arms:[{z:-1,s:[734,868],w:[764,1078],p:'rel',st:.509},{w:[600,832],p:'fist',r:-2.2,m:-1}]})});
 glass(530,800-d,.12,CO);glass(580,798-d,-.12,YE);
 for(let i=0;i<4;i++){const a=-T/4+(i-1.5)*.42;L(`M${555+Math.cos(a)*40} ${722-d+Math.sin(a)*14}l${Math.cos(a)*22} ${Math.sin(a)*22}`,6)}})},
sola(t){const br=2*Math.sin(t*2.6);rain(290,890,500,540,t,11);shadow(545,1476,250);cloud(540,800,1.05,true);
 at(540,1468,1.22,0,()=>{both(c=>c.translate(-540,-1468));const S1=[466,1258+br];
 leg({hip:[436,1424],pants:K,shoe:CY2},{a:[664,1446],bend:1});W_('M545 1300Q600 1360 640 1436',4);leg({hip:[424,1424],pants:K,shoe:CY2},{a:[630,1446],bend:1});W_('M452 1386Q500 1330 536 1290M556 1298Q600 1360 622 1424',4);
 HD(500,1176+br,.76,.3,{hair:'crop',sad:1,tear:(t*.7)%1,nl:108});
 body(limb([[S1[0]-6,S1[1]+22,84],[426,1330,80],[410,1390,78],[424,1426,80]]),CY,LW);U(limb([[S1[0]-10,S1[1]-4,24],[S1[0]+14,S1[1]+4,24]]),CY2,LW);
 arm({sh:[S1[0]-4,S1[1]+6]},{w:[630,1346],r:.5})})},
silla(t){const f=1+.09*Math.sin(t*13),br=2*Math.sin(t*2.4);shadow(260,1476,180);shadow(650,1476,170);shadow(930,1476,110);
 at(925,8,1,0,()=>chair(0,1,CY));S('M984 936Q1006 918 1036 938L1030 1110L996 1112Z',CO,8);L('M994 988L1030 986M996 1038L1028 1036',7,'#fff',C);L('M1000 1114l-2 24M1014 1114l0 24M1026 1112l2 24',5);
 at(190,8,1,0,()=>chair(0,-1,CY));const o={sh:[232,1054-br],top:'#fff',tp:strC,neck:CO};
 fig({...o,hip:[214,1236],hx:20,hy:-84,hr:.2,head:{hair:'bun',hc:'#fff',glasses:1,sad:1},pants:CY2,pp:()=>{},legs:[{a:[436,1446],bend:1},{a:[408,1446],bend:1}]});
 L('M450 1200L440 1460M838 1200L850 1460',11);U('M396 1166L892 1162L896 1198L394 1202Z','#fff',8);for(let i=0;i<9;i++)L(`M${416+i*54} 1198l28-26`,6,CY,C);
 U('M624 1004L756 1000L760 1156L626 1158Z','#fff',8);S('M644 1024L738 1020L741 1136L646 1139Z',CY,6);at(692,1082,1,0,()=>S(heart(30),CO,7));
 U('M810 1074L850 1073L852 1158L810 1159Z',YE,7);L('M830 1070L831 1052',6);at(831,1054,.8,.08*Math.sin(t*7),()=>S(`M0 0C-34-26-12-56 0 ${-86*f}C12-56 34-26 0 0Z`,CO,8));
 for(let i=0;i<6;i++){const a=-T/4+(i-2.5)*.5,q=112+8*Math.sin(t*9);L(`M${831+Math.cos(a)*92} ${1014+Math.sin(a)*92}L${831+Math.cos(a)*q} ${1014+Math.sin(a)*q}`,7,YE,C)}
 arm(o,{w:[424,1140],r:.06})},
camino(t){const s=Math.sin(t*4.4),b=4*Math.abs(Math.cos(t*4.4));shadow(490,1476,230);
 at(10,0,1,0,()=>{L(dog,10,CY2,C);L('M906 1212l2 2',10,CY2,C);S('M852 1268Q890 1290 932 1270L930 1290Q890 1312 850 1290Z',CO,8);at(890,1318,1,.1*s,()=>{S(E(0,0,17),YE,7);at(0,0,.25,0,()=>Kf(heart(34)))})});
 at(262,1455,.96,.2,()=>{L('M-32-250L-32-416L40-416L40-250',10);U('M-88-240Q-88-262-66-262L68-264Q90-264 90-242L88-30Q88-10 68-10L-66-8Q-86-8-86-30Z',CY,8);L('M-52-260L-50-12M54-262L54-12',6);at(2,-148,.72,-.1,()=>{S('M-50-36L50-36L50 36L-50 36Z','#fff',10);L('M-32 4L0-22L34 4M-22 0L-20 24L22 22L24 0',8)});at(4,-60,1,.2,()=>S(star(26),YE,7));Kf(E(-60,2,14));Kf(E(62,0,14))});
 at(0,-b,1,0,()=>{L(`M622 1066Q720 ${1230+8*s} 888 1284`,6);
 fig({hip:[490,1056],sh:[496,872],hr:.08+.015*s,head:{hair:'bob',sad:1},top:CY,neck:CO,shoe:K,legs:[{a:[430-18*s,1436+b],f:.18},{a:[552+18*s,1446+b]}],
  arms:[{z:-1,s:[484,874],w:[364,1046+b],p:'fist',st:.506},{s:[506,874],w:[602,1048],p:'fist',st:.52}]})})},
diagnostico(t){C.save();C.beginPath();C.rect(0,600,Math.min(1080,t*900),400);C.clip();L('M20 790L250 790L286 760L320 790L360 790L392 690L436 860L470 790L640 790L676 762L708 790L748 790L780 700L824 860L858 790L1060 790',10,CY2,C);C.restore();
 shadow(520,1476,330);U('M270 1282L820 1278L824 1318L268 1322Z',CY,8);L('M306 1322L298 1460M780 1318L790 1460',11);U('M252 1256L540 1252L544 1282L254 1286Z','#fff',7);
 const br=2*Math.sin(t*2.4),o={hip:[430,1226],sh:[446,1042-br],hx:18,hy:-86,hr:.24,top:CY,neck:YE,bw:10,head:{hair:'short',glasses:1,sad:1}};
 fig({...o,pants:K,shoe:CY2,legs:[{a:[656,1428],bend:1},{a:[626,1428],bend:1}]});W_('M470 1204Q560 1200 622 1210M644 1240L646 1390',4);
 at(690,1062,.86,.1+.01*Math.sin(t*3),()=>{U('M-94-128L96-132L100 120L-90 126Z','#fff',8);S('M-66-100L-46-100L-46-120L-20-120L-20-100L0-100L0-74L-20-74L-20-54L-46-54L-46-74L-66-74Z',CO,6);L('M24-92L70-94M22-66L68-68M-62-14L66-18M-62 18L62 14M-60 50L68 46M-60 82L10 80',6)});
 arm(o,{w:[594,1112],p:'fist',r:-.1,over:1})},
tratamiento(t){shadow(300,1476,260);shadow(780,1476,190);const br=2*Math.sin(t*2.2);
 L('M84 760L84 1462M40 1462L130 1460M52 762L118 760',8);U('M54 784L114 782L118 884Q86 906 52 886Z',CY2,7);L('M66 826L102 825',6,'#fff',C);const dr=(t*1.3)%1;U(E(85,918+dr*46,5,8),CY2,4);
 U('M168 1462L146 1050C144 960 236 954 246 1040L268 1262L420 1258L424 1462Z',CY2,8);L('M270 1300L420 1296',6);
 const p={sh:[296,1050-br],top:'#fff',tp:strC,neck:'#fff',bw:10};
 fig({...p,hip:[304,1232],hx:8,hr:.08,head:{hair:'scarf',cap:CO,brow:1},pants:CY,pp:stripes('#fff',6,24),shoe:K,legs:[{a:[530,1446],bend:1},{a:[500,1446],bend:1}]});
 U('M698 1262L826 1258L828 1288L696 1292Z',YE,7);L('M716 1292L704 1462M810 1288L822 1462',10);
 const o={hip:[760,1232],sh:[744,1050-br]};
 fig({...o,hx:-14,hr:-.1,head:{flip:1,sway:3*Math.sin(t*2)},legs:[{a:[560,1446],b:-1,m:-1,bend:1},{a:[592,1446],b:-1,m:-1,bend:1}]});
 L(`M84 966Q110 1300 260 1220T400 1176`,5,TE);
 arm(p,{w:[486,1146],r:.1});arm({...o,head:{flip:1}},{w:[556,1140],r:2.98,m:-1});
 for(let i=0;i<3;i++){const u=(t*.45+i/3)%1;at(522+18*Math.sin(t*3+i*2),1060-u*250,Math.sin(u*Math.PI)*1.1,.25*Math.sin(t*2+i),()=>S(heart(26),[CO,YE,CY][i],7))}},
dinero(t){const s=Math.sin(t*2.6),sh=2*s;shadow(540,1476,170);
 for(let i=0;i<8;i++){const x=[190,300,880,800,220,860,900,290][i],u=(rnd(i+3)+t*.16)%1,y=780+u*580;at(x+16*Math.sin(t*2+i),y,Math.min(1,6*u,6*(1-u)),.35*Math.sin(t*2+i*1.7),()=>{if(i%3==2){U(E(0,0,34,36),YE,7);I.fillStyle=K;I.font='600 46px Lora';I.textAlign='center';I.fillText('$',0,16)}else{U('M-38-56L40-58L38 48L26 38L13 50L0 38L-13 50L-26 38L-38 50Z','#fff',7);L('M-22-34L22-35M-22-14L22-15',5);L('M-22 10L22 8',7,CO,C)}})}
 leg({hip:[522,1060],shoe:CO},{a:[512,1446],b:-1,m:-1});leg({hip:[558,1060],shoe:CO},{a:[568,1446]});
 fig({bw:14,hip:[540,1062],sh:[540,876+sh],hx:6,hr:.14+.02*s,top:CY,tp:strT,neck:YE,head:{hair:'afro',sad:1},
  mid(){for(const m of[1,-1])at(540,0,1,0,()=>{both(c=>c.scale(m,1));U(`M36 1078L64 1074L${98+2*s} 1132Q86 1158 58 1150Z`,'#fff',LW);L('M56 1106L80 1098',4)})},
  arms:[{s:[505,886+sh],w:[462,1080],b:-1,p:'fist',r:1.35,st:.53},{s:[575,886+sh],w:[618,1080],b:1,p:'fist',r:1.79,m:-1,st:.53}]})},
rumbo(t){const u=ez(t/2.3),s=Math.sin(t*2.2);shadow(450,1476,170);
 const sx=780+100*u,sy=860-90*u;L(`M${sx-6} ${sy+70}Q${sx-60} ${sy+150} ${sx-24} ${sy+210}T${sx-70} ${sy+310}`,5);
 at(sx,sy,1,.12*s,()=>{S(star(76,38),YE,9)});sp(250,960,24,CY,t,1);sp(930,1090,22,CO,t,2);sp(840,1260,28,CY,t,4);sp(270,1230,18,YE,t,5);
 fig({hip:[446,1058],sh:[450,868],hx:10,hr:-.12,bw:12,top:CY,head:{hair:'crop',beard:1,sad:1,eyes:'up'},pants:K,shoe:CY2,legs:[{a:[424,1446]},{a:[484,1446]}],
  arms:[{z:-1,s:[432,872],w:[418,1084],st:.507},{s:[462,870],w:[626,802-4*s],p:'open',r:-.45}]})},
abrazo(t){const b=1+.02*Math.sin(t*3.4),s=Math.sin(t*1.5);
 at(545,1060,b,0,()=>{C.fillStyle=CY;C.fill(P(heart(365)));L(heart(385),8,CY2,C)});shadow(545,1476,170);
 leg({hip:[530,1058]},{a:[524,1446],b:-1,m:-1});leg({hip:[562,1058]},{a:[572,1446]});
 fig({hip:[546,1064],sh:[546,874],top:'#fff',tp:strC,neck:CO,hx:8,hr:-.1+.02*s,head:{tear:(t*.5)%1,sway:4*s},
  arms:[{s:[574,880],w:[520,948],b:1,r:3.75,m:-1,over:1},{s:[518,880],w:[574,952],b:-1,r:-.6,over:1}]});
 for(let i=0;i<8;i++){const u=(t*.38+i/8)%1,q=i%2?1:-1,x=540+q*(330+rnd(i)*90)+18*Math.sin(t*3+i),y=1300-u*520;at(x,y,1.05*Math.sin(u*Math.PI),.3*Math.sin(t*2+i),()=>S(heart(26),[CO,YE][i%2],7))}},
paraguas(t){const s=Math.sin(t*2.6);shadow(530,1476,180);rain(80,890,260,540,t,8);cloud(215,800,.84,true);
 for(let i=0;i<12;i++)at(895,810,1,t*.3+i*T/12,()=>L(`M0-100L0 ${-126-(i%2)*16}`,12,i%2?CO:YE,C));U(E(895,810,78),YE,8);L('M862 802Q872 790 882 802M912 802Q922 790 932 802M862 832Q896 864 928 830',7);
 at(540,1465,.87,.012*s,()=>{both(c=>c.translate(-540,-1465));
 at(584,640,.98,.02,()=>{U('M-270 196C-258 40-130-20 0-20C130-20 258 40 270 196Q226 152 180 196Q134 154 90 196Q45 154 0 196Q-45 154-90 196Q-134 154-180 196Q-226 152-270 196Z',CY,8);
  U('M0-20C130-20 258 40 270 196Q226 152 180 196Q134 154 90 196Q45 154 0 196Z',YE,8);L('M0-20C-64 30-90 100-90 194M0-20C-140 20-174 100-180 194M0-20C64 30 90 100 90 194M0-20C140 20 174 100 180 194M0-20L0-50',6)});
 fig({hip:[508,1060],sh:[512,878],hx:4,hr:.04+.02*s,top:CY,neck:CO,head:{hair:'long',sway:6*s},legs:[{a:[468-8*s,1440],f:.12},{a:[556+8*s,1446]}],
  mid(){L('M590 826L596 1080Q598 1106 618 1100',8)},
  arms:[{z:-1,s:[496,880],w:[472,1088],st:.507},{s:[522,880],w:[588,984],p:'fist',r:-.5,over:1}]})});
 at(930,1010,1,.1*s,()=>S(heart(26),CO,7));sp(880,1180,30,YE,t,1);sp(960,1130,20,CO,t,2);sp(850,1340,24,CY,t,3)}});
const SEQ=[SCN.fiesta,SCN.sola,SCN.silla,A[3],SCN.camino,SCN.diagnostico,SCN.tratamiento,SCN.dinero,SCN.rumbo,A[5],SCN.abrazo,SCN.paraguas];
const raw=[
[2.6,['Mientras algunas personas viven','estas fechas con *ilusión*…'],'c'],
[2.0,['otras atraviesan un','momento *difícil*.'],'w'],
[2.1,['Quizá extrañas a alguien','que *ya no está*,'],'w'],
[2.4,['terminó una relación o pasas','estas fechas *sin tus hijos*,'],'w'],
[2.2,['perdiste a tu mascota,','estás *lejos de casa*,'],'w'],
[2.3,['recibiste un *diagnóstico*','o tu salud cambió,'],'w'],
[2.5,['acompañas a alguien','durante su *tratamiento*,'],'w'],
[2.3,['enfrentas problemas','*económicos*'],'w'],
[2.6,['o el año tomó un rumbo muy','*distinto* al que imaginabas.'],'w'],
[2.6,['Estas fechas también nos hacen','mirar lo que quedó *pendiente*.'],'w'],
[2.5,['No tienes que fingir estar bien.','Date permiso de *sentir*.'],'c'],
[2.3,['La alegría y la tristeza','pueden *coexistir*.'],'c'],[2.8]];
let _q=0;const SC=raw.map(r=>{const o=[+_q.toFixed(2),...r.slice(1)];_q+=r[0];return o});
const NS=SEQ.length,DUR=31.2;
function scribble(ctx,u,x0,y0,x1,y1){ctx.beginPath();const n=9,tot=u*n;ctx.moveTo(x0,y0);
 for(let i=0;i<Math.ceil(tot);i++){const f=Math.min(1,tot-i),a=i%2,b=1-a;const X=k=>k?x1:x0,yy=y0+(y1-y0)*i/n,ye=y0+(y1-y0)*(i+1)/n+(a?40:-40);ctx.lineTo(X(a)+(X(b)-X(a))*f,yy+(ye-yy)*f)}
 ctx.lineWidth=170;ctx.lineCap=ctx.lineJoin='round';ctx.stroke()}
function grain(c,g,k){c.save();c.setTransform(1,0,0,1,0,0);c.globalCompositeOperation='destination-out';const p=c.createPattern(img[g],'repeat');p.setTransform(new DOMMatrix().translate(k*317,k*191));c.fillStyle=p;c.fillRect(0,0,W,H);c.restore()}
function mark(x,y,w,kind,u,ctx){if(u<=0)return;ctx.strokeStyle=CY2;ctx.lineCap=ctx.lineJoin='round';ctx.beginPath();
 if(kind=='c'){ctx.lineWidth=8;const cx=x+w/2,cy=y-14,N=70;for(let i=0;i<=N*u;i++){const a=-2.4+i/N*T*1.12,k=1+.05*i/N;ctx.lineTo(cx+Math.cos(a)*(w/2+22)*k,cy+Math.sin(a)*(34)*k)}}
 else{ctx.lineWidth=9;for(let i=0;i<=60*u;i++)ctx.lineTo(x-4+(w+8)*i/60,y+18+4*Math.sin(i/60*w/13))}ctx.stroke()}
function text(s,t){const fs=50,lh=70,ls=s[1];const y0=560-(ls.length-1)*lh/2+16;let wi=0;
 TX.font=`500 ${fs}px Lora`;TX.textAlign='left';TX.fillStyle=K;
 ls.forEach((l,li)=>{const plain=l.replace(/\*/g,''),tw=TX.measureText(plain).width;let x=(W-tw)/2,y=y0+li*lh;
  const m=l.match(/^(.*)\*(.*)\*/);if(m){const a=TX.measureText(m[1]).width;mark(x+a,y,TX.measureText(m[2]).width,s[2],io((t-.55)/.45),C)}
  for(const w of plain.split(/(?<= )/)){const u=ez((t-.05-wi*.045)/.25);TX.globalAlpha=u;TX.fillText(w,x,y+18*(1-u));x+=TX.measureText(w).width;wi++}});TX.globalAlpha=1}
window.draw=(fr)=>{ // fr at 12 fps
 const t=fr/12,k=fr%3;let i=SC.length-1;while(SC[i][0]>t+1e-6)i--;const wipe=i==NS&&t-SC[NS][0]<.45,wt=t-SC[NS][0];if(wipe)i=NS-1;const lt=t-SC[i][0],len=(i+1<SC.length?SC[i+1][0]:DUR)-SC[i][0];
 for(const c of[I,C,M,TX]){c.setTransform(1,0,0,1,0,0);c.clearRect(0,0,W,H)}
 out.globalAlpha=1;out.filter='none';out.fillStyle='#fff';out.fillRect(0,0,W,H);
 const F=`url(#b${k})`;
 if(i<NS){
  BD=[];SEQ[i](lt);const rv=i==0?cl(.35+lt/.5):cl(lt/.42),ex=i==NS-1?0:cl((lt-(len-.17))/.17);
  if(rv<1){M.strokeStyle='#000';scribble(M,rv,-40,690,1120,1520);both(c=>{c.save();c.globalCompositeOperation='destination-in';c.drawImage(M.canvas,0,0);c.restore()})}
  text(SC[i],i==0?lt+.3:lt);
  grain(C,'gcol',k);grain(I,'gink',k);
  out.globalAlpha=1-ex;out.filter=F;out.drawImage(C.canvas,0,0);out.drawImage(I.canvas,0,0);out.filter='none';out.drawImage(TX.canvas,0,0);
  out.globalAlpha=1;out.drawImage(img.logo,(W-150)/2,1770,150,150*img.logo.height/img.logo.width);
 }
 if(i==NS||wipe){const lt=wipe?wt:t-SC[NS][0];for(const c of[I,C,M])c.clearRect(0,0,W,H);
  const u=io((lt+.04)/.45);M.strokeStyle='#C2F1F2';if(u<1){scribble(M,u,-60,40,1140,1880);M.lineWidth=330;M.stroke();out.filter=F;out.drawImage(M.canvas,0,0);out.filter='none'}else{out.fillStyle='#C2F1F2';out.fillRect(0,0,W,H)}
  const a=ez((lt-.3)/.4);out.globalAlpha=a;const w=760,h=w*img.logo.height/img.logo.width;out.drawImage(img.logo,(W-w)/2,810+20*(1-a),w,h);
  out.fillStyle='#000';out.textAlign='center';out.globalAlpha=ez((lt-.5)/.4);out.font='500 45px Lora';out.fillText('Tanatología y Arte como terapia',W/2,1062);
  out.globalAlpha=ez((lt-.7)/.4);out.font='600 50px Lora';out.fillText('www.colorme.mx',W/2,1610);out.globalAlpha=1;
  const q=[[180,640,46,'#fff'],[270,560,24,K],[880,1290,52,'#fff'],[800,1385,24,K],[905,610,26,K],[200,1310,28,K]];
  q.forEach((v,j)=>{const s=ez((lt-.45-j*.07)/.3);if(s>0)at(v[0],v[1],s*(.88+.12*Math.sin(t*4+j)),0,()=>S(spark(v[2]),v[3],7))});
  grain(C,'gcol',k);grain(I,'gink',k);out.filter=F;out.drawImage(C.canvas,0,0);out.drawImage(I.canvas,0,0);out.filter='none';
 }
 return true};
