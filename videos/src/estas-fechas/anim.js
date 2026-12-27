const W=1080,H=1920,T=Math.PI*2;
const CY='#9ceeea',CY2='#62dedd',CO='#ff8f7d',YE='#ffd257',TE='#2fb3ad',K='#0b0b0b';
const mk=()=>{const c=document.createElement('canvas');c.width=W;c.height=H;return c.getContext('2d')};
const out=document.getElementById('c').getContext('2d'),I=mk(),C=mk(),M=mk(),TX=mk();
const img={};const names=['girl_ink','girl_col','heart_ink','heart_col','man_ink','man_col','logo','gcol','gink'];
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
function pic(n,x,y,w){for(const[c,s]of[[C,'_col'],[I,'_ink']]){const i=img[n+s];c.drawImage(i,x,y,w,w*i.height/i.width)}}
const star=(R,r=R*.45,n=5)=>{let d='';for(let i=0;i<n*2;i++){const a=-T/4+i*T/n/2,q=i%2?r:R;d+=(i?'L':'M')+(Math.cos(a)*q).toFixed(1)+' '+(Math.sin(a)*q).toFixed(1)}return d+'Z'};
const spark=R=>`M0 ${-R}Q${R*.12} ${-R*.12} ${R*.7} 0Q${R*.12} ${R*.12} 0 ${R}Q${-R*.12} ${R*.12} ${-R*.7} 0Q${-R*.12} ${-R*.12} 0 ${-R}Z`;
const heart=R=>`M0 ${R*.9}C${-R*1.5} ${-R*.1} ${-R*.8} ${-R*1.1} 0 ${-R*.4}C${R*.8} ${-R*1.1} ${R*1.5} ${-R*.1} 0 ${R*.9}Z`;
const cloudP='M-150 60C-235 60-235-40-150-42C-150-125-40-140-10-85C40-135 135-105 125-35C205-40 215 60 135 60Z';
function sp(x,y,R,col,t,i){at(x,y,.8+.2*Math.sin(t*4+i*2),0,()=>S(spark(R),col,6))}
function shadow(x,y,w){for(let i=0;i<3;i++)L(`M${x-w+i*30} ${y+i*13}L${x+w-i*42} ${y+i*13-3}`,7,CY,C)}
function rain(x,y,w,h,t,n){for(let i=0;i<n;i++){const u=(rnd(i+5)+t*.75)%1,px=x+(i+.5)/n*w+rnd(i)*20-10,py=y+u*h;L(`M${px} ${py}l-5 34`,9,i%3?CY2:TE,C)}}
function cloud(x,y,s,dark){at(x,y,s,0,()=>{S(cloudP,dark?CY:'#fff',12);
 if(dark)for(let i=0;i<9;i++)L(`M${-140+i*31} ${42-(i%2)*8}L${-105+i*27} ${-25-(i%3)*14}`,8)})}
function girl(x,y,s,rot){at(x,y,s,rot,()=>{both(c=>c.translate(-99,235));// pivot=mid of rope tops
 L('M-119 -235L8 52',7);L('M317 -235L436 22',7);pic('girl',0,0,690)})}
// ---------- scenes (art lives in y 700..1480)
const A=[
t=>{ // celebración
 let g='M60 760Q300 880 540 790T1020 760';L(g,7);
 const cs=[CO,CY,YE,TE,CO,CY,YE,CY];for(let i=0;i<8;i++){const u=(i+.6)/8.2,x=60+960*u,y=u<.5?760+Math.sin(u*2*Math.PI)*62+u*60:790-Math.sin((u-.5)*2*Math.PI)*32-(u-.5)*60;
  at(x,y+8,1,.12*Math.sin(t*5+i),()=>S('M-9 0L9 0Q30 34 0 56Q-30 34-9 0Z',(Math.floor(t*4)+i)%4?cs[i]:'#fff',8))}
 const b=Math.abs(Math.sin(t*4.2));shadow(560,1462,190+30*b);
 at(560,1455-46*b,1,.07*Math.sin(t*4.2),()=>pic('man',-300,-507,540));
 at(210,1455,1,0,()=>{S('M-95-120L95-124L90 0L-90 0Z',CY);S('M-108-160L108-164L106-118L-106-114Z',CO);L('M0-160L0 0',20,YE,C);L('M-11-160L-11-2M11-160L11-2',7);S('M0-162C-60-250-105-180 0-162C60-250 105-180 0-162Z',YE,10)});
 at(900,1120+10*Math.sin(t*3),1,.06*Math.sin(t*3),()=>{L('M0 70Q30 160-8 240T10 345',6);S(E(0,-15,72,86),CO);S('M-12 70L12 70L0 54Z',CO,8);L('M-38-38Q-30-66-8-70',7,'#fff',C)});
 for(let i=0;i<16;i++){const x=120+rnd(i+1)*840,y=890+((rnd(i+30)*520+t*110)%520);if(x>330&&x<820&&y>930)continue;at(x,y,1,i+t*2,()=>L('M-10 0L10 0',10,cs[i%8],C))}
},
t=>{ // columpio bajo la lluvia
 rain(200,900,680,470,t,13);
 girl(535,795,.75,.31+.035*Math.sin(t*2.2));cloud(540,775,1.55,true)
},
t=>{ // silla vacía
 shadow(700,1462,210);shadow(300,1462,160);
 // silla
 S('M735 960Q730 930 765 930L905 925Q935 925 932 955L922 1220L742 1224Z',CY);L('M785 965L790 1185M835 962L836 1185M886 962L882 1185',11);
 S('M690 1215L945 1208L965 1262L672 1268Z',CY);L('M700 1268L690 1460M940 1262L952 1458M745 1268L748 1410M895 1264L900 1405',14);
 // bufanda
 S('M722 925Q830 890 945 922Q955 965 940 975Q830 945 728 978Z',CO,11);S('M860 955L915 952L925 1130L868 1134Z',CO,11);L('M862 1000L918 998M864 1045L920 1042M867 1090L922 1087',9,'#fff',C);L('M876 1136L874 1158M896 1134L896 1158M916 1132L918 1154',7);
 // mesa
 L('M190 1190L170 1460M560 1190L580 1460',16);S('M95 1150L645 1142L655 1195L90 1200Z','#fff');for(let i=0;i<9;i++)L(`M${120+i*58} 1190l34-36`,7,CY,C);
 // foto + vela + taza
 S('M165 965L325 958L332 1146L168 1150Z','#fff');S('M188 988L304 983L309 1122L190 1126Z',CY,8);at(248,1056,1,0,()=>S(heart(34),CO,8));
 S('M392 1040L448 1038L450 1146L392 1148Z',YE,11);L('M420 1038L421 1015',7);const f=1+.09*Math.sin(t*13);at(421,1015,1,.08*Math.sin(t*7),()=>{S(`M0 0C-34-26-12-56 0 ${-86*f}C12-56 34-26 0 0Z`,CO,9)});
 for(let i=0;i<6;i++){const a=-T/4+(i-2.5)*.5;L(`M${421+Math.cos(a)*105} ${965+Math.sin(a)*105}L${421+Math.cos(a)*(130+8*Math.sin(t*9))} ${965+Math.sin(a)*(130+8*Math.sin(t*9))}`,8,YE,C)}
 S('M510 1080L590 1077L582 1144L518 1146Z',CY,11);L('M590 1092Q622 1096 612 1116Q604 1132 586 1128',9);for(let i=0;i<2;i++){const w=8*Math.sin(t*4+i);L(`M${535+i*28} 1062q${-12+w}-18 0-32t0-30`,6)}
},
t=>{ // corazón partido + osito
 L('M90 770Q540 860 990 765',7);const sw=.05*Math.sin(t*3),gap=20+45*ez((t-.5)/.6);
 at(480-gap,815,.86,sw+.05,()=>{S('M0 380C-260 210-290-10-130-10C-60-10-20 30 0 70L-34 130L20 190L-26 250L10 310Z',CO);S('M-120-45L-96-46L-94 14L-118 15Z',YE,8)});
 at(500+gap,815,.86,-sw-.05,()=>{S('M0 380C260 210 290-10 130-10C60-10 20 30 0 70L-34 130L20 190L-26 250L10 310Z',CY);S('M100-45L124-46L126 14L102 15Z',YE,8)});
 shadow(815,1462,150);
 at(815,1290,1,.025*Math.sin(t*2.4),()=>{S(E(-62,-172,34),CY);S(E(62,-172,34),CY);S(E(0,62,100,104),CY);S(E(0,70,56,62),'#fff',8);S(E(-98,20,30,62,.5),CY);S(E(98,20,30,62,-.5),CY);S(E(-72,142,50,36,-.2),CY);S(E(72,142,50,36,.2),CY);
  S(E(0,-96,104,92),CY);S(E(0,-68,42,32),'#fff',8);Kf(E(-38,-108,8,10));Kf(E(38,-108,8,10));Kf(E(0,-80,13,9));L('M-16-52Q0-64 16-52',7);S('M0 0L-46-20L-46 24ZM0 0L46-20L46 24Z',CO,9)});
 at(240,1330,1,0,()=>{ // botitas de niño
  shadow(20,132,120);for(const x of[-70,60])at(x,0,1,0,()=>{S('M-48-90L38-94L40 30Q104 40 100 118L-50 120Z',YE);S('M-58-128L48-132L48-88L-58-84Z','#fff',11);L('M-44 92L92 90',7)})});
},
t=>{ // maleta + plato y correa
 shadow(330,1462,220);
 at(330,1455,1,.02*Math.sin(t*3),()=>{L('M-70-440L-70-560Q-70-590-40-590L40-592Q70-592 70-560L70-440',16);S('M-190-420Q-190-450-160-450L160-454Q190-454 190-420L186-50Q186-22 156-22L-156-20Q-186-20-186-50Z',CY,15);L('M-110-448L-108-24M110-450L108-24',10);Kf(E(-120,-8,24,20));Kf(E(120,-8,24,20));
  at(0,-320,1,-.1,()=>S('M-62-42L62-42L62 42L-62 42Z','#fff',9));L('M-40-314L0-346L42-322M-24-318L-22-292L28-298L26-330',8);at(8,-150,1,.2,()=>S(star(52),YE,9));at(-150,-240,.6,0,()=>S(heart(40),CO,12))});
 shadow(780,1462,190);
 at(780,1400,1,0,()=>{S('M-150-70L150-74L190 52L-190 56Z',CO,15);S(E(0,-72,150,32),'#fff',12);at(0,0,1,0,()=>{const w='#fff';for(const[x,y,r]of[[0,18,22],[-30,-10,10],[-11,-22,11],[12,-22,11],[31,-10,10]]){C.fillStyle=w;S(E(x,y,r,r*.86),w,7)}})});
 // correa colgada
 const s=.05*Math.sin(t*2.6);L('M640 842L930 838',16);L('M780 840L780 868Q800 890 780 900',9);
 at(780,890,1,s,()=>{L('M0 0C-110 120-90 290 0 300C90 290 90 120 0 0',18,TE,C);L('M-9 0C-122 120-100 300 0 310C100 300 102 120 9 0',6);L('M0 24C-90 130-74 276 0 286C74 276 74 130 0 24',6);S(E(0,318,26,28),YE,9);at(0,318,.35,0,()=>Kf(heart(36)))});
},
t=>{ // planes y globo desinflado
 shadow(390,1462,230);
 at(390,1130,1,-.04+.01*Math.sin(t*2),()=>{S('M-230-310L230-316L236 312L120 318L-226 316Z','#fff',14);S('M-60-345L60-347L66-290L-66-288Z',CY2,11);
  I.fillStyle=K;I.font='italic 500 58px Lora';I.textAlign='center';I.fillText('Mis planes',0,-212);L('M-130-190Q-60-176 0-190T130-192',8,CY2,C);
  for(let i=0;i<4;i++){const y=-120+i*104;S(`M-180 ${y}l52-2l2 52l-52 2Z`,'#fff',10);L(`M-92 ${y+28}q40-14 80 0t80 0t${i%2?50:90}-4`,8);}
  const u=cl((t-.6)/.5);both(c=>0);if(u>0)for(let i=1;i<4;i++){const v=cl(u*3-i+1);if(v>0)L(`M-104 ${12+i*104-104}L${-104+290*v} ${8+i*104-104-8*v}`,13,CO,C)}});
 const d=ez(t/1.4);shadow(830,1462,120);
 L(`M800 ${1240+100*d}Q770 1400 850 1420T900 1452`,6);
 at(830,1130+180*d,1,.25*d+.03*Math.sin(t*3),()=>{at(0,0,1,0,()=>{both(c=>c.scale(1+.12*d,1-.24*d));S('M0 118C-120 60-130-125 0-128C130-125 120 60 0 118Z',CY)});L('M-46-52Q-34-84-6-88',8,'#fff',C);S('M-16 112L16 112L0 88Z',CY,9);if(d>.6)L('M-20 74L-8 40M14 78L18 44',7)});
},
t=>{ // corazón
 const b=1+.018*Math.sin(t*4.4);at(540,1130,b,0,()=>pic('heart',-440,-300,880));
 for(let i=0;i<7;i++){const u=(t*.42+i/7)%1,x=510+(i%2?1:-1)*(60+rnd(i)*330)*u+20*Math.sin(t*3+i),y=900-u*170+rnd(i+9)*60;if(Math.abs(x-540)<120)continue;at(x,y,Math.sin(u*Math.PI),.3*Math.sin(t*2+i),()=>S(heart(30),[CO,CY,YE][i%3],8))}
 shadow(540,1440,230);
},
t=>{ // coexistir
 rain(110,920,250,480,t,6);
 const r=t*.25;at(815,800,1,0,()=>{for(let i=0;i<12;i++)at(0,0,1,r+i*T/12,()=>L(`M0-128L0 ${-160-(i%2)*18}`,13,i%2?CO:YE,C))});
 girl(560,795,.75,.31+.2*Math.sin(t*2.6));
 cloud(330,790,1.15,true);S(E(815,800,104),YE);L('M775 790Q785 778 796 790M834 790Q845 778 856 790M778 824Q815 862 852 824',8);
 at(930,1050,1,0,()=>S(heart(26),CO,8));sp(905,1210,34,YE,t,1);sp(985,1300,24,CY,t,2);sp(870,1370,22,CO,t,3);
}];
const SC=[ // start, lines, highlighted word, kind
[0,['Mientras algunas','personas viven estas','fechas con *ilusión*…'],'c'],
[2.7,['otras atraviesan','un momento *difícil*.'],'w'],
[4.7,['Quizá extrañas','a alguien que','*ya no está*,'],'w'],
[6.8,['terminó una relación','o pasas estas fechas','*sin tus hijos*,'],'w'],
[9.1,['perdiste a tu mascota,','estás *lejos de casa*'],'w'],
[11.1,['o este año no salió','como *esperabas*.'],'w'],
[13.0,['No tienes que fingir','estar bien.','Date permiso de *sentir*.'],'c'],
[15.3,['La alegría y la tristeza','pueden *coexistir*.'],'c'],
[17.5]];
const DUR=20;
function scribble(ctx,u,x0,y0,x1,y1){ctx.beginPath();const n=9,tot=u*n;ctx.moveTo(x0,y0);
 for(let i=0;i<Math.ceil(tot);i++){const f=Math.min(1,tot-i),a=i%2,b=1-a;const X=k=>k?x1:x0,yy=y0+(y1-y0)*i/n,ye=y0+(y1-y0)*(i+1)/n+(a?40:-40);ctx.lineTo(X(a)+(X(b)-X(a))*f,yy+(ye-yy)*f)}
 ctx.lineWidth=170;ctx.lineCap=ctx.lineJoin='round';ctx.stroke()}
function grain(c,g,k){c.save();c.setTransform(1,0,0,1,0,0);c.globalCompositeOperation='destination-out';const p=c.createPattern(img[g],'repeat');p.setTransform(new DOMMatrix().translate(k*317,k*191));c.fillStyle=p;c.fillRect(0,0,W,H);c.restore()}
function mark(x,y,w,kind,u,ctx){if(u<=0)return;ctx.strokeStyle=CY2;ctx.lineCap=ctx.lineJoin='round';ctx.beginPath();
 if(kind=='c'){ctx.lineWidth=11;const cx=x+w/2,cy=y-20,N=70;for(let i=0;i<=N*u;i++){const a=-2.4+i/N*T*1.12,k=1+.05*i/N;ctx.lineTo(cx+Math.cos(a)*(w/2+30)*k,cy+Math.sin(a)*(50)*k)}}
 else{ctx.lineWidth=12;for(let i=0;i<=60*u;i++)ctx.lineTo(x-4+(w+8)*i/60,y+25+6*Math.sin(i/60*w/13))}ctx.stroke()}
function text(s,t){const fs=74,lh=100,ls=s[1];const y0=470-(ls.length-1)*lh/2+20;let wi=0;
 TX.font=`500 ${fs}px Lora`;TX.textAlign='left';TX.fillStyle=K;
 ls.forEach((l,li)=>{const plain=l.replace(/\*/g,''),tw=TX.measureText(plain).width;let x=(W-tw)/2,y=y0+li*lh;
  const m=l.match(/^(.*)\*(.*)\*/);if(m){const a=TX.measureText(m[1]).width;mark(x+a,y,TX.measureText(m[2]).width,s[2],io((t-.55)/.45),C)}
  for(const w of plain.split(/(?<= )/)){const u=ez((t-.05-wi*.045)/.25);TX.globalAlpha=u;TX.fillText(w,x,y+18*(1-u));x+=TX.measureText(w).width;wi++}});TX.globalAlpha=1}
window.draw=(fr)=>{ // fr at 12 fps
 const t=fr/12,k=fr%3;let i=SC.length-1;while(SC[i][0]>t+1e-6)i--;const wipe=i==8&&t-SC[8][0]<.45,wt=t-SC[8][0];if(wipe)i=7;const lt=t-SC[i][0],len=(i+1<SC.length?SC[i+1][0]:DUR)-SC[i][0];
 for(const c of[I,C,M,TX]){c.setTransform(1,0,0,1,0,0);c.clearRect(0,0,W,H)}
 out.globalAlpha=1;out.filter='none';out.fillStyle='#fff';out.fillRect(0,0,W,H);
 const F=`url(#b${k})`;
 if(i<8){
  A[i](lt);const rv=i==0?cl(.35+lt/.5):cl(lt/.42),ex=i==7?0:cl((lt-(len-.17))/.17);
  if(rv<1){M.strokeStyle='#000';scribble(M,rv,-40,690,1120,1520);both(c=>{c.save();c.globalCompositeOperation='destination-in';c.drawImage(M.canvas,0,0);c.restore()})}
  text(SC[i],i==0?lt+.3:lt);
  grain(C,'gcol',k);grain(I,'gink',k);
  out.globalAlpha=1-ex;out.filter=F;out.drawImage(C.canvas,0,0);out.drawImage(I.canvas,0,0);out.filter='none';out.drawImage(TX.canvas,0,0);
  out.globalAlpha=1;out.drawImage(img.logo,W-140-215,1550,215,215*img.logo.height/img.logo.width);
 }
 if(i==8||wipe){const lt=wipe?wt:t-SC[8][0];for(const c of[I,C,M])c.clearRect(0,0,W,H);
  const u=io((lt+.04)/.45);M.strokeStyle='#C2F1F2';if(u<1){scribble(M,u,-60,40,1140,1880);M.lineWidth=330;M.stroke();out.filter=F;out.drawImage(M.canvas,0,0);out.filter='none'}else{out.fillStyle='#C2F1F2';out.fillRect(0,0,W,H)}
  const a=ez((lt-.3)/.4);out.globalAlpha=a;const w=760,h=w*img.logo.height/img.logo.width;out.drawImage(img.logo,(W-w)/2,810+20*(1-a),w,h);
  out.fillStyle='#000';out.textAlign='center';out.globalAlpha=ez((lt-.5)/.4);out.font='500 45px Lora';out.fillText('Tanatología y Arte como terapia',W/2,1052);
  out.globalAlpha=ez((lt-.7)/.4);out.font='600 42px Lora';out.fillText('www.colorme.mx',W/2,1140);out.globalAlpha=1;
  const q=[[180,640,46,'#fff'],[270,560,24,K],[880,1300,52,'#fff'],[800,1395,24,K],[905,610,26,K],[200,1310,28,K]];
  q.forEach((v,j)=>{const s=ez((lt-.45-j*.07)/.3);if(s>0)at(v[0],v[1],s*(.88+.12*Math.sin(t*4+j)),0,()=>S(spark(v[2]),v[3],7))});
  grain(C,'gcol',k);grain(I,'gink',k);out.filter=F;out.drawImage(C.canvas,0,0);out.drawImage(I.canvas,0,0);out.filter='none';
 }
 return true};
