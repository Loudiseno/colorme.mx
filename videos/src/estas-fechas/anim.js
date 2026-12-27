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
  shadow(20,132,120);for(const x of[-70,60])at(x,0,1,0,()=>{S('M-48-90L38-94L40 30Q104 40 100 118L-50 120Z',YE);S('M-58-128L48-132L48-88L-58-84Z','#fff',11);L('M-44 92L92 90',7)})});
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
// Personajes originales
function tube(d,w,col,o=11){const p=P(d);both(c=>{c.save();c.globalCompositeOperation='destination-out';c.strokeStyle='#000';c.lineCap=c.lineJoin='round';c.lineWidth=w+(col==K?16:2*o);c.stroke(p);c.restore()});
 if(col==K)return L(p,w);L(p,w+2*o);I.save();I.globalCompositeOperation='destination-out';I.strokeStyle='#000';I.lineCap=I.lineJoin='round';I.lineWidth=w;I.stroke(p);I.restore();if(col!='#fff')L(p,w+5,col,C)}
function W_(d,w=6){I.save();I.globalCompositeOperation='destination-out';L(d,w);I.restore()}
// mano: palma en 0,0 con dedos hacia +x
function hand(x,y,r,s=1,open=0){at(x,y,s,r,()=>{const f=[-.5,-.17,.17,.5];tube(`M-2-10Q10-34 ${26+open*4} ${-36-open*8}`,13,'#fff',8);
 f.forEach((a,i)=>{const l=[50,58,56,44][i],b=a*(.35+open*.9);tube(`M14 ${-15+i*11}L${14+Math.cos(b)*l} ${-15+i*11+Math.sin(b)*l}`,11,'#fff',7)});
 S('M-26-19Q8-32 26-20Q34 4 24 24Q0 32-26 18Z','#fff',8);I.save();I.globalCompositeOperation='destination-out';I.fill(P('M-34-14L22-15L26 18L-34 13Z'));I.restore()})}
function shoe(x,y,r,m=1,col=CO){at(x,y,1,r,()=>{both(c=>c.scale(m,1));S('M-32-42L26-44C30-16 60-22 88-4Q100 6 98 22L-34 24Z',col,11);L('M-34 12L96 10',8);L('M30-26L44-14M46-26L58-14',6)})}
// protagonista
function head(x,y,s,r,o={}){at(x,y,s,r,()=>{const h=o.sway||0;
 Kf(`M-10-122C-60-136-132-96-126-18C-124 24-150 40-134 78C-124 104-84 112-58 92L62 90C92 116 132 100 ${134+h} 66C${146+h} 30 122 20 126-20C130-100 64-134-10-122Z`);
 if(o.neck!==0)tube('M2 78L2 128',44,'#fff',10);
 S('M-66-46C-76 26-46 90 2 94C48 90 78 26 68-46C40-76-40-76-66-46Z','#fff',11);
 Kf('M-78 34C-96-60-54-108 6-108C66-108 98-60 82 34C74-4 62-32 34-52C14-18-46-22-62-8C-70 4-74 16-78 34Z');
 Kf(E(30,-146,50,42,.2));S('M-2-120Q24-104 58-112L62-128Q30-116 2-134Z',CO,7);
 W_('M4-164Q30-178 58-156M-2-146Q30-160 66-138');W_('M-96-40Q-88-80-52-98M-112 6Q-110-20-104-34M-118 62Q-112 44-108 30M98-44Q96-72 72-92M112 10Q114-12 108-30M116 62Q120 44 112 28');W_('M22-66Q38-88 26-100M-22-34Q-4-70 6-96M54-42Q62-70 48-88');
 S(E(-86,58,11,13),YE,7);S(E(90,56,11,13),YE,7);
 if(o.eyes=='open'){Kf(E(-28,14,7,9));Kf(E(30,14,7,9))}else{L('M-42 14Q-28 28-14 15M18 15Q32 28 46 14',7);L('M-43 15l-7 5M47 15l7 5',5)}
 L(o.eyes=='sad'?'M-44-8Q-30-18-16-18M20-18Q34-18 48-8':'M-44-12Q-30-22-16-14M20-14Q34-22 48-12',6);
 L('M4 18Q14 38 10 42Q4 48-6 44',7);
 L({smile:'M-18 60Q2 78 24 58',sad:'M-14 68Q2 56 18 67',calm:'M-13 64Q2 70 18 62'}[o.mouth||'calm'],7);
 for(const q of[-1,1])for(let i=0;i<3;i++)L(`M${q*46-8+i*9} 48l-6 13`,6,CO,C);
 if(o.tear!=null)S(`M-30 ${32+o.tear*30}q-13 20 0 24q13-4 0-24Z`,CY2,5)})}
const cuff=(x,y,r,w,c=CY)=>at(x,y,1,r,()=>S(`M-13 ${-w/2-5}L13 ${-w/2-3}L13 ${w/2+4}L-13 ${w/2+5}Z`,c,9));
function chair(x,m,col){at(x,0,1,0,()=>{both(c=>c.scale(m,1));L('M70 1290L62 1455M-68 1290L-76 1455M42 1290L38 1420M-40 1290L-44 1420',13);S('M58 960Q60 936 78 938Q98 940 96 964L88 1285L50 1285Z',col,12);S('M-88 1262L94 1258L98 1296L-92 1300Z',col,12)})}
function party(x,y,t,q,o){ // invitado bailando; q=lado (1 mira a la derecha)
 at(x,y,1,.05*Math.sin(t*4+q),()=>{both(c=>c.scale(q,1));const k=14*Math.sin(t*8);
  tube(`M-30-250Q-70-150-52-24`,56,o.leg,10);shoe(-52,-20,0,1,o.shoe);tube(`M34-250Q${104+k}-190 ${64+k}-110`,56,o.leg,10);shoe(58+k,-92,.75,1,o.shoe);
  tube(`M-66-470Q-190-460-200-${590+k}`,46,o.top,10);hand(-201,-640-k,-1.65,1,1);
  S(o.body,o.top,12);if(o.stripe)for(let i=0;i<4;i++)L(`M-66 ${-440+i*50}Q0 ${-424+i*50} 72 ${-442+i*50}`,13,o.stripe,C);
  o.head(k);
  tube(`M62-470Q130-440 166-540`,46,o.top,10);hand(172,-588,-1.45,1)})}
function glass(x,y,r,c){at(x,y,1,r,()=>{S('M-22-70L22-70L14 6L-14 6Z','#fff',8);S('M-18-42L18-42L13 2L-13 2Z',c,4);L('M0 6L0 46M-18 48L18 48',8)})}
const guestA=k=>{Kf(`M-6-694C-90-700-110-620-92-540C-84-470-${120+k}-440-${128+k}-400C-70-396-40-430-34-480L60-520C100-560 96-690-6-694Z`);tube('M4-530L4-490',36,'#fff',9);
 S('M-52-640C-60-570-30-520 10-520C54-522 74-570 66-640Z','#fff',10);Kf('M-64-590C-70-680-20-700 14-694C70-690 84-640 72-600C60-640 30-650 10-656C-10-630-50-630-64-590Z');
 L('M-22-592Q-10-608 2-594M28-594Q40-608 52-592',7);L('M14-588Q26-570 14-566',6);S('M-12-552Q12-548 38-554Q30-524 12-526Q-6-528-12-552Z',CO,7);for(const x of[-34,54])for(let i=0;i<3;i++)L(`M${x-6+i*7}-572l-5 11`,5,CO,C);S('M-30-686L26-790L58-682Q14-664-30-686Z',CY,10);L('M-6-716L46-720M10-750L36-752',7,CO,C);S(E(26,-796,14),YE,8)};
const guestB=k=>{tube('M4-530L4-490',40,'#fff',9);S(E(-58,-592,16,20),'#fff',9);S('M-52-660C-62-570-34-514 10-514C56-516 76-570 66-660Z','#fff',10);
 Kf('M-56-600C-58-520-24-494 12-494C54-496 74-530 70-600C60-566 44-566 12-566C-20-566-44-566-56-600Z');W_('M-34-540l8 22M-12-532l5 24M14-530l0 24M36-534l-4 22M56-546l-8 20',5);
 for(const[a,b,c]of[[-46,-668,30],[-10,-692,34],[34,-690,34],[62,-660,26],[-58,-636,20]])Kf(E(a,b,c));W_('M-52-676q12-14 24 0M-10-700q14-12 26 4M34-696q14-10 26 6',5);
 L('M-24-612Q-12-628 0-614M28-614Q40-628 52-612',7);L('M14-610Q28-590 14-584',7);S('M-10-552Q14-546 38-554Q30-530 12-530Q-4-532-10-552Z','#fff',6);for(const x of[-36,54])for(let i=0;i<3;i++)L(`M${x-6+i*7}-590l-5 11`,5,CO,C)};
A[0]=t=>{
 both(c=>c.translate(0,-22));L('M40 700Q280 800 540 735T1040 700',7);const cs=[CO,CY,YE,TE];for(let i=0;i<9;i++){const x=90+i*112,u=(x-40)/500,y=x<540?700*(1-u)**2+2*(1-u)*u*800+u*u*735:735*(2-u)**2+2*(2-u)*(u-1)*670+(u-1)**2*700;at(x,y+4,1,.12*Math.sin(t*5+i),()=>S('M-8 0L8 0Q26 28 0 48Q-26 28-8 0Z',(Math.floor(t*4)+i)%4?cs[i%4]:'#fff',8))}
 both(c=>c.translate(0,22));const b=Math.abs(Math.sin(t*4)),b2=Math.abs(Math.sin(t*4+.9));shadow(300,1470,130);shadow(790,1470,130);
 at(548,1462,.88,0,()=>{both(c=>c.translate(-548,-1462));
 party(320,1462-30*b,t,1,{leg:'#fff',shoe:CO,top:YE,stripe:CO,body:'M-72-490Q0-510 78-490L70-300L112-190Q0-168-112-190L-66-300Z',head:guestA});
 glass(505,870-30*b,.18,CO);
 party(775,1462-30*b2,t+1,-1,{leg:K,shoe:YE,top:CY,body:'M-78-488Q0-508 84-488L76-222Q0-206-74-222Z',head:guestB});
 glass(590,870-30*b2,-.18,YE);
 for(let i=0;i<4;i++){const a=-T/4+(i-1.5)*.4;L(`M${548+Math.cos(a)*50} ${790+Math.sin(a)*24}l${Math.cos(a)*24} ${Math.sin(a)*24}`,7)}});
 for(let i=0;i<12;i++){const x=[60,110,540,600,480,980,1020,545][i%8]+rnd(i)*24,y=860+((rnd(i+30)*560+t*120)%560);at(x,y,1,i+t*2,()=>L('M-10 0L10 0',10,cs[i%4],C))}};
A[1]=t=>{const br=4*Math.sin(t*2.6);
 rain(280,890,500,520,t,10);shadow(540,1470,260);cloud(530,790,1.2,true);
 tube('M500 1400Q640 1330 735 1190Q770 1320 775 1425',78,K);shoe(778,1440,0,1);
 S(`M372 1452C318 1300 350 1130 ${470+br} 1092C570 1070 640 1130 628 1230L600 1456Q480 1470 372 1452Z`,CY,13);L('M400 1330Q390 1240 430 1180M430 1410Q440 1390 470 1384',7);
 tube('M455 1405Q590 1340 680 1200Q712 1320 715 1430',82,K);W_('M520 1390Q610 1330 660 1254M700 1300Q708 1350 708 1390',5);shoe(716,1440,0,1);
 head(615,1075+br,1.12,.34,{eyes:'sad',mouth:'sad',neck:0,tear:(t*.7)%1});
 tube(`M470 ${1195+br}Q490 1330 600 1330T738 1316`,62,CY);cuff(738,1316,-.1,62);hand(776,1312,.05,1.1)};
A[2]=t=>{const f=1+.09*Math.sin(t*13);shadow(230,1470,150);shadow(560,1470,130);shadow(880,1470,120);
 chair(170,-1,YE);chair(890,1,CY);
 S('M945 930Q972 910 1000 932L992 1100L960 1102Z',CO,10);L('M958 980L994 978M960 1030L992 1028M962 1072L992 1070',8,'#fff',C);L('M964 1104l-2 24M978 1104l0 24M990 1102l2 24',6);
 tube('M190 1262Q300 1240 400 1262L405 1415',74,K);shoe(404,1438,0,1);
 S('M118 1276C96 1180 120 1080 190 1062C262 1050 300 1100 290 1180L280 1282Q190 1296 118 1276Z',CY,13);
 tube('M165 1270Q280 1262 350 1276L352 1415',76,K);shoe(352,1438,0,1);
 L('M440 1200L430 1455M740 1200L752 1455',15);S('M360 1168L800 1162L806 1204L358 1210Z','#fff',12);for(let i=0;i<8;i++)L(`M${385+i*52} 1202l30-30`,7,CY,C);
 S('M610 1010L752 1006L756 1160L612 1162Z','#fff',11);S('M630 1030L734 1027L737 1140L632 1142Z',CY,7);at(684,1085,1,.0,()=>S(heart(30),CO,8));
 S('M508 1070L556 1069L558 1162L508 1163Z',YE,10);L('M532 1068L533 1048',7);at(533,1050,.9,.08*Math.sin(t*7),()=>S(`M0 0C-34-26-12-56 0 ${-86*f}C12-56 34-26 0 0Z`,CO,9));
 for(let i=0;i<6;i++){const a=-T/4+(i-2.5)*.5,q=122+8*Math.sin(t*9);L(`M${533+Math.cos(a)*100} ${1005+Math.sin(a)*100}L${533+Math.cos(a)*q} ${1005+Math.sin(a)*q}`,8,YE,C)}
 head(262,965+3*Math.sin(t*2.4),.98,.2,{eyes:'sad',mouth:'sad'});
 tube('M200 1130Q280 1200 418 1150Q420 1090 372 1052',56,CY);cuff(376,1056,.7,56);hand(352,1022,-2.1,.95)};
const dog='M690 1455L700 1360C690 1330 694 1300 716 1290C770 1276 810 1290 850 1276C862 1240 856 1200 884 1186C912 1174 936 1184 946 1204L986 1218Q992 1240 966 1248L934 1254C930 1300 926 1330 914 1356L916 1455M886 1455L880 1376C840 1386 790 1384 744 1376L728 1455M700 1300C660 1290 650 1250 664 1222M884 1190C860 1200 858 1240 872 1258';
A[4]=t=>{const s=Math.sin(t*5),b=5*Math.abs(Math.cos(t*5));shadow(420,1472,190);
 L(dog,11,CY2,C);L('M906 1212l2 2',11,CY2,C);
 S('M852 1268Q890 1290 932 1270L930 1290Q890 1312 850 1290Z',CO,9);at(890,1318,1,.1*s,()=>{S(E(0,0,17),YE,8);at(0,0,.25,0,()=>Kf(heart(34)))});
 at(0,-b,1,0,()=>{
 tube(`M470 1190Q${450-30*s} 1300 ${400-50*s} 1420`,76,K);shoe(398-50*s,1440+b,.18-.12*s,1);
 at(170,1455+b,1,.12,()=>{L('M-40-270L-40-400L46-400L46-270',14);S('M-105-250Q-105-275-80-275L84-277Q108-277 108-252L104-30Q104-10 84-10L-80-8Q-102-8-102-30Z',CY,13);L('M-62-272L-60-12M66-272L66-12',8);at(2,-150,.8,-.1,()=>{S('M-50-36L50-36L50 36L-50 36Z','#fff',10);L('M-32 4L0-22L34 4M-22 0L-20 24L22 22L24 0',8)});at(4,-60,1,.2,()=>S(star(30),YE,8));Kf(E(-70,2,17));Kf(E(72,0,17))});
 tube('M400 1000Q300 1050 272 1086',54,CY);hand(250,1082,2.95,.95);
 S('M385 985Q470 950 560 985Q588 1080 572 1210Q470 1232 384 1210Q366 1090 385 985Z',CY,13);
 tube(`M495 1190Q${560+20*s} 1290 ${560+50*s} 1420`,78,K);W_(`M520 1230Q${565+20*s} 1300 ${562+46*s} 1390`,5);shoe(564+50*s,1440+b,-.1*s,1);
 L('M420 1200Q418 1150 408 1120M540 1202Q552 1170 550 1140',7);
 // bufanda
 head(480,865,1.1,.07+.02*s,{eyes:'sad',mouth:'calm',sway:-6*s});
 S('M400 962Q480 1004 562 958Q580 990 566 1010Q480 1048 398 1008Q386 984 400 962Z',CO,11);S(`M410 1000L452 1014Q440 1070 ${400-14*s} 1112L${362-14*s} 1088Q400 1050 410 1000Z`,CO,11);
 L(`M690 1130Q760 ${1230+10*s} 860 1284`,8);tube('M540 1040Q600 1130 655 1132',56,CY);cuff(655,1132,0,56);hand(694,1130,.15,1)})};
A[6]=t=>{const b=1+.012*Math.sin(t*3);at(540,1480,b,0,()=>{both(c=>c.translate(-540,-1480));shadow(540,1476,330);
 S('M262 1474C236 1300 290 1196 430 1160L650 1160C790 1196 844 1300 818 1474Q540 1492 262 1474Z',CY,15);
 head(540,975,1.62,-.13+.03*Math.sin(t*1.5),{mouth:'smile',tear:(t*.55)%1});
 S('M424 1150Q540 1216 660 1148L672 1190Q540 1262 412 1192Z',CY2,12);
 tube('M752 1290C800 1440 690 1450 590 1400L420 1296',94,CY,13);cuff(420,1296,.55,94,CY2);hand(366,1262,3.68,1.55);
 tube('M328 1290C280 1440 390 1450 490 1400L660 1296',94,CY,13);cuff(660,1296,-.55,94,CY2);hand(714,1262,-.54,1.55);
 L('M330 1400Q318 1370 322 1340M752 1400Q762 1370 758 1340',8)});
 for(let i=0;i<8;i++){const u=(t*.38+i/8)%1,q=i%2?1:-1,x=540+q*(300+rnd(i)*110)+18*Math.sin(t*3+i),y=1180-u*430;at(x,y,1.15*Math.sin(u*Math.PI),.3*Math.sin(t*2+i),()=>S(heart(32),[CO,YE,CY][i%3],8))}};
A[7]=t=>{const s=Math.sin(t*3);shadow(530,1472,200);
 rain(70,880,330,560,t,9);cloud(215,790,.92,true);
 for(let i=0;i<12;i++)at(870,800,1,t*.3+i*T/12,()=>L(`M0-112L0 ${-142-(i%2)*16}`,13,i%2?CO:YE,C));S(E(870,800,90),YE);L('M836 792Q846 780 856 792M886 792Q896 780 906 792M836 822Q870 856 902 820',8);
 at(530,1455,1,.035*s,()=>{both(c=>c.translate(-530,-1455));
 at(456,770,1,-.03,()=>{S('M-250 190C-240 40-120-20 0-20C120-20 240 40 250 190Q208 150 166 190Q124 150 83 190Q42 150 0 190Q-42 150-83 190Q-124 150-166 190Q-208 150-250 190Z',CY,13);
  S('M0-20C120-20 240 40 250 190Q208 150 166 190Q124 150 83 190Q42 150 0 190Z',YE,13);L('M0-20C-60 30-84 100-83 188M0-20C-130 20-160 100-166 188M0-20C60 30 84 100 83 188M0-20C130 20 160 100 166 188M0-20L0-48',9)});
 both(c=>c.translate(48,0));tube('M560 1290Q590 1370 566 1425',66,K);shoe(566,1440,0,1);tube(`M500 1290Q470 1370 ${410-12*s} ${1396-10*s}`,66,K);shoe(398-12*s,1396-10*s,.75,-1);
 S('M468 1130Q540 1104 612 1130Q640 1220 622 1308Q540 1324 456 1308Q444 1220 468 1130Z',CY,13);
 head(546,1042,.86,.08+.03*s,{mouth:'smile',sway:5*s});
 tube(`M604 1160Q690 1200 ${755} ${1130-14*s}`,50,CY);cuff(755,1130-14*s,-.8,50);hand(780,1100-14*s,-.75,.95,1);
 L('M407 962L400 1300Q398 1330 374 1328',12);tube('M492 1160Q440 1250 420 1210',50,CY);cuff(418,1206,-1.9,50);at(405,1166,1,.04,()=>{S('M-32-26Q-34-38-20-38L22-36Q36-34 34-20L32 24Q28 38 12 38L-18 36Q-32 34-32 20Z','#fff',9);L('M-32-14L8-13M-32 4L10 5M-31 21L8 22',7)})});
 at(905,1010,1,.1*s,()=>S(heart(26),CO,8));sp(930,1180,32,YE,t,1);sp(985,1080,20,CO,t,2);sp(890,1330,24,CY,t,3)};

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
  out.fillStyle='#000';out.textAlign='center';out.globalAlpha=ez((lt-.5)/.4);out.font='500 45px Lora';out.fillText('Tanatología y Arte como terapia',W/2,1062);
  out.globalAlpha=ez((lt-.7)/.4);out.font='600 50px Lora';out.fillText('www.colorme.mx',W/2,1610);out.globalAlpha=1;
  const q=[[180,640,46,'#fff'],[270,560,24,K],[880,1290,52,'#fff'],[800,1385,24,K],[905,610,26,K],[200,1310,28,K]];
  q.forEach((v,j)=>{const s=ez((lt-.45-j*.07)/.3);if(s>0)at(v[0],v[1],s*(.88+.12*Math.sin(t*4+j)),0,()=>S(spark(v[2]),v[3],7))});
  grain(C,'gcol',k);grain(I,'gink',k);out.filter=F;out.drawImage(C.canvas,0,0);out.drawImage(I.canvas,0,0);out.filter='none';
 }
 return true};
