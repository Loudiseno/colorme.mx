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
 shadow(540,1462,250);
 at(540,1130,1,-.04+.01*Math.sin(t*2),()=>{S('M-230-310L230-316L236 312L120 318L-226 316Z','#fff',14);S('M-60-345L60-347L66-290L-66-288Z',CY2,11);
  I.fillStyle=K;I.font='italic 500 58px Lora';I.textAlign='center';I.fillText('Mis planes',0,-212);L('M-130-190Q-60-176 0-190T130-192',8,CY2,C);
  for(let i=0;i<4;i++){const y=-120+i*104;S(`M-180 ${y}l52-2l2 52l-52 2Z`,'#fff',10);L(`M-92 ${y+28}q40-14 80 0t80 0t${i%2?50:90}-4`,8);}
  const u=cl((t-.6)/.5);both(c=>0);if(u>0)for(let i=1;i<4;i++){const v=cl(u*3-i+1);if(v>0)L(`M-104 ${12+i*104-104}L${-104+290*v} ${8+i*104-104-8*v}`,13,CO,C)}});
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
  arms:[{s:[495,888+sh],w:[466,1082],b:-1,p:'fist',r:1.45,st:.512},{s:[585,888+sh],w:[614,1082],b:1,p:'fist',r:1.69,m:-1,st:.512}]})},
rumbo(t){const u=ez(t/2.3),s=Math.sin(t*2.2);shadow(450,1476,170);
 const sx=780+100*u,sy=860-90*u;L(`M${sx-6} ${sy+70}Q${sx-60} ${sy+150} ${sx-24} ${sy+210}T${sx-70} ${sy+310}`,5);
 at(sx,sy,1,.12*s,()=>{S(star(76,38),YE,9)});sp(250,960,24,CY,t,1);sp(930,1090,22,CO,t,2);sp(840,1260,28,CY,t,4);sp(270,1230,18,YE,t,5);
 fig({hip:[446,1058],sh:[450,868],hx:10,hr:-.12,bw:12,top:CY,head:{hair:'crop',beard:1,sad:1,eyes:'up'},pants:K,shoe:CY2,legs:[{a:[424,1446]},{a:[484,1446]}],
  arms:[{z:-1,s:[432,872],w:[418,1084],st:.507},{s:[462,870],w:[626,802-4*s],p:'open',r:-.45}]})},
abrazo(t){const b=1+.02*Math.sin(t*3.4),s=Math.sin(t*1.5);
 at(545,1060,b,0,()=>{C.fillStyle=CY;C.fill(P(heart(365)));L(heart(385),8,CY2,C)});shadow(545,1476,170);
 leg({hip:[530,1058]},{a:[524,1446],b:-1,m:-1});leg({hip:[562,1058]},{a:[572,1446]});
 fig({hip:[546,1064],sh:[546,874],top:'#fff',tp:strC,neck:CO,hx:8,hr:-.1+.02*s,head:{tear:(t*.5)%1,sway:4*s},
  arms:[{s:[582,882],w:[556,972],b:1,m:-1,st:.76},{s:[510,882],w:[552,962],b:-1,over:1,st:.8}]});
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
// ================= reel "la silla vacía": personajes y vestuario nuevos =================
function ghost(parts,w=8){parts=parts.map(P);C.save();for(const p of parts)L(p,2*w,CY2,C);C.globalCompositeOperation='destination-out';for(const p of parts)C.fill(p);C.restore()}
const LA=(col,x,y,f)=>{const c=col==K?I:C;for(let j=-8;j*y<1700;j++)for(let i=-8;i*x<1300;i++)f(i*x+(j&1?x/2:0),j*y,c,i+j)};
const lunares=(col='#fff',r=8,g=44)=>()=>LA(col,g,g*.8,(x,y,c)=>{c.fillStyle=col;c.fill(E(x,y,r))});
const cuadros=(col='#fff',g=42,w=7)=>()=>{const c=col==K?I:C;for(let i=-10;i<34;i++){L(`M${i*g}-400L${i*g+20} 1700`,w,col,c);L(`M-400 ${i*g+300}L1400 ${i*g+290}`,w,col,c)}};
const rayasV=(col='#fff',g=26,w=9)=>()=>{const c=col==K?I:C;for(let i=-14;i<52;i++)L(`M${i*g}-400L${i*g+8} 1700`,w,col,c)};
const diag=(col='#fff',g=30,w=7)=>()=>{const c=col==K?I:C;for(let i=-20;i<90;i++)L(`M${i*g-900} 1700L${i*g} 0`,w,col,c)};
const florP=(a='#fff',b=CO)=>()=>LA(a,66,52,(x,y,c,n)=>{c.fillStyle=n%3?a:b;for(let k=0;k<5;k++)c.fill(E(x+Math.cos(k*T/5)*9,y+Math.sin(k*T/5)*9,7));c.fillStyle=YE;c.fill(E(x,y,5))});
const zig=(col='#fff',g=40)=>()=>{const c=col==K?I:C;for(let j=-8;j<44;j++){let d='M-400 '+j*g;for(let i=0;i<90;i++)d+=`l10 ${i%2?-14:14}`;L(d,6,col,c)}};
const corP=()=>()=>LA('#fff',58,50,(x,y,c)=>{c.save();c.translate(x,y);c.fillStyle='#fff';c.fill(P(heart(13)));c.restore()});
// --- calzado; origen en el tobillo, suela en y=22
function zap(x,y,k,o={}){const c=o.col||K;at(x,y,o.s||1,o.r||0,()=>{both(q=>q.scale(o.m||1,1));
 if(k=='tenis'){U('M-17-18L16-20C24-6 46-4 60 4Q70 14 64 22L-18 22Q-24 2-17-18Z',c,6);L('M-19 22L64 22',9);L('M22-6L30-14M32-2L40-9',4.5)}
 if(k=='bota'){U('M-22-84L22-86L21-14C40-8 62 0 66 22L-21 22Z',c,6);if(c==K)W_('M-16-66L16-68',4);else L('M-20-64L21-66',5);L('M-21 22L66 22',9)}
 if(k=='tacon'){U('M-14-12C0 0 18 2 34 9C50 14 62 14 66 22L28 22Q8 12-6 6L-9 24L-17 24Z',c,5)}
 if(k=='pie'){U('M-12-20L12-20C16-4 40 4 56 12Q62 22 52 22L-12 22Q-18 4-12-20Z','#fff',6);L('M44 12L48 20M36 9L39 17',4)}
 if(k=='calc')U('M-14-20L14-20C18-6 40 0 58 8Q70 18 56 24L-10 22Q-20 6-14-20Z',c,6);
 if(k=='sandalia'){U('M-12-20L12-20C16-4 40 4 56 12Q62 20 52 20L-12 20Q-18 4-12-20Z','#fff',6);L('M-16 22L60 22',9);U('M14 2L30-4L42 20L22 20Z',c,5);L('M-14-8L14-10',6)}
 if(k=='fr'){U('M-17-14L17-14Q28 6 25 22L-25 22Q-28 6-17-14Z',c,6);if(c!=K)L('M-10 4L10 4M-9-4L9-4',4);L('M-25 22L25 22',8)}
 if(k=='frBota'){U('M-22-100L22-100L22-10Q30 8 26 22L-26 22Q-30 8-22-10Z',c,6);if(c==K)W_('M-15-84L15-84',4);else L('M-22-82L22-82',5)}
 if(k=='frTacon'){U('M-15-10L15-10Q20 10 8 24Q0 28-8 24Q-20 10-15-10Z',c,5);W_('M-9-4Q0 10 9-4',4)}
 if(k=='frPie'){U('M-12-16L12-16Q22 8 20 20Q0 28-20 20Q-22 8-12-16Z','#fff',6);L('M-8 14L-8 21M0 15L0 22M8 14L8 21',4)}})}
// --- pierna: k = short | pant | ancho | piel ; calcetín opcional
function pierna(h,a,o={}){const D=Math.hypot(a[0]-h[0],a[1]-h[1]),[k,e]=o.rod?[o.rod,a]:ik(h,a,Math.max(o.l||0,D*.503),o.b??1),z=()=>o.z&&zap(e[0],e[1],o.z,{col:o.zc,m:o.m,r:o.zr});
 if(o.k=='pant'||o.k=='ancho'){z();const w=o.k=='ancho'?[62,60,84]:[56,42,34],q=mid(k,e,o.k=='ancho'?.94:.9);U(bone(h,k,q,...w),o.c||'#fff',LW,o.p);return[k,e]}
 U(bone(h,k,e,48,36,23),'#fff',LW);if(o.media){const q=mid(k,e,o.mh??.5);U(limb([[...q,33],[...mid(q,e,.5),29],[...e,25]]),o.media,LW,o.mp)}z();
 if(o.k!='piel')U(limb([[...h,62],[...mid(h,k,.4),62],[...mid(h,k,o.sh??.68),64]]),o.c||CY,LW,o.p);return[k,e]}
// --- brazo: m = larga | corta | nada | globo | campana
function brazo(s,w,o={}){const g=o.g||1,D=Math.hypot(w[0]-s[0],w[1]-s[1]),[k,e]=o.codo?[o.codo,w]:ik(s,w,Math.max(o.l??108,D*.503),o.b??1),fa=Math.atan2(e[1]-k[1],e[0]-k[0]),r=o.hr??fa+cl(o.dr||0,-.4,.4),c=o.c||CY,B=(a,m,b,x,y,z)=>bone(a,m,b,x*g,y*g,z*g),V=p=>limb(p.map(([x,y,q])=>[x,y,q*g]));
 const h=()=>o.h!==0&&HN(e[0]+Math.cos(r)*10*g,e[1]+Math.sin(r)*10*g,r,(o.hs||.64),o.h||'rel',o.hm||1);if(o.solo){h();return k}if(!o.sobre&&!o.sinM)h();
 if(o.m=='larga')U(B(s,k,e,42,35,27),c,LW,o.p);
 else if(o.m=='campana')U(B(s,k,mid(k,e,.92),40,38,52),c,LW,o.p);
 else{U(B(s,k,e,34,28,20),'#fff',LW);
  if(o.m=='corta')U(V([[...s,42],[...mid(s,k,.4),41],[...mid(s,k,.66),42]]),c,LW,o.p);
  if(o.m=='globo')U(V([[...s,46],[...mid(s,k,.32),58],[...mid(s,k,.6),42]]),c,LW,o.p)}
 if(o.sobre)h();return k}
// --- torso de frente; y0 hombros, y1 cadera; esc = cuello de la prenda
function torso(x,y0,y1,o={}){const w=o.w||50,a=o.wa||36,h=o.hi||42,m=y0+(y1-y0)*.6;U(limb([[x,y0-56,32],[x,y0+4,38]]),'#fff',LW);
 const tir=o.esc=='tirantes',t=tir?y0+34:y0-10;
 if(tir)U(`M${x-w} ${y0+4}Q${x-18} ${y0-12} ${x} ${y0-10}Q${x+18} ${y0-12} ${x+w} ${y0+4}L${x+w-6} ${y0+60}L${x-w+6} ${y0+60}Z`,'#fff',LW);
 U(tir?`M${x-w+4} ${t+6}Q${x-20} ${t-14} ${x} ${t+10}Q${x+20} ${t-14} ${x+w-4} ${t+6}C${x+w-6} ${y0+70} ${x+a} ${m-30} ${x+a} ${m}L${x+h} ${y1}L${x-h} ${y1}L${x-a} ${m}C${x-a} ${m-30} ${x-w+6} ${y0+70} ${x-w+4} ${t+6}Z`
  :`M${x-20} ${y0-14}L${x+20} ${y0-14}Q${x+w} ${y0-6} ${x+w+6} ${y0+20}C${x+w} ${y0+70} ${x+a} ${m-30} ${x+a} ${m}L${x+h} ${y1}L${x-h} ${y1}L${x-a} ${m}C${x-a} ${m-30} ${x-w} ${y0+70} ${x-w-6} ${y0+20}Q${x-w} ${y0-6} ${x-20} ${y0-14}Z`,o.c||CY,LW,o.p);
 if(tir)L(`M${x-28} ${t}L${x-24} ${y0-8}M${x+28} ${t}L${x+24} ${y0-8}`,8);
 const wh=d=>{U(d,'#fff',5)};
 if(o.esc=='redondo')wh(`M${x-24} ${y0-16}Q${x} ${y0+26} ${x+24} ${y0-16}Z`);
 if(o.esc=='v')wh(`M${x-24} ${y0-16}L${x} ${y0+44}L${x+24} ${y0-16}Z`);
 if(o.esc=='camisa'){wh(`M${x-18} ${y0-16}L${x} ${y0+18}L${x+18} ${y0-16}Z`);U([`M${x-20} ${y0-22}L${x} ${y0+14}L${x-26} ${y0+28}L${x-34} ${y0-8}Z`],o.cc||'#fff',5);U([`M${x+20} ${y0-22}L${x} ${y0+14}L${x+26} ${y0+28}L${x+34} ${y0-8}Z`],o.cc||'#fff',5);L(`M${x} ${y0+18}L${x} ${y1}`,4.5);for(let i=0;i<3;i++)Kf(E(x+8,y0+50+i*42,4))}}
// --- cabeza nueva: dx gira el rostro (-1 izq, 0 frente, 1 der)
function cab(x,y,s,r,o={}){const h=o.h,hc=o.hc||K,D=(o.dx||0)*13,q=(d,w=7)=>hc==K?U(d,K,3):U(d,hc,w),ln=(d,w=5)=>hc==K?W_(d,w):L(d,w),sw=o.sw||0;
 at(x,y,s,r,()=>{
 if(h=='ondas'){q(`M0-82C-76-86-88-20-78 24C-100 50-74 80-${96-sw} 122C-70 156-44 140-32 104L32 104C44 140 70 156 ${96+sw} 122C74 80 100 50 78 24C88-20 76-86 0-82Z`);ln('M-66 20C-82 50-60 80-76 116M66 20C82 50 60 80 76 116')}
 if(h=='rizos')for(const[a,b,c]of[[-62,-30,38],[-74,14,36],[-66,56,32],[-34,-72,38],[8,-88,38],[44,-66,38],[70,-26,36],[76,18,34],[66,58,30]])Kf(E(a+sw*.3,b,c));
 if(h=='lacio')q(`M0-80C-70-84-74-30-70 30L-${76-sw} 138L-28 142L-20 60L20 60L28 142L${76+sw} 138L70 30C74-30 70-84 0-80Z`);
 if(h=='fleco')q('M0-82C-72-84-78-20-74 52Q-60 62-44 56L44 56Q60 62 74 52C78-20 72-84 0-82Z');
 if(h=='chongos'){q(E(-46,-74,30,29));q(E(46,-74,30,29));ln('M-60-80Q-46-94-32-80M32-80Q46-94 60-80')}
 if(h=='molote'){q(E(4,-96,32,28));ln('M-12-102Q4-116 20-100M-10-90Q4-100 20-88')}
 if(h=='puffs'){for(const m of[-1,1])for(const[a,b,c]of[[62,-60,34],[90,-46,30],[84,-80,30],[58,-92,28]])Kf(E(m*a+sw*.4,b,c))}
 if(h=='trenzas'||o.trenza)for(const m of o.trenza?[o.trenza]:[-1,1]){for(let i=0;i<6;i++)q(limb([[m*(48+i*1.5)+sw*i*.25-9,28+i*24,17],[m*(48+i*1.5)+sw*i*.25+9,42+i*24,17]]),5);const X=m*57+sw*1.6;q(`M${X-9} 172L${X+9} 172L${X+3} 200L${X-8} 196Z`,4);S(E(X,170,9),CO,4)}
 for(const m of[-1,1])if(!(D*m>7)&&!o.sinOreja)U(E(m*45-D*.25,6,10,14),'#fff',6);
 U('M-45-16C-48 30-28 66 0 67C28 66 48 30 45-16C42-72-42-72-45-16Z','#fff',8);
 const X=D,ey=2;smudge(X-27,27,10);smudge(X+27,27,10);
 if(o.ojos=='abre'){for(const m of[-1,1]){Kf(E(X+m*19,ey,5.5,8));L(`M${X+m*19-8} ${ey-12}Q${X+m*19} ${ey-18} ${X+m*19+8} ${ey-12}`,5)}}
 else if(o.ojos=='feliz')L(`M${X-28} 6Q${X-19}-8 ${X-10} 6M${X+10} 6Q${X+19}-8 ${X+28} 6`,7);
 else{L(`M${X-29} 0Q${X-19} 11 ${X-9} 0M${X+9} 0Q${X+19} 11 ${X+29} 0`,7);L(`M${X-28} 3l-5 6M${X+28} 3l5 6`,4)}
 L(o.triste?`M${X-31}-15Q${X-20}-23 ${X-10}-27M${X+10}-27Q${X+20}-23 ${X+31}-15`:`M${X-30}-20Q${X-20}-29 ${X-10}-23M${X+10}-23Q${X+20}-29 ${X+30}-20`,6);
 L(`M${X+D*.4+1} 4Q${X+D*.6+8} 18 ${X+D*.4-1} 20`,5.5);
 if(o.barba){Kf('M-45 4C-46 50-26 82 0 84C26 82 46 50 45 4C38 26 28 30 12 28Q0 24-12 28C-28 30-38 26-45 4Z');U(`M${X-11} 41Q${X} ${o.triste?36:50} ${X+11} 41Q${X} 54 ${X-11} 41Z`,'#fff',3)}
 else if(o.boca=='rie')U(`M${X-17} 35Q${X} 41 ${X+17} 35Q${X+14} 56 ${X} 56Q${X-14} 56 ${X-17} 35Z`,CO,6);
 else L(o.triste?`M${X-11} 47Q${X} 39 ${X+11} 47`:`M${X-14} 40Q${X} 52 ${X+14} 40`,6.5);
 if(o.bigote)Kf(`M${X} 30C${X-8} 24 ${X-22} 30 ${X-28} 40C${X-16} 42 ${X-6} 40 ${X} 36C${X+6} 40 ${X+16} 42 ${X+28} 40C${X+22} 30 ${X+8} 24 ${X} 30Z`);
 if(o.lentes){L(E(X-19,2,15),5);L(E(X+19,2,15),5);L(`M${X-4} 1L${X+4} 1`,5)}
 if(o.lag!=null)for(const m of o.lag2?[-1,1]:[1])U(`M${X+m*22} ${10+o.lag*18}q-10 16 0 20q10-4 0-20Z`,CY2,4);
 if(h=='ondas'||h=='lacio'||h=='trenzas'){q('M0-72C-44-78-60-44-54 14C-42-8-10-30-4-60C10-32 42-8 54 14C60-44 44-78 0-72Z');ln('M-6-64Q-36-50-44-14M8-62Q38-46 46-14')}
 if(h=='fleco'){q('M-52 12C-60-54-38-80 0-80C38-80 60-54 52 12L43-14Q0-24-43-14Z');ln('M-22-62L-24-26M0-66L0-28M22-62L24-26')}
 if(h=='rizos')for(const[a,b,c]of[[-36,-48,22],[-10,-60,23],[18,-58,23],[42,-44,18]])Kf(E(a,b,c));
 if(h=='rizos')W_('M-76-24q8-14 22-6M-40-84q10-12 24-2M34-78q12-10 24 2M62-20q12-8 20 6M-78 34q10-10 20-2',5);
 if(h=='chongos'||h=='molote'||h=='puffs'){q('M-50 4C-56-50-36-76 0-76C36-76 56-50 50 4C44-22 24-46 0-50C-24-46-44-22-50 4Z');ln('M-34-40Q-20-62-4-66M34-40Q20-62 6-66')}
 if(h=='lado'){q('M-52 8C-60-52-34-84 6-80C46-80 60-48 52 8C46-18 28-34 8-46C-12-28-40-22-52 8Z');ln('M4-72Q-34-62-44-22M14-70Q42-56 46-22')}
 if(h=='corto'){q('M-49 6C-56-34-54-60-34-74C-10-92 34-88 46-66C58-50 54-20 49 6L42-26Q34-44 14-44Q-10-46-26-38Q-40-34-42-20Z');ln('M-26-58Q-8-72 10-66M8-54Q24-62 36-52')}
 if(h=='tupe'){q('M-50 0C-54-20-56-44-46-62C-40-96 20-108 50-84C62-66 56-30 50 0L42-32Q0-46-40-32Z');ln('M-34-60Q-4-88 36-76M-30-46Q0-66 40-58')}
 if(h=='calvo')L('M-22-46Q-10-58 6-58',5);
 if(o.canas)U(['M-50 10C-58-10-56-28-46-34L-40-8Z','M50 10C58-10 56-28 46-34L40-8Z'],'#fff',5);
 if(h=='gorro'){Kf('M-52 6L-50-28L50-28L52 6L42-12L-42-12Z');U('M-56-26C-60-104 60-104 56-26Z',o.gc||CY,8,o.gp);U('M-60-46Q0-58 60-46L58-16Q0-28-58-16Z','#fff',7);L('M-36-46L-35-22M-12-50L-12-25M12-50L12-25M36-46L35-22',5);S(E(0,-98,18),o.gb||CO,6)}
 if(h=='casco'){U('M-58-14C-66-104 66-104 58-14Q0-34-58-14Z',CY2,8);L('M-26-34Q-30-66-14-82M26-34Q30-66 14-82M0-38L0-86',6);L('M-47-14L-26 60M47-14L26 60',4)}
 if(h=='sombrero'){q('M-52 24C-58-20-50-40-40-44L40-44C50-40 58-20 52 24L42-14L-42-14Z');U('M-44-38C-50-100 50-100 44-38Z',o.gc||'#fff',8);U('M-46-52Q0-40 46-52L46-34Q0-22-46-34Z',CO,5);U('M-104-26Q0-58 104-26Q60-4 0-6Q-60-4-104-26Z',o.gc||'#fff',8)}
 if(h=='boina'){q('M-54 40C-62-10-52-40-42-44L42-44C52-40 62-10 54 40Q48 46 42 38L42-10Q0-26-42-10L-42 38Q-48 46-54 40Z');U('M-56-30C-86-76-10-108 36-88C74-80 74-40 52-28Q0-46-56-30Z',o.gc||CO,8);L('M6-92L10-106',7)}
 if(o.aud){L('M-52-2C-60-96 60-96 52-2',11);S('M-64-16Q-44-20-44 6Q-44 30-62 28Q-72 6-64-16Z',CO,7);S('M64-16Q44-20 44 6Q44 30 62 28Q72 6 64-16Z',CO,7)}
 if(o.fiesta)at(0,-66,1,.12,()=>{S('M-30 0Q0 10 30 0L2-84Z',o.fiesta,7,1);L('M-20-22L12-46M-24-4L20-24',5,'#fff',C);S(E(2,-86,10),YE,5)});
 if(o.aretes)for(const m of[-1,1])S(E(m*47-D*.25,28,7),YE,4)})}
function nuca(x,y,s,h,o={}){at(x,y,s,o.r||0,()=>{U(limb([[0,40,34],[0,96,38]]),'#fff',7);U([E(-46,8,9,13),E(46,8,9,13)],'#fff',6);
 if(h=='coletas'){for(const m of[-1,1]){Kf(`M${m*40}-34C${m*84}-60 ${m*104}-10 ${m*92+(o.sw||0)} 40C${m*80} 52 ${m*66} 30 ${m*62} 6Z`);S(E(m*48,-32,10),CO,5)}}
 Kf('M0-72C-54-76-60-10-48 34C-34 58 34 58 48 34C60-10 54-76 0-72Z');
 if(h=='coletas')W_('M0-66L0 44M-30-50Q-40-10-30 30M30-50Q40-10 30 30',5);
 if(h=='boinaP'){U('M-58-8C-64-86 64-86 58-8Q0-26-58-8Z',CY2,8,cuadros('#fff',26,5));U('M-60-14Q0-32 60-14L58 2Q0-14-58 2Z','#fff',6);W_('M-30 24Q0 36 30 24',5)}
 if(h=='mono'){W_('M-34-20Q-20-50 0-54M34-20Q20-50 0-54',5);S('M0-46L-44-70L-44-24ZM0-46L44-70L44-24Z',CO,6);S(E(0,-46,10),CO,5)}})}
function picado(t,y=640){L(`M30 ${y}Q540 ${y+70} 1050 ${y-4}`,6);const cs=[CY,'#fff',CO,CY2,YE,CY,'#fff'];for(let i=0;i<7;i++){const x=110+i*143,u=(x-30)/1020;at(x,y+140*u*(1-u)-4*u,1,.05*Math.sin(t*3+i),()=>{U('M-58 0L58 0L58 92Q48 112 38 92Q29 112 19 92Q10 112 0 92Q-10 112-19 92Q-29 112-38 92Q-48 112-58 92Z',cs[i],6);const m='#fff',c2=cs[i]=='#fff'?CY2:m;for(const[a,b]of[[-34,26],[34,26],[-34,66],[34,66]])L(`M${a}-0`,1,c2,C),S(`M${a} ${b-12}L${a+10} ${b}L${a} ${b+12}L${a-10} ${b}Z`,c2,3.5);at(0,46,1,0,()=>S(heart(17),c2,4))})}}
const flor=(x,y,s,c,r=0)=>at(x,y,s,r,()=>{for(let i=0;i<7;i++)S(E(Math.cos(i*T/7)*19,Math.sin(i*T/7)*19,13),c,5);S(E(0,0,12),c==YE?CO:YE,5)});
const tulipan=(x,y,h,c,sw)=>{if(h<8)return;L(`M${x} ${y}Q${x+sw} ${y-h*.5} ${x+sw} ${y-h}`,7);S(`M${x+2} ${y-h*.25}Q${x+34} ${y-h*.55} ${x+40} ${y-h*.6}Q${x+38} ${y-h*.2} ${x+2} ${y-h*.12}Z`,CY2,5);const k=Math.min(1,h/90);at(x+sw,y-h,k,sw*.012,()=>S('M-24 6L-28-40L-12-22L0-46L12-22L28-40L24 6Q0 26-24 6Z',c,7))};
const N={
mesa(t){at(540,1050,1.1,.03*Math.sin(t*1.2),()=>{const g=[0,1,2,4,5];
 for(let i=0;i<6;i++)at(0,0,1,i*T/6,()=>{const v=i==3;S('M-62-386Q0-408 62-386L58-262L-58-262Z',v?'#fff':CY2,9);if(!v)return;L('M-44-374Q0-388 44-374',6);at(0,-326,1+.1*Math.sin(t*5),Math.PI,()=>S(heart(36),CO,8))});
 const ro=[[CY,lunares()],['#fff',cuadros(CY2)],[YE,null],0,[CY,rayasV()],['#fff',diag(CO,34)]];
 g.forEach((i,n)=>at(0,0,1,i*T/6,()=>{const b=3*Math.sin(t*3+n*2);both(c=>c.translate(b,0));
  for(const m of[-1,1])HN(m*46,-212,Math.PI/2-m*.25,.56,'rel',m);
  U([limb([[-74,-322,52],[0,-330,60],[74,-322,52]]),limb([[-80,-318,40],[-74,-262,34],[-50,-226,28]]),limb([[80,-318,40],[74,-262,34],[50,-226,28]])],ro[i][0],7,ro[i][1]);
  if(n==0){Kf(E(0,-318,42,45));Kf(E(0,-360,22));W_('M0-280L0-344M-24-296Q-32-320-18-346M24-296Q32-320 18-346',5)}
  if(n==1){for(let k=0;k<9;k++)Kf(E(Math.cos(k*T/9)*32,-318+Math.sin(k*T/9)*32,20));Kf(E(0,-318,34));W_('M-26-330q10-12 20 0M4-306q10-12 20 0M2-346q10-12 20 0',5)}
  if(n==2){U(E(0,-318,40,44),'#fff',7);Kf('M-40-326C-44-372 44-372 40-326C30-346-30-346-40-326Z')}
  if(n==3){Kf('M-44-316C-46-376 46-376 44-316L66-250Q50-232 34-262Q0-248-34-262Q-50-232-66-250Z');W_('M0-272L0-354M-26-276L-32-330M26-276L32-330',5)}
  if(n==4){U(E(0,-318,43,46),CO,7);L('M-30-346Q0-326 30-346M-40-316Q0-296 40-316',5);S(E(0,-320,10),'#fff',4)}}));
 U(E(0,0,232),CY,10,()=>{C.fillStyle='#fff';for(let k=0;k<24;k++)C.fill(E(Math.cos(k*T/24)*226,Math.sin(k*T/24)*226,20))});
 for(let i=0;i<6;i++)at(0,0,1,i*T/6,()=>{U(E(0,-160,44),'#fff',7);L(E(0,-160,29),4);if(i!=3)S(E(-6,-162,15,11,.4),[CO,YE,CO,0,YE,CO][i],4);L('M-60-182L-60-138M60-182L60-138',5)});
 flor(-30,-14,1.1,CO);flor(32,-22,1,'#fff');flor(4,32,1.15,YE)})},
pastel(t){picado(t,585);const s=Math.sin(t*2.4),x=540;shadow(540,1476,190);
 pierna([516,1200],[510,1440],{k:'piel',b:-1,z:'frTacon',zc:CO});pierna([564,1200],[570,1440],{k:'piel',z:'frTacon',zc:CO});
 at(0,0,1,0,()=>{U(`M504 1052C470 1140 420 1220 ${392+5*s} 1290Q420 1318 452 1298Q482 1322 512 1302Q542 1324 572 1302Q602 1322 630 1298Q662 1316 ${688+5*s} 1290C660 1220 610 1140 576 1052Z`,CY,LW,lunares('#fff',10,52))});
 for(const m of[-1,1])brazo([x+m*48,928],[x+m*92,1092],{codo:[x+m*112,1010],m:'globo',p:lunares('#fff',10,52),sinM:1});
 torso(x,908,1060,{c:CY,p:lunares('#fff',10,52),esc:'redondo',hi:36,wa:34});L('M504 1058Q540 1068 576 1058',9,CO,C);
 cab(x,832+2*s,.78,.03*s,{h:'chongos',boca:'rie',ojos:'feliz',aretes:1});
 at(540,1092,1,.015*s,()=>{U('M-86-86Q0-104 86-86L86-10L-86-10Z','#fff',8);U('M-86-86Q0-104 86-86L86-54Q70-34 54-54Q36-30 18-54Q0-34-18-54Q-36-30-54-54Q-70-34-86-54Z',CO,6);U('M-120-10L120-10Q112 14 84 14L-84 14Q-112 14-120-10Z',CY2,7);
  for(let i=-1;i<2;i++){U(`M${i*46-7}-132L${i*46+7}-132L${i*46+7}-92L${i*46-7}-92Z`,i?'#fff':YE,5);at(i*46,-134,.42,.1*Math.sin(t*8+i),()=>S(`M0 0C-34-26-12-56 0 ${-86-9*Math.sin(t*13+i)}C12-56 34-26 0 0Z`,YE,14))}});
 HN(454,1102,.75,.6,'fist');HN(626,1102,Math.PI-.75,.6,'fist',-1);
 sp(260,930,28,CY,t,1);sp(850,960,24,YE,t,2);sp(300,1180,20,CO,t,3);sp(830,1200,26,CY,t,4)},
chimenea(t){shadow(540,1486,360);const f=Math.sin(t*11),g=Math.sin(t*7+1);
 U('M210 800L870 800L880 1462L200 1462Z','#fff',9);for(let j=0;j<7;j++)for(let i=0;i<5;i++)if((i*7+j*3)%4)L(`M${226+i*134+(j%2)*50} ${1040+j*62}l${60} -2`,5,CY2,C);
 U('M140 740L940 736L944 800L136 804Z',CY,9);U('M330 1462L330 1210Q540 1090 750 1210L750 1462Z',K,8);
 at(540,1452,1.15,0,()=>{S(`M-110 0C-150-70-90-110-100-${160+10*f}C-60-140-50-120-46-100C-40-170 0-180-6-${230+12*g}C50-190 50-140 54-104C74-120 78-140 76-${160+10*g}C130-100 140-50 100 0Z`,CO,6);S(`M-56 0C-70-50-30-70-30-${106+8*g}C0-90 10-70 14-52C24-64 30-76 30-${88+8*f}C66-50 66-20 50 0Z`,YE,5);S('M-130-14L120-22L124 6L-126 10Z','#fff',7)});
 const st='M-34 0L34 0L34 100Q36 122 60 130Q96 142 88 172Q80 196 44 190L-10 178Q-36 170-36 140Z';
 [[250,CY,lunares()],[405,CO,null],[560,'#fff',diag(CY2,30,9)]].forEach(([x,c,p],i)=>at(x,808,1,.05*Math.sin(t*2.4+i),()=>{L('M0-14L0 4',6);U(st,c,7,p);U('M-42-4L42-4L42 32L-42 32Z','#fff',6)}));
 at(715,808,1,.03*Math.sin(t*2),()=>{ghost([st,'M-42-4L42-4L42 32L-42 32Z'],6);L('M0-16L0 0',6)});
 // niña de espaldas: overol corto y calcetas
 const s=Math.sin(t*2),x=800;shadow(x,1500,100);
 at(x,1486,.92,0,()=>{both(c=>c.translate(-800,-1470));
 for(const m of[-1,1])pierna([800+m*22,1330],[800+m*24,1448],{b:m,k:'short',sh:.95,c:CY2,media:'#fff',mh:.15,mp:stripes(CO,7,16),z:'fr',zc:'#fff'});
 brazo([764,1208],[742,1322],{codo:[742,1266],g:.85,m:'corta',c:YE,hs:.5});brazo([836,1208],[872,1092-3*s],{codo:[882,1160],g:.85,m:'corta',c:YE,hs:.5,hr:-1.65});
 U('M766 1186Q800 1176 834 1186Q848 1196 846 1220L838 1300L762 1300L754 1220Q752 1196 766 1186Z',YE,LW);U('M762 1262L838 1262L848 1346L752 1346Z',CY2,LW);L('M776 1264L818 1186M824 1264L782 1186',9);
 nuca(800,1110,.8,'coletas',{sw:5*s});
})},
flores(t){const s=Math.sin(t*2),f=1+.09*Math.sin(t*12);shadow(520,1482,360);
 for(let i=0;i<7;i++){const u=(t*.22+i/7)%1;sp(690+80*Math.sin(u*5+i),1180-u*480,18*Math.sin(u*Math.PI),i%3?CY:YE,t,i)}
 at(780,690,1.1,.08*s,()=>S(star(58,28),YE,9));
 // mujer arrodillada: vestido largo floreado, rebozo y trenza
 zap(236,1440,'pie',{m:-1,r:.25});
 U('M352 1250C292 1310 220 1390 226 1446Q240 1470 290 1466L560 1466Q604 1462 590 1426C570 1370 520 1300 460 1250Z',CY,LW,florP());L('M300 1440Q360 1400 392 1330M470 1450Q480 1390 456 1330',5);
 U('M360 1120Q400 1096 446 1118C462 1160 462 1210 468 1262L348 1262C340 1210 344 1150 360 1120Z',CY,LW,florP());
 cab(426,1034,.78,.16+.015*s,{dx:.8,h:'lado',trenza:-1,triste:1,sw:3*s});U(limb([[404,1088,30],[402,1116,36]]),'#fff',0.01);
 U('M352 1130Q398 1086 452 1122C478 1160 486 1210 474 1236C440 1210 420 1190 400 1160C380 1210 350 1250 318 1290C306 1230 320 1160 352 1130Z','#fff',LW,rayasV(CY2,24,9));L('M318 1290l-10 26M328 1284l-4 28M340 1272l2 28',5);
 brazo([430,1148],[618,1238],{b:-1,l:104,m:'larga',h:'fist',hs:.6});
 // velas y flores
 L('M632 1236L690 1244',6);S(E(694,1240,7,10),YE,4);
 for(const[x,h,c]of[[724,150,'#fff'],[800,210,CY],[872,120,'#fff']]){U(`M${x-26} ${1462-h}L${x+26} ${1460-h}L${x+27} 1462L${x-27} 1463Z`,c,7);L(`M${x} ${1460-h}l1-14`,5);at(x+1,1446-h,.66,.08*Math.sin(t*7+x),()=>S(`M0 0C-34-26-12-56 0 ${-86*f}C12-56 34-26 0 0Z`,CO,9))}
 flor(660,1440,1.25,YE);flor(760,1446,1.1,CO);flor(838,1440,1.25,YE);flor(930,1444,1.15,CO);flor(708,1408,.9,CO)},
espaldas(t){const b=2*Math.sin(t*2);shadow(400,1480,240);shadow(700,1480,240);
 // hilo roto
 const g=12*ez(t/1.5);L(`M330 1220C300 1000 420 900 ${500-g} 884`,7,CO,C);L(`M770 1240C800 1010 660 900 ${580+g} 888`,7,CO,C);L(`M${500-g} 884l24-16M${500-g} 884l28 2M${500-g} 884l22 18M${580+g} 888l-24-14M${580+g} 888l-28 4M${580+g} 888l-20 20`,5,CO,C);
 at(540,820,1,.05*b,()=>{L('M-20-30L-36-58M20-30L36-58M0-34L0-66',7)});
 // ella: rizos, playera sin mangas, shorts y tenis
 pierna([474,1424],[262,1446],{b:-1,l:148,k:'short',sh:.55,c:CY,p:cuadros(),z:'tenis',zc:CO,m:-1,media:'#fff',mh:.72});
 cab(458,1138+b,.82,-.12,{dx:-.8,h:'rizos',triste:1});U(limb([[472,1196+b,30],[480,1222+b,36]]),'#fff',LW);
 U(limb([[486,1244+b,72],[494,1320,70],[482,1410,82]]),'#fff',LW,stripes(CY2,8,22));pierna([474,1424],[322,1446],{b:-1,l:140,k:'short',sh:.55,c:CY,p:cuadros(),z:'tenis',zc:CO,m:-1,media:'#fff',mh:.72});
 brazo([478,1252+b],[384,1290],{codo:[446,1334],m:'nada',hm:-1,hr:2.7});
 // él: tupé, bigote, overol
 const ov={k:'pant',c:CY2,z:'tenis',zc:K};pierna([610,1424],[838,1446],{...ov,b:1,l:136});
 cab(624,1130+b,.82,.12,{dx:.8,h:'tupe',bigote:1,triste:1});U(limb([[610,1190+b,32],[602,1220+b,38]]),'#fff',LW);
 U(limb([[596,1244+b,78],[590,1320,78],[600,1410,86]]),YE,LW);U('M572 1300L640 1296L648 1448L560 1450Z',CY2,LW);L(`M632 1300L616 ${1212+b}`,12);S(E(630,1306,8),'#fff',4);
 pierna([610,1424],[772,1446],{...ov,b:1,l:142});
 brazo([604,1252+b],[704,1290],{codo:[638,1336],m:'corta',c:YE,hr:.44})},
barco(t){const s=Math.sin(t*2.2),d=70*io(t/3.6);
 for(let j=0;j<4;j++)for(let i=0;i<6;i++){const x=470+i*104+(j%2)*46+12*Math.sin(t*1.6+j),y=1330+j*46;if(x<1010)L(`M${x} ${y}q17-16 34 0t34 0`,7,j%2?CY:CY2,C)}
 at(740+d,1290+5*s,1-.1*io(t/3.6),.035*s,()=>{ghost([E(-46,-92,32,38),limb([[-46,-60,26],[-46,-44,30]]),'M-108 16Q-104-46-46-46Q12-46 14 16Z'],6);L('M44 0L44-420',11);S('M58-410Q190-270 200-70L58-66Z','#fff',9);at(110,-160,1.1,0,()=>S(heart(38),CO,7));S('M30-384Q-40-240-60-150L30-146Z',CY,8);S(`M44-420L${100+8*s}-440L44-456Z`,CO,6);U('M-170 0L210 0Q196 74 140 84L-108 84Q-156 70-170 0Z',CY2,9);L('M-150 28L190 28',6)});
 S(E(880,720,46),'#fff',8);for(let i=0;i<10;i++)at(880,720,1,i*T/10+t*.2,()=>L('M0-62L0-80',7,YE,C));
 // muelle
 for(const x of[130,300,450])U(`M${x} 1440L${x+34} 1440L${x+32} 1530L${x+2} 1530Z`,'#fff',7);U('M60 1424L510 1420L514 1452L58 1456Z',CY,8);L('M150 1424L150 1452M250 1423L250 1452M350 1422L350 1452M440 1421L440 1452',5);
 // persona: gabardina, sombrero, botas
 pierna([268,1140],[256,1396],{k:'pant',c:K,z:'tenis',zc:CO});pierna([306,1140],[312,1396],{k:'pant',c:K,z:'tenis',zc:CO});
 brazo([326,922],[430,772],{codo:[420,880],m:'larga',c:CY,h:'open',hr:-1.5+.22*Math.sin(t*6)});
 brazo([240,920],[228,1118],{b:-1,l:102,m:'larga',c:CY});
 U(`M262 884L312 884Q340 890 344 920C340 980 334 1010 336 1040C350 1110 364 1200 ${372+4*s} 1262L${208+5*s} 1266C222 1190 236 1110 240 1040C240 1000 232 960 232 920Q236 890 262 884Z`,CY,LW);L('M302 900L306 1262M238 1040L338 1036',5.5);U('M236 1026L340 1022L340 1046L236 1050Z','#fff',5);S(E(322,960,5),K,1);S(E(324,1080,5),K,1);
 U('M262 878L300 908L286 946L250 900Z','#fff',5);U('M318 878L300 908L322 940L338 898Z','#fff',5);
 cab(292,816,.76,.05,{dx:.8,h:'sombrero',triste:1,lag:(t*.45)%1});
},
grupo(t){const s=Math.sin(t*3.6),d=4*Math.abs(s);shadow(540,1476,330);
 for(let i=0;i<16;i++){const x=[90,170,930,1000,130,970,60,900][i%8]+rnd(i)*40,y=640+((rnd(i+30)*820+t*130)%820);at(x,y,1,i+t*2,()=>i%2?L('M-10 0L10 0',10,[CO,CY2,YE,TE][i%4],C):L('M-14 0q7-12 14 0t14 0',6,[CO,CY2,YE,TE][(i>>1)%4],C))}
 const gx=196+10*Math.sin(t*1.7);L(`M262 806Q240 760 ${gx} 730`,4);at(gx,652,1,.06*Math.sin(t*1.7),()=>{S('M0-84C-74-84-74 20-10 72L10 72C74 20 74-84 0-84Z',CO,8);S('M-12 72L12 72L16 86L-16 86Z',CO,5);L('M-34-46Q-26-62-10-64',7,'#fff',C)});
 at(0,-d,1,0,()=>{
 brazo([486,922],[322,934],{b:-1,l:92,m:'corta',p:florP(),h:0});brazo([594,922],[758,934],{b:1,l:92,m:'corta',p:florP(),h:0});
 // jumpsuit ancho
 pierna([326,1090],[312,1440+d],{k:'ancho',c:CY2,b:-1,z:'fr',zc:'#fff'});pierna([366,1090],[382,1440+d],{k:'ancho',c:CY2,z:'fr',zc:'#fff'});
 brazo([302,930],[258,812],{b:1,l:84,m:'nada',h:'fist'});torso(346,912,1110,{c:CY2,esc:'tirantes'});U('M308 1030L384 1030L386 1054L306 1054Z',YE,5);
 cab(346,838,.76,-.05+.03*s,{h:'fleco',dx:.3,boca:'rie',ojos:'feliz'});
 // vestido a rayas y botas
 pierna([724,1140],[718,1440+d],{k:'piel',b:-1,z:'frBota',zc:K});pierna([764,1140],[772,1440+d],{k:'piel',z:'frBota',zc:K});
 brazo([786,930],[838,812],{b:-1,l:84,m:'nada',h:'fist',hm:-1});
 U(`M708 1034C690 1100 664 1160 ${650+4*s} 1214Q744 1240 ${838+4*s} 1214C824 1160 798 1100 780 1034Z`,'#fff',LW,rayasV(CY2,30,12));torso(744,912,1044,{c:'#fff',p:rayasV(CY2,30,12),esc:'v',hi:37});
 cab(744,838,.76,.05+.03*s,{h:'ondas',dx:-.3,boca:'rie',ojos:'feliz',sw:5*s,fiesta:CY});
 L('M842 800L862 742',5);for(let i=0;i<9;i++)at(866,730,1,i*T/9+t*3,()=>L(`M0-16L0-${34+8*(i%2)}`,6,i%2?YE:CO,C));
 // camisa hawaiana y bermudas
 pierna([516,1100],[506,1440+d],{k:'short',c:'#fff',p:cuadros(K,30,4),sh:.86,b:-1,z:'fr',zc:YE,media:'#fff',mh:.8});pierna([564,1100],[574,1440+d],{k:'short',c:'#fff',p:cuadros(K,30,4),sh:.86,z:'fr',zc:YE,media:'#fff',mh:.8});
 torso(540,900,1112,{p:florP(),esc:'camisa',w:56,wa:46,hi:48,cc:CY});cab(540,824,.8,.04*s,{h:'calvo',barba:1,ojos:'feliz',fiesta:CO});})},
presente(t){const b=6*Math.sin(t*1.8);
 at(0,b*.4,1,0,()=>ghost([E(548,776,120,142),limb([[560,880,110],[560,960,130]]),`M214 1500C200 1160 330 1010 560 1000C790 1010 920 1160 900 1500Z`],9));
 at(540,1500,2.05,0,()=>{both(c=>c.translate(0,b*.25));
  U('M-150 20C-160-110-110-176-40-190L40-190C110-176 160-110 150 20Z',CY,5);L('M-104 20C-106-40-104-80-92-106M104 20C106-40 104-80 92-106',4);
  U('M-62-186C-80-150-40-120 0-116C40-120 80-150 62-186C40-170-40-170-62-186Z',CY2,5);L('M-18-120L-22-60M18-120L22-66',4.5);L('M-22-60l-1 12M22-66l1 12',7,CO);
  U('M-64 20L-52-34L52-34L64 20Z',CY,4);
  cab(0,-236,1.02,.06+.02*Math.sin(t*1.6),{h:'gorro',gp:zig('#fff',30),triste:1,lag:(t*.45)%1,dx:-.25,gb:YE})});
 // abrazo de la silueta
 for(const m of[-1,1])at(540+m*222,1206+b*.4,1.3,m*.3,()=>{both(c=>c.scale(m,1));ghost([limb([[66,-40,50],[30,-14,58],[0,2,58]]),...[-26,-8,10,27].map((y,i)=>limb([[0,y+4,20],[-44+Math.abs(i-1.2)*7,y+22,17]]))],6)});
 at(540,1330+b,1,0,()=>S(heart(28),CO,7));sp(170,860,30,CY,t,1);sp(930,830,24,YE,t,2);sp(150,1120,18,CO,t,3);sp(960,1060,22,CY,t,4)},
disco(t){const s=Math.sin(t*3),q=Math.sin(t*2);C.fillStyle=CY;C.globalAlpha=.5;C.fill(E(560,1440,470,64));C.globalAlpha=1;L(E(560,1440,470,64),6,CY2,C);
 // gramófono
 U('M96 1330L330 1326L336 1424L92 1428Z','#fff',9);L('M112 1396L320 1392',5);U(E(214,1322,104,26),K,6);W_(E(214,1322,66,15),4);at(214,1322,1,0,()=>S(E(0,0,26,8),CO,5));L(`M${214+80*Math.cos(t*4)} ${1322+18*Math.sin(t*4)}l10 2`,4,'#fff');
 L('M318 1330C360 1270 330 1180 262 1130',16);U('M282 1150C200 1140 90 1060 60 960C110 860 230 800 330 812C330 930 330 1060 282 1150Z',CY,9);L('M282 1150C230 1080 150 990 60 960M282 1150C260 1040 210 920 170 866M282 1150C300 1040 300 900 330 812',6);
 for(let i=0;i<5;i++){const u=(t*.28+i/5)%1;at(330+u*520,900-120*Math.sin(u*Math.PI)-i*18,1.15*Math.sin(u*Math.PI),.2*Math.sin(t*3+i),()=>i%2?S(heart(26),CO,7):(S(E(-12,26,15,11,-.3),[YE,CY2][i%4/2],6),L('M2 22L2-36Q22-30 26-10',7)))}
 // chica boca abajo: audífonos, shorts y calcetas altas
 const pd=(x,y,a)=>{const e=[x+112*Math.sin(a),y-112*Math.cos(a)];zap(e[0],e[1],'calc',{col:YE,m:-1,r:Math.PI+a-.75});pierna([770,1396],e,{rod:[x,y],k:'short',sh:.78,c:'#fff',p:lunares(CO,8,32),media:YE,mh:.25})};
 pd(904,1406,.34-.16*q);
 U(limb([[560,1356,80],[650,1392,74],[770,1398,86]]),CY2,LW,diag('#fff',34,9));
 pd(892,1414,-.02+.16*q);
 U(limb([[524,1310,32],[546,1340,40]]),'#fff',LW);
 cab(488,1236,.92,-.1+.05*q,{dx:-.6,h:'lacio',aud:1,sw:0});
 brazo([560,1350],[494,1330],{codo:[508,1412],m:'corta',c:CY2,p:diag('#fff',34,9),h:'fist',hs:.6,hr:-1.7})},
tandem(t){const a=t*5,s=Math.sin(t*5);L('M60 1466L1020 1462',7);for(let i=0;i<5;i++){const x=((i*230-t*300)%1150+1150)%1150-30;L(`M${x} 1490l60 0`,7,CY2,C)}
 for(const x of[240,846]){L(E(x,1350,108),13);L(E(x,1350,90),5,CY2,C);for(let i=0;i<8;i++)L(`M${x} 1350L${x+Math.cos(a+i*T/8)*96} ${1350+Math.sin(a+i*T/8)*96}`,4);S(E(x,1350,13),CO,6)}
 const px=(cx,k)=>[cx+Math.cos(a+k)*34,1362+Math.sin(a+k)*34];
 // silueta en el asiento de atrás
 const p1=px(402,0);ghost([E(372,874,42,50),limb([[366,914,34],[358,944,38]]),limb([[352,966,78],[338,1050,72],[322,1136,84]]),limb([[330,1144,58],[416,1200,48],[p1[0],p1[1]-20,34]]),limb([[360,980,36],[420,1060,32],[492,1104,24]])],7);
 L(`M240 1350L322 1176L402 1362ZM322 1200L552 1196L402 1362L616 1362L552 1190M552 1204L770 1180L616 1362M764 1140L846 1350M240 1350L402 1362`,13,YE,C);L(`M240 1350L322 1176L402 1362ZM322 1200L552 1196L402 1362L616 1362L552 1190M552 1204L770 1180L616 1362M764 1140L846 1350M240 1350L402 1362`,5);
 S('M280 1160Q322 1146 366 1162L352 1180L290 1180Z',K,4);L('M480 1100L504 1108L520 1196',9);L('M744 1084L780 1080L764 1140',10);
 for(const[cx,k]of[[402,0],[402,Math.PI],[616,0]]){const p=px(cx,k);L(`M${cx} 1362L${p[0]} ${p[1]}M${p[0]-16} ${p[1]}l32 0`,7)}S(E(402,1362,14),YE,5);
 // ella: casco, trenza al viento, vestido de corazones, sandalias
 const A=px(616,Math.PI),B=px(616,0);pierna([566,1140],[A[0]-6,A[1]-24],{k:'piel',b:1,l:130,z:'sandalia',zc:YE});
 S('M506 1158Q552 1144 600 1160L584 1180L520 1180Z',K,4);
 cab(628,862,.8,.08+.02*s,{dx:.9,h:'casco',boca:'rie',ojos:'feliz'});for(let i=0;i<6;i++)U(limb([[572-i*21,892+i*5+(4+i)*s-6,15],[562-i*21,900+i*5+(4+i)*s+8,15]]),K,2);S(E(446,928+10*s,9),CO,5);
 U(limb([[616,916,30],[606,946,36]]),'#fff',LW);U(limb([[602,968,72],[584,1050,62],[566,1130,76]]),CY2,LW,corP());
 pierna([570,1140],[B[0]-6,B[1]-24],{k:'piel',b:1,l:130,z:'sandalia',zc:YE});
 U(`M548 1098C500 1130 450 1160 ${408-6*s} ${1190+10*s}Q440 1216 476 1200Q520 1222 566 1200Q630 1226 690 1212C706 1180 650 1110 604 1092Z`,CY2,LW,corP());
 brazo([608,982],[738,1066],{codo:[626,1072],hr:-.05,m:'corta',c:CY2,p:corP(),h:'fist'});
 L(`M110 960l${90} 0M70 1040l110 0M130 1120l70 0`,8,CY2,C);at(860,1000,1,0,()=>{S('M-60 0L40 0L30 60L-50 60Z','#fff',6);L('M-50 20L34 20M-54 40L32 40M-30 0L-26 60M0 0L0 60M22 0L18 60',4);flor(-34,-10,.7,YE);flor(2,-20,.8,CO);flor(30,-8,.65,CY)});L('M782 1096L812 1040',7)},
sombrero(t){const s=Math.sin(t*1.8),b=2*s;
 // silla vacía de frente con sombrero y suéter
 L('M650 1240L642 850M850 1240L858 850',18);for(const y of[884,960,1036])U(`M646 ${y}Q750 ${y-22} 854 ${y}L853 ${y+36}Q750 ${y+14} 647 ${y+36}Z`,'#fff',8);
 at(852,838,1,.12+.02*s,()=>{U('M-50-10C-54-86 54-86 50-10Z',CY2,8);U('M-52-26Q0-12 52-26L52-6Q0 8-52-6Z',CO,5);U('M-100 0Q0-30 100 0Q60 22 0 20Q-60 22-100 0Z',CY2,8)});
 U('M640 1010Q690 990 730 1000L742 1180L700 1220L640 1200Z',YE,8);L('M652 1190L700 1204M660 1030L664 1180M690 1016L696 1196',5);
 // señora de cabello blanco, chaleco a cuadros
 torso(330,1104+b,1300,{c:'#fff',p:cuadros(CY2,38,8),esc:'camisa',cc:'#fff',w:58,wa:50,hi:56});
 cab(350,1022+b,.92,.13+.015*s,{h:'lado',hc:'#fff',lentes:1,triste:1,dx:.5,aretes:1,lag:(t*.4)%1});
 // mesa con mantel
 U('M90 1236L990 1232L1002 1300L78 1304Z',CY,9);U('M110 1300L970 1298L950 1500L130 1502Z','#fff',9,lunares(CY2,13,64));let d='M78 1300';for(let i=0;i<14;i++)d+='q33 44 66 0';U(d+'Z',CY,7);
 brazo([276,1132+b],[318,1252],{codo:[226,1236],m:'larga',c:CY,hr:.04});
 brazo([384,1132+b],[418,1128+b],{codo:[446,1238],m:'larga',c:CY,hs:.6,hr:-2.0});
 at(560,1236,1,0,()=>{U('M-66-52L66-54Q58 0 24 4L-24 4Q-58 0-66-52Z',CO,8);U(E(0,-53,66,13),'#fff',6);for(let i=0;i<3;i++)L(`M${-28+i*28}-76q${10*Math.sin(t*3+i)}-18 0-34t0-32`,6,CY2,C)});
 at(752,1236,1,0,()=>{U(E(0,-4,78,14),'#fff',7);L(E(0,-6,46,7),4);L('M-100-26L-100 4M100-26L100 4',5)});at(752,1180-6*s,1,.05*s,()=>S(heart(26),CO,7));
 sp(170,900,26,CY,t,1);sp(520,860,22,YE,t,2);sp(960,1110,20,CO,t,3)},
banca(t){const s=Math.sin(t*1.8);shadow(540,1482,330);
 // constelación en forma de corazón
 const st=[[540,960],[430,860],[398,750],[462,670],[540,720],[618,670],[682,750],[650,860]],n=cl(t/1.5)*8;for(let i=0;i<8;i++){const a=st[i],b=st[(i+1)%8],u=cl(n-i);if(u>0)L(`M${a[0]} ${a[1]}L${a[0]+(b[0]-a[0])*u} ${a[1]+(b[1]-a[1])*u}`,5,CY2,C)}
 st.forEach(([x,y],i)=>sp(x,y,24+4*(i%3),[YE,CY,CO,'#fff'][i%4],t,i));sp(200,760,20,CY,t,1);sp(880,740,22,YE,t,3);sp(170,960,16,CO,t,2);sp(910,940,18,CY,t,5);
 // piernas bajo la banca
 for(const m of[-1,1]){pierna([420+m*28,1330],[420+m*30,1446],{k:'pant',c:K,b:m,z:'fr',zc:YE});pierna([650+m*20,1320],[650+m*22+4*s*m,1408],{k:'piel',b:m,media:CO,mh:.4,z:'fr',zc:'#fff'})}
 // niña con vestido y moño
 brazo([694,1160],[716,1280],{b:1,l:64,m:'globo',c:YE,h:0});
 U('M622 1136Q650 1126 678 1136Q700 1144 698 1172L704 1250L728 1334L572 1334L596 1250L602 1172Q600 1144 622 1136Z',YE,LW,lunares('#fff',8,36));L('M598 1250L702 1250',7);
 nuca(650,1078,.8,'mono',{r:-.1-.02*s});
 brazo([482,1110],[640,1156],{codo:[556,1184],hr:.25,m:'larga',c:'#fff',p:cuadros(CY2,30,6),h:'rel'});
 // abuelo de espaldas con tirantes y boina
 brazo([356,1110],[340,1270],{b:-1,l:86,m:'larga',c:'#fff',p:cuadros(CY2,30,6),h:0});
 U('M382 1070Q420 1056 458 1070Q494 1080 496 1120L490 1330L350 1330L344 1120Q346 1080 382 1070Z','#fff',LW,cuadros(CY2,30,6));L('M388 1068L440 1330M452 1068L400 1330',10,CO);
 nuca(420,1000,.92,'boinaP',{r:.05+.02*s});
 // banca
 L('M250 1300L240 1462M830 1300L840 1462',14);for(const y of[1216,1274])U(`M206 ${y}L874 ${y-4}L876 ${y+34}L204 ${y+38}Z`,CY,8);U('M190 1332L890 1328L894 1360L186 1364Z',CY2,8);
 for(const x of[270,810])for(const y of[1234,1292])S(E(x,y,6),'#fff',4)},
llanto(t){const s=Math.sin(t*2),u=ez(t/2.6);shadow(540,1490,400);
 [[150,200,CO,8],[238,280,YE,-6],[322,170,CY,6],[770,180,YE,-6],[850,290,CO,8],[942,210,CY,-8]].forEach(([x,h,c,w],i)=>tulipan(x,1476,h*cl(u*1.5-i*.08),c,w+5*Math.sin(t*2+i)));
 // hombre de cabello corto y barba: playera a rayas, pantalón largo y tenis
 for(const m of[-1,1])brazo([540+m*62,1158],[540+m*132,1392],{codo:[540+m*104,1276],m:'corta',c:'#fff',p:stripes(CY2,12,38),sinM:1});
 torso(540,1130,1400,{c:'#fff',p:stripes(CY2,12,38),esc:'redondo',w:66,wa:58,hi:62});
 zap(626,1450,'tenis',{col:CO,r:.08});U(limb([[496,1396,76],[396,1434,62],[380,1446,54]]),CY,LW);U(limb([[380,1446,50],[480,1468,44],[606,1458,40]]),CY,LW);
 zap(454,1450,'tenis',{col:CO,m:-1,r:-.08});U(limb([[584,1396,76],[684,1434,62],[700,1446,54]]),CY,LW);U(limb([[700,1446,50],[600,1470,44],[474,1460,40]]),CY,LW);
 for(const m of[-1,1])brazo([540+m*62,1158],[540+m*132,1392],{codo:[540+m*104,1276],solo:1,hr:Math.PI/2-m*.25,hm:-m});
 cab(540,1030,1.06,.05*s,{h:'corto',barba:1,triste:1});
 for(const m of[-1,1])for(let i=0;i<4;i++){const v=(t*.6+i/4)%1,x=540+m*(34+v*v*250),y=1052+v*v*390;if(v>.06)at(x,y,Math.min(1,6*(1-v)),-m*.5*(1-v),()=>U('M0-22q-17 26 0 34q17-8 0-34Z',CY2,5))}
 sp(300,860,24,CY,t,1);sp(790,840,26,YE,t,2);sp(540,790,20,CO,t,3)},
hueco(t){const s=Math.sin(t*2),x=480,X=740+14*s,Y=760-40*ez(t/2);shadow(480,1476,150);
 pierna([456,1160],[448,1440],{k:'piel',b:-1,z:'frBota',zc:YE});pierna([504,1160],[514,1440],{k:'piel',z:'frBota',zc:YE});
 U('M440 1070L520 1070Q560 1150 572 1236L388 1236Q400 1150 440 1070Z','#fff',LW,cuadros(K,34,4));L('M452 1090L432 1234M480 1090L480 1236M508 1090L528 1234',4.5);
 brazo([432,930],[414,1116],{codo:[408,1026],m:'larga',c:CY,hr:1.3});brazo([528,930],[632,1006],{codo:[566,1034],m:'larga',c:CY,sinM:1});
 torso(480,906,1084,{c:CY,esc:'redondo',w:54,wa:40,hi:42});
 at(482,1022,.88,0,()=>{both(c=>{c.save();c.globalCompositeOperation='destination-out';c.fill(P(heart(42)));c.restore()});I.save();I.setLineDash([12,13]);L(heart(42),7);I.restore()});
 cab(480,828,.8,-.03+.02*s,{h:'lacio',dx:.35,triste:1,sw:4*s});
 L(`M650 984C690 930 700 890 ${X} ${Y+76}`,5);HN(640,996,-.95,.62,'fist');
 at(X,Y,1,.08*s,()=>{S(heart(88),CO,10);L('M-46-34Q-40-54-22-54',9,'#fff',C)});
 sp(260,840,24,CY,t,1);sp(250,1120,20,YE,t,2);sp(820,1080,28,CY,t,3);sp(740,1260,20,CO,t,4)},
salto(t){const s=Math.sin(t*4),j=46*Math.abs(Math.sin(t*2.6)),q=Math.sin(t*2.6);shadow(540,1482,150-j);
 const cs=[CO,CY2,YE,TE];for(let i=0;i<6;i++){const x=[110,250,880,1000,170,940][i],y=[700,640,650,760,1040,1080][i]+14*Math.sin(t*2+i);L(`M${x} ${y}q26 24 0 48t0 48t0 48`,10,cs[i%4],C)}
 for(let i=0;i<16;i++){const x=70+rnd(i)*940,y=640+((rnd(i+40)*800+t*120)%800);if(Math.abs(x-540)>230)at(x,y,1,i+t*2,()=>S(i%3?E(0,0,8):star(15,7),cs[i%4],4))}
 at(540,1440-j,1,.05*q,()=>{both(c=>c.translate(-540,-1440));
 pierna([520,1180],[470,1396],{k:'piel',b:-1,l:114,z:'pie',m:-1,zr:-.55});pierna([566,1180],[690,1330],{k:'piel',b:1,l:122,z:'pie',zr:.5});
 brazo([500,934],[372+4*q,776],{codo:[422,862],m:'larga',c:CY,h:'open',hm:-1,hr:-1.95-.12*q});brazo([580,934],[708+4*q,776],{codo:[658,862],m:'larga',c:CY,h:'open',hr:-1.2-.12*q});
 U(`M506 1066C440 1140 340 1180 ${262+14*q} ${1236+16*q}Q300 1290 360 1262Q410 1310 470 1276Q530 1320 590 1280Q650 1314 700 1264Q770 1286 ${822+14*q} ${1222-16*q}C740 1180 640 1140 574 1066Z`,CY,LW,()=>{for(let i=0;i<9;i++)L(`M540 1050L${230+i*78+10*q} 1320`,12,'#fff',C)});L('M512 1080Q440 1180 370 1240M540 1080Q530 1190 520 1270M568 1080Q640 1180 700 1236',5);
 torso(540,916,1074,{c:CY,esc:'v',hi:36,wa:34});L('M504 1068Q540 1080 576 1068',10,CO,C);
 cab(540,838,.8,.08*q,{h:'puffs',boca:'rie',ojos:'feliz',sw:10*s,aretes:1})})},
arbol(t){const s=Math.sin(t*1.7);shadow(540,1482,380);
 // árbol con copa de corazón
 U('M500 1470C520 1360 512 1240 500 1130C470 1080 420 1050 380 1020L404 996C450 1020 500 1050 530 1080L532 960L560 960L562 1080C590 1050 640 1020 680 996L702 1022C660 1050 610 1080 586 1130C572 1240 570 1360 594 1470Z','#fff',9);L('M530 1400Q540 1330 532 1260M558 1440Q548 1380 554 1330M540 1200Q546 1170 542 1140',6);
 at(542,840,1+.012*s,.01*s,()=>{S(heart(318),CY,12);for(let i=0;i<26;i++){const a=i*2.4,r=26+i*8.3,x=Math.cos(a)*r*1.05,y=Math.sin(a)*r*.72-14;at(x,y,1,a+.15*Math.sin(t*2+i),()=>i%5==0?S(heart(20),CO,5):i%5==2?S(heart(15),YE,5):S('M0-20Q22-4 0 20Q-22-4 0-20Z',i%2?CY2:'#fff',5))}});
 const col=(x,a,f)=>at(x,1030,1,a,()=>{L('M-46 0L-46 300M46 0L46 300',6);f()});
 // columpio con ella: boina y jumper
 col(280,.09*s,()=>{for(const m of[-1,1])pierna([m*18,296],[m*20-26*s,404],{k:'piel',b:m,l:58,media:'#fff',mh:.35,mp:stripes(CY2,6,14),z:'fr',zc:K});
  U('M-66 296L66 296L66 314L-66 314Z',YE,6);U('M-30 220L30 220L54 316L-54 316Z',CY2,LW,cuadros('#fff',30,6));for(const m of[-1,1])brazo([m*32,166],[m*48,164],{codo:[m*66,214],g:.72,m:'larga',c:'#fff',sinM:1});torso(0,146,240,{c:'#fff',w:36,wa:28,hi:32,esc:'redondo'});U('M-24 190L24 190L28 244L-28 244Z',CY2,5);L('M-20 192L-24 140M20 192L24 140',8);
  cab(0,82,.66,-.06*s,{h:'boina',dx:.5,ojos:'feliz'});for(const m of[-1,1])HN(m*47,150,-Math.PI/2,.46,'fist',m)});
 // columpio vacío
 col(800,.09*Math.sin(t*1.7-.4),()=>{U('M-66 296L66 296L66 314L-66 314Z',YE,6);at(0,262,1+.08*Math.sin(t*4),0,()=>S(heart(32),CO,8))});
 for(let i=0;i<6;i++){const u=(t*.2+i/6)%1;at([380,470,640,700,420,620][i]+40*Math.sin(u*6+i),1090+u*360,Math.min(1,5*(1-u),5*u),u*5+i,()=>S('M0-16Q18-3 0 16Q-18-3 0-16Z',[CY2,CY,YE][i%3],5))}}
};
const SEQ=[N.mesa,N.pastel,N.chimenea,N.flores,N.espaldas,N.barco,N.grupo,N.presente,N.disco,N.tandem,N.sombrero,N.banca,N.llanto,N.hueco,N.salto,N.arbol];
const raw=[
[3.0,['¿Has escuchado hablar del','síndrome de la *silla vacía*?'],'c'],
[3.0,['Es esa sensación que aparece','cuando llega una *celebración*'],'w'],
[3.2,['y nos damos cuenta de que alguien','que amamos *ya no está*.'],'w'],
[2.4,['Puede ser una persona','que *falleció*,'],'w'],
[2.3,['alguien de quien','nos *separamos*'],'w'],
[3.8,['o alguien que, por distintas circunstancias,','ya no forma parte de *nuestra vida*.'],'w'],
[3.2,['Y aunque haya risas, reuniones, brindis','y motivos para *celebrar*,'],'w'],
[2.8,['su ausencia puede hacerse','mucho *más presente*.'],'w'],
[3.0,['Quizá extrañas su voz,','sus historias, sus *abrazos*'],'w'],
[3.2,['o simplemente compartir esos momentos','que antes *vivían juntos*.'],'w'],
[3.6,['Si este año hay una silla vacía en tu mesa,','date permiso de *extrañar*,'],'c'],
[2.5,['recordar y *hablar*','de esa persona.'],'w'],
[3.6,['No tienes que esconder tu *tristeza*','para acompañar la alegría de los demás.'],'w'],
[2.6,['Porque alguien puede hacerte','*mucha falta*'],'w'],
[3.6,['y, al mismo tiempo, puedes encontrar','momentos para disfrutar y *celebrar*.'],'c'],
[4.0,['El amor *permanece*, incluso cuando','alguien ya no está físicamente.'],'c'],[2.8]];
let _q=0;const SC=raw.map(r=>{const o=[+_q.toFixed(2),...r.slice(1)];_q+=r[0];return o});
const NS=SEQ.length,DUR=52.6;
function scribble(ctx,u,x0,y0,x1,y1){ctx.beginPath();const n=9,tot=u*n;ctx.moveTo(x0,y0);
 for(let i=0;i<Math.ceil(tot);i++){const f=Math.min(1,tot-i),a=i%2,b=1-a;const X=k=>k?x1:x0,yy=y0+(y1-y0)*i/n,ye=y0+(y1-y0)*(i+1)/n+(a?40:-40);ctx.lineTo(X(a)+(X(b)-X(a))*f,yy+(ye-yy)*f)}
 ctx.lineWidth=170;ctx.lineCap=ctx.lineJoin='round';ctx.stroke()}
function grain(c,g,k){c.save();c.setTransform(1,0,0,1,0,0);c.globalCompositeOperation='destination-out';const p=c.createPattern(img[g],'repeat');p.setTransform(new DOMMatrix().translate(k*317,k*191));c.fillStyle=p;c.fillRect(0,0,W,H);c.restore()}
function mark(x,y,w,kind,u,ctx){if(u<=0)return;ctx.strokeStyle=CY2;ctx.lineCap=ctx.lineJoin='round';ctx.beginPath();
 if(kind=='c'){ctx.lineWidth=8;const cx=x+w/2,cy=y-14,N=70;for(let i=0;i<=N*u;i++){const a=-2.4+i/N*T*1.12,k=1+.05*i/N;ctx.lineTo(cx+Math.cos(a)*(w/2+22)*k,cy+Math.sin(a)*(34)*k)}}
 else{ctx.lineWidth=9;for(let i=0;i<=60*u;i++)ctx.lineTo(x-4+(w+8)*i/60,y+18+4*Math.sin(i/60*w/13))}ctx.stroke()}
function text(s,t){const fs=45,lh=63,ls=s[1];const y0=350-(ls.length-1)*lh/2+16;let wi=0;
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
  if(rv<1){M.strokeStyle='#000';scribble(M,rv,-40,600,1120,1560);both(c=>{c.save();c.globalCompositeOperation='destination-in';c.drawImage(M.canvas,0,0);c.restore()})}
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
