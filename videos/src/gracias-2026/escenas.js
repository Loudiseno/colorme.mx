// Origen local: base del cuello en (540,930). Cabeza hacia -y, torso hacia +y (la banda tapa desde YB)
const cuerpo=(f,pat,w=1,o={})=>{F(`M${-64*w}-24C${-150*w}-4 ${-218*w} 40 ${-236*w} 128L${-290*w} 400L${290*w} 400L${236*w} 128C${218*w} 40 ${150*w}-4 ${64*w}-24Z`,f,K,10,pat);if(!o.sin)mir(()=>L(`M${160*w} 168Q${150*w} 250 ${163*w} 400`,8,o.l||K))};
const tortuga=(c,w=66)=>{F(`M${-w}-58Q0-40 ${w}-58L${w+10} 16Q0 44 ${-w-10} 16Z`,c,K,9);for(let i=-2;i<3;i++)L(`M${i*24}-42L${i*26} 20`,5)};
const camisa=(c=WH)=>mir(()=>F('M0 26L-34-46L-84-30L-88 34L-46 62Z',c,K,8));
const corbata=(c,p)=>{F('M-22 24L22 24L14 58L-14 58Z',c,K,7);F('M-14 58L14 58L36 230L0 268L-36 230Z',c,K,8,p)};
const mono=(c,y=26)=>{mir(()=>F(`M0 ${y}L-74 ${y-36}L-80 ${y+36}Z`,c,K,8));F(E(0,y,17),c,K,7)};
const ojoM=(x,y,r,c=WH,px=0,lid=.45,lc=CY)=>{F(E(x,y,r),c,K,7);F(E(x+px,y+r*.12,r*.42),K,null);F(E(x+px-r*.13,y-r*.05,r*.13),WH,null);if(lid>0){A.save();A.clip(cut(E(x,y,r)));A.fillStyle=lc;A.fillRect(x-r-9,y-r-9,2*r+18,(2*r+6)*lid+9);A.restore();L(`M${x-r} ${y-r+2*r*lid}L${x+r} ${y-r+2*r*lid}`,7);L(E(x,y,r),7)}};
const parp=(t,s=0)=>{const u=(t*.42+s)%1;return u>.93?1:0};
const cerr=(x,y,w,c=K,k=1)=>L(`M${x-w} ${y}Q${x} ${y+w*.8*k} ${x+w} ${y}`,9,c);
const cachete=(x,y,r=24)=>F(E(x,y,r,r*.8),CO,null);
const HD={
cebra(t,c=K){const R=[K,CY2,CO,K][c];mir(m=>at(-104,-392,()=>{F('M-34 26C-74-40-64-120-24-150C24-110 38-40 30 22Z',WH,K,10);F('M-14 6C-34-40-30-88-18-108C6-80 14-34 12 4Z',R,null)},1,-.2+.05*Math.sin(t*4)));
 F('M0-432C84-432 142-376 138-296C134-220 108-160 92-100C74-34 30-18 0-18C-30-18-74-34-92-100C-108-160-134-220-138-296C-142-376-84-432 0-432Z',WH,K,10);
 mir(()=>{for(const d of['M-140-350L-70-336L-136-318Z','M-138-206L-84-214L-124-172Z','M-122-164L-74-178L-108-128Z'])F(d,R,null);L('M-44-430L-30-362',15,R);L('M-22-366L-14-300',12,R)});
 F('M-52-430C-44-500-20-512 0-540C20-512 44-500 52-430L22-392L0-340L-22-392Z',R,K,9);const p=parp(t,.2);[-1,1].forEach(m=>ojoM(m*78,-262,34,WH,7*Math.sin(t*2.2),p,WH));
 F('M0-168C52-168 86-134 84-92C74-40 34-20 0-20C-34-20-74-40-84-92C-86-134-52-168 0-168Z',K,null);mir(()=>F(E(-34,-118,9,13),WH,null));L('M-46-66Q0-34 46-66',8,WH);cachete(-104,-196,20);cachete(104,-196,20)},
perro(t){const b=Math.sin(t*9);mir(m=>at(-120,-372,()=>F('M6-22C-70-40-128 10-134 104C-138 182-120 232-84 236C-40 232-12 150 24 62Z',K,K,6),1,.12*b));
 F('M0-430C96-432 146-370 146-268C146-150 110-44 0-40C-110-44-146-150-146-268C-146-370-96-432 0-430Z',WH,K,10);F('M22-428C104-424 144-366 144-272C120-214 46-226 28-292C18-340 20-390 22-428Z',K,null);
 cerr(-62,-262,24,K,-1);cerr(74,-262,24,WH,-1);cachete(-96,-196);cachete(96,-196);
 F('M-74-118Q0-86 74-118Q70-10 0-6Q-70-10-74-118Z',K,K,6);F(`M-34-76Q0-92 34-76L30 ${2+8*b}Q0 ${34+10*b} -30 ${2+8*b}Z`,CO,K,6);L(`M0-74L0 ${-8+8*b}`,5);
 F('M-86-172C-60-206 60-206 86-172C92-112 34-96 0-124C-34-96-92-112-86-172Z',WH,K,8);F('M-40-208Q0-224 40-208Q36-164 0-158Q-36-164-40-208Z',K,null);L('M0-160L0-124',7);for(const[x,y]of[[-52,-146],[-38,-134],[52,-146],[38,-134]])F(E(x,y,4),K,null)},
gato(t,cap=1){if(cap){F('M0-486C130-480 206-380 204-230C202-90 150-8 0 10C-150-8-202-90-204-230C-206-380-130-480 0-486Z',WH,K,10);mir(()=>L('M-176-330L-150-318M-190-250L-158-248M-184-160L-154-166',7,CY2))}
 mir(()=>{F('M-146-258L-140-410L-52-346Z',K,cap?WH:K,cap?6:4);F('M-126-306L-122-368L-82-338Z',CO,null)});
 F('M0-358C100-358 156-300 154-206C150-100 90-46 0-44C-90-46-150-100-154-206C-156-300-100-358 0-358Z',K,cap?WH:K,cap?7:4);
 const p=parp(t);mir(m=>ojoM(-66,-216,40,YE,0,p,K));mir(()=>L('M-104-272L-40-284',8,WH));F('M-16-160L16-160L0-140Z',CO,null);L('M0-142L0-122M-34-100Q-16-126 0-122Q16-126 34-100',7,WH);mir(()=>L('M-60-136L-140-150M-58-122L-138-118',4.5,WH))},
conejo(t){const s=.07*Math.sin(t*3);at(-62,-372,()=>{F('M-44 20C-74-100-60-250-8-262C44-250 52-100 40 16Z',WH,K,10);F('M-20 0C-36-90-30-200-6-208C20-200 26-90 18-2Z',CO,null)},1,-.12+s);
 at(66,-372,()=>{F('M-40 18C-50-60-44-130-6-168L60-176C70-120 58-60 42 20Z',WH,K,10);at(36,-166,()=>{F('M-46-10C-10-46 60-30 88 30C104 86 92 128 66 134C36 120 8 80-42 34Z',WH,K,10);F('M10 6C40 14 66 60 66 100C48 86 24 56-4 30Z',CO,null)},1,.12*Math.sin(t*4))},1,.1-s);
 F('M0-420C96-420 140-350 142-252C144-120 96-34 0-32C-96-34-144-120-142-252C-140-350-96-420 0-420Z',WH,K,10);
 const p=parp(t,.3);[-1,1].forEach(m=>ojoM(m*66,-262,34,WH,9*Math.sin(t*3),p,WH));L('M-106-312L-46-336M106-312L46-336',9);cachete(-98,-186);cachete(98,-186);
 F('M-20-196L20-196L0-172Z',CO,K,6);L('M0-172L0-146M-44-132Q-20-154 0-146Q20-154 44-132',8);F('M-22-136L22-136L20-96L-20-96Z',WH,K,6);L('M0-136L0-96',5);mir(()=>L('M-66-160L-150-172M-66-146L-150-136',4))},
ciervo(t,ast=1){if(ast)mir(()=>L('M-52-380C-70-470-150-480-176-560M-96-452C-60-500-58-540-70-590M-160-500C-200-510-228-540-236-580',20));
 mir(()=>{F('M-98-330C-180-380-236-350-246-300C-200-262-140-262-100-284Z',K,K,6);F('M-124-318C-170-340-200-330-212-304C-180-290-150-290-126-296Z',CO,null)});
 F('M0-404C70-404 116-366 112-288C108-200 92-130 74-80C54-30 24-18 0-18C-24-18-54-30-74-80C-92-130-108-200-112-288C-116-366-70-404 0-404Z',CY2,K,10);
 F('M0-150C40-150 72-120 72-82C62-36 30-22 0-22C-30-22-62-36-72-82C-72-120-40-150 0-150Z',WH,null);for(const[x,y]of[[0,-364],[-20,-334],[20,-334],[0,-304]])F(E(x,y,8),WH,null);
 const p=parp(t,.5);[-1,1].forEach(m=>ojoM(m*68,-244,32,WH,0,p,CY2));F('M-34-128Q0-142 34-128Q28-94 0-90Q-28-94-34-128Z',K,null);L('M0-90L0-68M-32-52Q0-72 32-52',7)},
buho(t){mir(()=>F('M-150-330L-176-468L-60-404Z',K,K,6));F('M0-430C120-430 186-352 184-234C182-96 120-18 0-16C-120-18-182-96-184-234C-186-352-120-430 0-430Z',K,K,6);
 for(let y=0;y<3;y++)for(let x=-2-y%2*.5;x<3;x++)L(`M${x*34-10} ${-392+y*26}l10 12l10-12`,5,CY2);
 [-1,1].forEach(m=>at(m*82,-242,()=>{F(E(0,0,82),WH,K,6);for(let i=0;i<14;i++)at(0,0,()=>L('M0-54L0-74',5,CY2),1,i*T/14);F(E(0,0,48),CY2,K,7);let d='M0 0';for(let i=1;i<34;i++)d+=`L${(Math.cos(i*.5)*i*1.28).toFixed(1)} ${(Math.sin(i*.5)*i*1.28).toFixed(1)}`;at(0,0,()=>L(d,6.5),1,m*t*2.2);L(E(0,0,84),11,K);L(E(0,0,90),5,WH)}));L('M-8-250Q0-262 8-250',9,WH);
 F('M-28-186L28-186L0-122Z',YE,K,7)},
raton(t){const s=.05*Math.sin(t*4);mir(m=>at(-128,-330,()=>{F(E(-34,-34,104),K,K,6);F(E(-34,-34,70),CO,null)},1,s));
 F('M0-370C88-368 134-300 128-214C116-110 54-34 0-32C-54-34-116-110-128-214C-134-300-88-368 0-370Z',WH,K,10);const p=parp(t,.2);
 [-1,1].forEach(m=>{p?cerr(m*56,-226,18):(F(E(m*56,-228,21),K,null),F(E(m*56-6,-236,6),WH,null))});cachete(-86,-162,22);cachete(86,-162,22);F(E(0,-96,24,19),K,null);L('M-26-60Q0-44 26-60',7);mir(()=>L('M-40-104L-128-122M-40-92L-130-86',4))},
oso(t){mir(()=>{F(E(-122,-376,58),K,K,6);F(E(-122,-376,30),CY2,null)});F('M0-440C122-440 188-356 186-244C184-108 116-20 0-18C-116-20-184-108-186-244C-188-356-122-440 0-440Z',K,K,6);
 mir(()=>{cerr(-86,-262,28,WH);L('M-120-318L-62-332',7,WH);cachete(-120,-198,24)});F(E(0,-138,88,72),WH,null);F('M-36-184Q0-200 36-184Q34-146 0-138Q-34-146-36-184Z',K,null);L('M0-140L0-114M-38-116Q-18-90 0-112Q18-90 38-116',8);
 for(let i=0;i<5;i++)L(`M${-32+i*16}-414l4 26`,5,WH)},
leon(t){const n=17;for(let q=0;q<2;q++)for(let i=0;i<n;i++)at(0,-236,()=>F(`M-48-120L${-6+q*8} ${-262+q*48}L48-120Z`,q?CY2:K,K,6),1,(i+q*.5)*T/n+.025*Math.sin(t*3+i));
 mir(()=>{F(E(-108,-354,38),WH,K,8);F(E(-108,-354,17),CO,null)});F('M0-396C92-396 144-336 142-240C138-126 86-60 0-58C-86-60-138-126-142-240C-144-336-92-396 0-396Z',WH,K,9);
 const p=parp(t,.6);[-1,1].forEach(m=>ojoM(m*62,-262,30,WH,0,p,WH));F('M-38-220L38-220Q34-180 0-172Q-34-180-38-220Z',K,null);L('M-24-300L-22-226M24-300L22-226',6);L('M0-174L0-146M-52-138Q-26-114 0-146Q26-114 52-138',8);for(const x of[-78,-62,62,78])F(E(x,-166,4.5),K,null);F('M-26-112L26-112L0-62Z',K,null)},
zorro(t,l=0){mir(()=>{F('M-164-262L-178-452L-50-372Z',K,K,6);F('M-142-320L-150-400L-92-362Z',CO,null)});
 F('M0-392C74-392 134-362 162-268C176-196 100-90 0-14C-100-90-176-196-162-268C-134-362-74-392 0-392Z',CY2,K,10);mir(()=>F('M-164-240C-110-238-60-196-24-120L0-22C-90-86-170-180-164-240Z',WH,null));L('M0-14C-100-90-176-196-162-268M0-14C100-90 176-196 162-268',10);
 const p=parp(t,.1);[-1,1].forEach(m=>{F(`M${m*72-38}-258Q${m*72}-296 ${m*72+38}-258Q${m*72}-228 ${m*72-38}-258Z`,WH,K,7);if(p)L(`M${m*72-36}-258L${m*72+36}-258`,9);else F(E(m*72+l*17,-260,14),K,null)});F('M-26-58Q0-72 26-58Q22-26 0-18Q-22-26-26-58Z',K,null)},
polilla(t){mir(()=>{L('M-34-330C-60-420-110-440-150-436',9);for(let i=0;i<6;i++)L(`M${-52-i*17} ${-388-i*9}l-10-26M${-52-i*17} ${-388-i*9}l-20 16`,5)});
 F('M0-364C76-364 110-306 106-226C102-138 60-88 0-86C-60-88-102-138-106-226C-110-306-76-364 0-364Z',K,WH,8);const p=parp(t,.4);[-1,1].forEach(m=>p?cerr(m*50,-222,24,WH):(F(E(m*50,-226,36),WH,null),F(E(m*50,-222,20),K,null),F(E(m*50-7,-232,6),WH,null)));cachete(-70,-164,18);cachete(70,-164,18);L('M-20-138Q0-120 20-138',7,WH)}
};
const pers=(f,o={})=>at(o.x||540,(o.y||930),f,o.s||1);
const gorrito=(x,y,c,r=0,s=1)=>at(x,y,()=>{F('M-52 0Q0 18 52 0L4-140Z',c,K,8,()=>{for(let i=0;i<4;i++)L(`M-70 ${-16-i*36}L70 ${-44-i*36}`,11,WH)});F(star(24),YE,K,6)&0;at(4,-146,()=>F(star(26),YE,K,6))},s,r);
const pata=(x,y,r,f=K,g=WH,s=1)=>at(x,y,()=>{F('M-44-34C-10-50 44-44 50-4C52 36 6 48-40 36Z',f,g==K?K:WH,6);L('M20-22L42-14M24-2L46 2M20 18L40 20',5,g)},s,r);
const N={
cebra(t){pers(()=>{const i=Math.min(3,Math.floor(t/.78)),[c,q]=[[WH,pRay(K,60,22)],[CY2,pTri(WH)],[WH,pCua(CO,70,12)],[K,pPez(CY2)]][i];cuerpo(c,q,1,{l:i==3?WH:K});tortuga([CY2,WH,CY2,WH][i],78);HD.cebra(t,i)},{y:936})},
perro(t){halo(540,700,250,300,2,t);const b=Math.abs(Math.sin(t*4.5))*20;for(let i=0;i<8;i++){const u=(t*.5+i/8)%1,x=[150,900,240,820,110,950,200,880][i];at(x,1120-u*760,()=>F(i%2?heart(26):star(26),i%3?CO:YE,K,6),Math.min(1,6*u,6*(1-u)),.4*Math.sin(t*3+i))}pers(()=>{cuerpo(WH,pRay(CY2,58,28));F('M-98-40Q0 24 98-40L88 26L0 128L-88 26Z',CO,K,9);for(const[x,y]of[[-44,28],[0,44],[44,28],[0,88]])F(`M${x-9} ${y}L${x} ${y-11}L${x+9} ${y}L${x} ${y+11}Z`,WH,null);HD.perro(t);gorrito(-20,-424,CY2,-.12)},{y:930-b})},
gato(t){for(let i=0;i<46;i++){const x=20+rnd(i)*1040+((t*30)%30),y=((rnd(i+50)*1000+t*1000)%960)+300;L(`M${x.toFixed(0)} ${y.toFixed(0)}L${(x-12).toFixed(0)} ${(y+44).toFixed(0)}`,6+(i%3),i%4?WH:K)}
 at(540,330+6*Math.sin(t*2),()=>{F('M-210 60C-270 50-270-30-200-40C-190-110-90-130-50-80C0-140 120-130 130-50C210-70 250 40 180 60Z',K,K,6);for(let i=0;i<7;i++)L(`M${-150+i*48} ${-20+(i%2)*14}l-14 40`,6,WH)});pers(()=>{cuerpo(WH,null);L('M0 14L0 400',9);mir(()=>F('M54 190L142 184L146 212L56 218Z',CY,K,7));for(let i=0;i<3;i++)F(E(28,70+i*92,14),CO,K,7);HD.gato(t);},{y:948})},
conejo(t){halo(540,720,230,300,4,t,300);for(let i=0;i<7;i++){const u=(t*.33+i/7)%1,x=lp(-90,1170,u),y=[430,640,860,540,1040,740,960][i]+60*Math.sin(u*7+i);if(Math.abs(x-540)>300||i%2)at(x,y,()=>{F('M-58-64L58-64L58 64L-58 64Z',WH,K,8);F('M-58-64L58-64L58-32L-58-32Z',i%3?CY2:CO,K,7);i%2?L('M-26-8L26 44M26-8L-26 44',10,CO):(L('M-34-6L34-6M-34 16L34 16M-34 38L10 38',6))},1,.5*Math.sin(t*2.6+i*2))}
 pers(()=>{cuerpo(K,null,1,{l:WH});F('M-52-20L0 180L52-20Z',WH,null);mir(()=>{L('M-56-16L-4 190',7,WH);L('M-60 8L-108 70L-74 92',6,WH)});corbata(CO,()=>{for(let i=0;i<5;i++)L(`M-50 ${90+i*40}L50 ${60+i*40}`,9,WH)});camisa();HD.conejo(t)},{y:940})},
ciervo(t){halo(540,760,250,330,5,t);pers(()=>{cuerpo(WH,()=>{for(const y of[90,210,330]){L(`M-400 ${y-34}L400 ${y-30}`,8,CY2);L(`M-400 ${y+34}L400 ${y+36}`,8,CY2)}pZig(K,120,13)()});tortuga(CY2,72);HD.ciervo(t);
  const s=.12*Math.sin(t*3);for(const[x,y,c]of[[-176,-560,CO],[-70,-590,CY],[236,-580,YE],[-236,-580,WH],[70,-590,CO]])at(x,y,()=>{L('M0 0L0 26',5);F(E(0,50,25),c,K,7);L('M-16 44Q0 54 16 44',5)},1,s);
  const u=Math.max(0,t-1.1);at(176,-560+900*u*u,()=>{F(star(50),YE,K,8)},1,u*5+s)},{y:946,s:.92})},
pinguinos(t){const P=(x,sx,f,c)=>at(x,YB+4,()=>{const w=.07*Math.sin(t*9+x*.01);A.rotate(f?w:w*.2);F('M0-470C92-470 128-380 132-250C140-120 130-30 100 0L-100 0C-130-30-140-120-132-250C-128-380-92-470 0-470Z',K,K,6);F('M4-330C66-340 96-240 94-140C92-50 60-14 0-12C-50-14-70-60-70-140C-70-240-50-320 4-330Z',WH,null);F('M-124-270C-176-200-176-120-150-70C-120-110-104-170-108-230Z',K,WH,5);
   F(E(38,-392,26),WH,null);t%2.4>2.25?L('M20-392L56-392',6):F(E(44,-390,12),K,null);F('M84-392L160-372L86-352Z',CO,K,7);c();mir(()=>F('M-90 0L-96 20L-16 20L-20-4Z',YE,K,7))},1,0,sx);
 for(let i=0;i<60;i++){const x=rnd(i)*1080,y=360+((rnd(i+9)*800+t*90)%800);F(E(x,y,4+rnd(i*2)*6),i%5?CY2:K,null)}
 P(540,1,0,()=>{F('M-128-316Q0-270 118-318L124-262Q0-214-134-262Z',CY2,K,8);F('M-90-260L-30-250L-40-120L-100-126Z',CY2,K,8,()=>{for(let i=0;i<5;i++)L(`M-120 ${-230+i*26}L0 ${-226+i*26}`,8,WH)})});
 P(lp(-180,190,io(t/1.7)),1,t<1.7,()=>{F('M-60-478L70-478L62-560L-52-560Z',CY2,K,8);L('M-96-476L104-476',14);F('M-6-140L-6-160L56-160L56-140',WH,K,7);F('M-46-140L96-140L96-40L-46-40Z',CO,K,8);L('M-46-92L96-92',6)});
 P(lp(880,1330,io((t-.9)/1.9)),1,t>.9,()=>{F('M-86-440C-90-520 90-520 86-440Z',YE,K,8);F(E(0,-512,20),WH,K,7);F('M-124-190L-40-190L-40-60L-124-60Z',CY2,K,7)})},
buho(t){halo(540,700,250,300,7,t);for(let i=0;i<5;i++)at([170,900,120,960,240][i],[560,480,840,800,400][i]+14*Math.sin(t*3+i),()=>{L('M-26-34C-20-72 40-64 34-22C30 4 2 4 2 34',15,i%2?CO:K);F(E(2,62,11),i%2?CO:K,null)},.95,.18*Math.sin(t*2+i));
 pers(()=>{cuerpo(WH,pCua(CY2,54,10));mir(()=>F('M-60-24L-20 400L-190 400L-210 60Z',K,K,6));for(let i=0;i<3;i++)F(E(0,90+i*70,10),CO,K,5);camisa();HD.buho(t);
  at(0,316,()=>{mir(()=>{F('M0-20C-60-70-170-70-236-40L-236 120L0 120Z',WH,K,10);for(let i=0;i<4;i++)L(`M-200 ${-24+i*26}Q-110 ${-50+i*26} -34 ${-14+i*26}`,6,CY2)});L('M0-20L0 120',9);mir(()=>F('M-262 70C-270 10-220-6-196 20C-186 50-200 90-230 100Z',K,WH,6))})},{y:930})},
raton(t){halo(540,790,220,270,8,t);pers(()=>{cuerpo(WH,pRay(K,40,12),.86);F('M-130 120L130 120L150 400L-150 400Z',CY2,K,9);mir(()=>{F('M-128 124L-96 124L-84-20L-120-10Z',CY2,K,8);F(E(-110,132,14),YE,K,6)});HD.raton(t);
  at(0,188,()=>{F('M-88-76L88-76L78 96L-78 96Z',CO,K,10);at(0,14,()=>F(heart(34),WH,K,8));F('M-92-84L92-84L90-58L-90-58Z',WH,K,8);mir(()=>pata(-92,6,0,WH,K,.95))})},{y:966,s:1})},
jirafas(t){const u=io(t/.9),a=lp(.16,0,u),s=.012*Math.sin(t*3);at(540,520,()=>F(heart(62+6*Math.sin(t*7)),CO,K,9),ez((t-.8)/.3));
 const J=(sx,c,p)=>at(540+sx*-228,YB+10,()=>{F('M-90 20C-86-120-70-300-44-470L62-452C62-300 92-120 110 20Z',WH,K,10,()=>{for(const[x,y,r]of[[-30,-420,24],[24,-380,28],[-24,-340,28],[34,-300,28],[-28,-262,30]])F(`M${x-r} ${y}L${x-r*.3} ${y-r}L${x+r} ${y-r*.6}L${x+r*.8} ${y+r*.7}L${x-r*.4} ${y+r}Z`,CY2,null)});
   F('M-66-226Q14-196 84-222L112 40L-96 40Z',c,K,10,p);F('M-72-262Q14-226 82-258L88-200Q14-168-78-204Z',c,K,9);
   at(8,-470,()=>{L('M-24-90L-32-150M22-92L26-152',13);F(E(-33,-156,14),K,null);F(E(27,-158,14),K,null);F('M-60-60C-110-90-140-70-146-46C-118-26-84-28-58-36Z',WH,K,8);F('M-62-40C-60-100 10-112 50-90L166-36C196-14 190 34 156 38C100 46 40 40 10 34C-30 36-62 10-62-40Z',WH,K,10);F('M112-58L166-36C196-14 190 34 156 38L112 38Z',CY2,null);L('M112-58L166-36C196-14 190 34 156 38L112 40',9);cerr(34,-42,19);F(E(160,-8,6,8),K,null);L('M112 20Q134 24 150 10',6);cachete(66,2,18)})},1.12,-a+s,sx);
 halo(540,560,140,150,9,t,150);J(1,K,()=>{for(let i=0;i<7;i++)L(`M-140 ${-190+i*36}L150 ${-190+i*36}`,9,WH)});J(-1,CO,()=>{for(let i=-3;i<5;i++)L(`M${i*34}-260L${i*42} 60`,7,K)})},
caracol(t){for(let i=0;i<13;i++)at(850,560,()=>L('M0-120L0-172',13,i%2?CO:YE),1,i*T/13+t*.35);F(E(850,560,96),YE,K,10);const x=lp(330,520,t/2.6),b=6*Math.sin(t*6);
 for(let i=0;i<26;i++){const y=700+rnd(i)*480,q=((rnd(i+7)*1300-t*160)%1300+1300)%1300-100;L(`M${q.toFixed(0)} ${y.toFixed(0)}l${40+rnd(i*3)*50} 0`,5,i%5?CY2:K)}
 at(x,YB+2,()=>{F(`M-330 0C-240-60-150-80-20-80C90-80 120-110 150-210C170-290 260-300 290-230C310-160 270-60 200-10L190 0Z`,WH,K,10);L(`M186-262C176-330 180-370 ${170+b} -410M262-262C280-320 300-350 ${330+b}-390`,12);F(E(170+b,-420,22),WH,K,8);F(E(176+b,-420,9),K,null);F(E(334+b,-400,22),WH,K,8);F(E(340+b,-400,9),K,null);L('M232-176Q262-160 284-184',8);cachete(226,-206,16);
  F('M-270-60C-300-270-170-420-20-410C130-400 190-250 140-110C120-60-240-30-270-60Z',K,K,6);let d='M-60-190';for(let i=1;i<44;i++){const r=i*3.9,q=i*.36;d+=`L${(-60+Math.cos(q)*r).toFixed(0)} ${(-216+Math.sin(q)*r*.92).toFixed(0)}`}L(d,11,CY2);
  F('M-104-200C-104-250-24-250-24-200L-24-96L-104-96Z',CO,WH,6);F(E(-40,-146,6),K,null);F('M22-290L86-290L86-226L22-226Z',YE,WH,6);L('M54-290L54-226M22-258L86-258',6);
  L('M-150-376L-170-560',11);F(`M-170-560L${-300+b}-530L-162-490Z`,CO,K,8);F('M-20-408L-20-470L30-470L30-402Z',WH,K,8)},1.1)},
oso(t){halo(540,720,260,310,11,t);const r=1+.012*Math.sin(t*3);pers(()=>{A.scale(r,r);cuerpo(CY,()=>{pPez(WH,62)()});tortuga(CY2,82);HD.oso(t);at(0,196,()=>{const q=1+.12*Math.pow(Math.max(0,Math.sin(t*5)),3);for(let i=0;i<14;i++)at(0,0,()=>L('M0-84L0-116',8,WH),1,i*T/14+.2);F(heart(66*q),CO,K,10)});
  mir(m=>{F('M-236 130C-262 210-232 330-190 336C-130 340-90 300-40 262L-72 206C-110 236-150 250-168 238Z',CY,K,10,pPez(WH,62));});pata(-34,232,-.55);at(0,0,()=>pata(-34,232,-.55),1,0,-1)},{y:930})},
elefante(t){halo(540,740,300,310,12,t,300);const w=.07*Math.sin(t*3.4);for(let i=0;i<18;i++){const u=cl(t*.5-.1-i*.03);if(u>0)at(790-u*(rnd(i*3+1)*980-240),440-u*(20+rnd(i*5+4)*330)+20*Math.sin(t*4+i),()=>{L('M0 0L0 30',4.5);for(let k=-1;k<2;k++)L(`M0 2L${k*15} ${-17+Math.abs(k)*7}`,4.5,CY2);F(E(0,33,6),K,null)},1.1,.5+.4*Math.sin(t*3+i))}
 pers(()=>{cuerpo(WH,pVer(CY2,46,16),1.02);mono(CO,56);mir(m=>at(-110,-300,()=>{F('M10-70C-90-150-220-110-234 20C-240 130-160 210-90 190C-40 176 0 110 16 60Z',CY2,K,10);F('M-20-40C-90-90-170-60-180 24C-180 96-130 150-86 134C-50 110-20 70-14 40Z',CO,null)},1,w));
  F('M0-440C100-440 146-370 142-270C138-160 90-70 0-66C-90-70-138-160-142-270C-146-370-100-440 0-440Z',CY,K,10);cerr(-72,-276,24);cerr(72,-276,24);L('M-40-400Q0-388 40-400M-30-372Q0-362 30-372',6);cachete(-98,-206,22);cachete(98,-206,22);
  const s=8*Math.sin(t*3);F(`M-46-262C-50-150-50-40 10 6C90 50 210 10 ${246+s}-120C${262+s}-200 ${262+s}-270 ${262+s}-330L${206+s}-334C${206+s}-260 ${200+s}-190 ${184+s}-130C150-50 90-50 66-80C46-110 48-190 46-262Z`,CY,K,10);for(let i=0;i<4;i++)L(`M${-34+i*3} ${-200+i*44}Q0 ${-184+i*40} ${40+i*3} ${-204+i*40}`,6);
  at(236+s,-336,()=>{L('M0 6L10-120',7);const q=cl(1-t*.55);for(let i=0;i<16;i++)if(i/16<q+.12)at(10,-124,()=>{L('M0 0L0-50',4.5);L('M-9-56L0-46L9-56',4.5,CY2)},1,i*2.4);F(E(10,-124,10),K,null)})},{y:944,s:.94})},
leon(t){halo(540,690,290,300,13,t,300);pers(()=>{cuerpo(CY2,null);L('M0 0L0 400',9);for(let i=0;i<14;i++)L(`M-9 ${24+i*28}L9 ${24+i*28}`,5,WH);mir(()=>F('M-6 0L-66-44L-128-4L-70 92Z',WH,K,9,()=>{for(let i=0;i<12;i++)L(`M-140 ${-60+i*16}l150 6`,4,CY2)}));
  const pt=[[-96,190,-.2],[92,150,.25],[112,276,-.15]];pt.forEach(([x,y,r],i)=>{const u=back((t-.3-i*.3)/.3);if(t>.3+i*.3)at(x,y,()=>{if(i==0){F('M-52-46L52-46L52 46L-52 46Z',CO,K,8);for(let k=-2;k<3;k++)L(`M${k*22}-56l0 18M${k*22} 38l0 18`,5)}else if(i==1){F('M-66-22L66-22L66 22L-66 22Z',WH,K,8);F('M-22-22L22-22L22 22L-22 22Z',CY,K,6)}else F(star(46),YE,K,8)},Math.max(.01,u),r)});HD.leon(t)},{y:930})},
oveja(t){halo(540,720,250,300,14,t);pers(()=>{cuerpo(WH,()=>{for(let y=0;y<9;y++)for(let x=-6;x<7;x++)L(`M${x*52+(y%2)*26-18} ${20+y*44}q9 26 18 0q9 26 18 0`,7,CY2)});tortuga(K,64);for(let i=-2;i<3;i++)L(`M${i*24}-42L${i*26} 20`,5,WH);
  const c=[];for(let i=0;i<11;i++){const q=Math.PI*(.98+i/10*1.04);c.push([Math.cos(q)*150,-300+Math.sin(q)*140,66])}for(const[x,y,r]of c)F(E(x,y+3*Math.sin(t*3+x),r),WH,K,9);F(E(0,-330,150,120),WH,null);
  mir(()=>F('M-104-270C-180-290-226-250-222-206C-180-180-130-196-100-226Z',K,WH,6));F('M0-320C76-320 104-262 98-190C90-96 48-34 0-32C-48-34-90-96-98-190C-104-262-76-320 0-320Z',K,K,6);const p=parp(t,.3);[-1,1].forEach(m=>ojoM(m*46,-212,30,WH,8*Math.cos(t*4+m),p,K));L('M-14-92L0-78L14-92M0-78L0-64M-20-52Q0-64 20-52',7,WH);
  let d='M-150-330';for(let i=1;i<90;i++){const u=i/90,q=u*31;d+=`L${(Math.cos(q)*(120-30*Math.sin(u*9))*(1-.2*u)+Math.sin(q*.37)*60).toFixed(0)} ${(-405+Math.sin(q*1.13)*62+Math.cos(q*.5)*20+2*Math.sin(t*5+i)).toFixed(0)}`}L(d,9,CO);
  L('M-190-540L120-300M196-548L-70-330',11);F(E(-194,-544,15),YE,K,6);F(E(200,-552,15),YE,K,6);L(`M96-400C240-420 300-300 270-160C250-40 340 40 ${330+10*Math.sin(t*3)} 190`,9,CO);at(334,236,()=>{F(E(0,0,66),CO,K,9);L('M-52-30Q0 10 40-50M-60 6Q10 40 58-20M-40 46Q20 40 56 26M-20-60Q-40 0 0 62',6)},1,t)},{y:940})},
gallo(t){const u=ez(t/1.2);at(540,lp(1180,760,u),()=>{for(let i=0;i<24;i++)at(0,0,()=>F('M-20-330L20-330L34-620L-34-620Z',i%2?CY:WH,null),1,i*T/24+t*.12);F(E(0,0,310),YE,K,10);for(let i=0;i<34;i++)at(0,0,()=>L('M0-262L0-292',7,WH),1,i*T/34)});
 const c=Math.max(0,Math.sin(t*5))*(t>.6);at(480,950,()=>{F('M-34 70C-60-40-50-170 20-270C90-300 164-260 158-180C146-110 164-40 160 70Z',WH,K,10,()=>{for(let y=0;y<6;y++)for(let x=-4;x<8;x++)L(`M${x*46+(y%2)*23} ${-140+y*42}q12 26 24 0`,7,CY2)});
  at(62,40,()=>{cuerpo(K,null,1,{l:WH});F('M-108-66Q0 0 108-66L122 14Q0 86-122 14Z',CO,K,9);for(let i=0;i<4;i++)F(E(0,96+i*62,11),YE,null);mir(()=>L('M-60 60L-46 400',6,CY2))});
  at(96,-200,()=>{F('M-70-50C-110-90-90-150-50-136C-50-190 10-190 14-140C50-180 96-140 60-80L40-50Z',CO,K,9);F(E(0,0,82),WH,K,10);F(`M66-34L${176}-${40+34*c}L74 ${-2-6*c}Z`,K,WH,5);F(`M76-4L${158} ${14+44*c}L58 ${38+6*c}Z`,K,WH,5);cerr(24,-22,17);F('M50 40C90 50 80 120 54 128C30 118 24 70 34 44Z',CO,K,8);cachete(-14,18,18)},1,-.2-.16*c);
  if(c>.3)for(const[a,b]of[[320,-320],[350,-260],[352,-190]])L(`M${a-30} ${b+10}L${a+26} ${b-6}`,11)})},
zorro(t){const l=Math.sin(t*2.2);halo(540,790,230,280,16,t,260);L('M-20 246Q540 436 1100 246',8);[[120,.12],[330,.04],[540,0],[750,-.04],[960,-.12]].forEach(([x,r],i)=>{const y=246+95*(1-Math.pow((x-540)/560,2));at(x,y,()=>{F('M-14-14L14-14L14 24L-14 24Z',YE,K,6);F('M-74 8L74 8L74 168L-74 168Z',WH,K,9);F('M-56 26L56 26L56 126L-56 126Z',i%2?CY:CY2,K,6);at(0,78,()=>{if(i==0)F(heart(32),CO,K,7);if(i==1){F('M-36 34L-36-4L0-36L36-4L36 34Z',WH,K,7);F('M-9 34L-9 6L9 6L9 34Z',CO,K,5)}if(i==2){F(E(-20,-12,14),K,null);F(E(20,-12,14),WH,K,6);F('M-42 46Q-40 8-20 8Q-2 8 0 46Z',K,null);F('M0 46Q2 8 20 8Q40 8 42 46Z',WH,K,6)}if(i==3)F(star(38),YE,K,7);if(i==4){L('M0 46L0-6',8);for(let k=0;k<6;k++)F(E(Math.cos(k*T/6)*19,-14+Math.sin(k*T/6)*19,11),CO,K,5);F(E(0,-14,9),YE,null)}})},1,r+.04*Math.sin(t*2.4+i))});
 pers(()=>{cuerpo(K,()=>pVer(CY2,30,5)(),1,{l:WH});F('M-60-30L0 210L60-30Z',WH,K,8);L('M0 60L0 200',6);mir(()=>F('M-62-34L-112 20L-96 130L-4 250L-20 190Z',K,WH,7));mono(CO,50);HD.zorro(t,l)},{y:968,s:.95})},
polilla(t){const u=back(t/1.1),f=1+.035*Math.sin(t*6);halo(540,760,430,360,17,t,260);pers(()=>{mir(m=>{A.save();A.scale(lp(.18,1,u)*f,1);F('M-30-90C-120-330-330-430-440-380C-500-260-420-60-300 0C-200 30-90 20-30-10Z',CY2,K,11);F('M-30 0C-140-10-300 40-330 150C-320 280-200 350-130 300C-70 250-40 130-30 60Z',CY,K,11);
   F(E(-292,-222,92),WH,K,9);F(E(-292,-222,58),K,null);at(-292,-218,()=>F(heart(30),CO,null));F(E(-208,176,54),WH,K,8);F(E(-208,176,26),CO,null);for(let i=0;i<7;i++)F(E(-428+i*20,-316+i*46,11),WH,null);L('M-60-70C-110-130-160-170-196-188M-60-30L-190-60',6);for(let i=0;i<4;i++)L(`M${-150-i*34} ${270-i*20}l-24 34`,7,WH);A.restore()});
  F('M-66-76C-90 0-96 120-70 220C-50 300 50 300 70 220C96 120 90 0 66-76Z',WH,K,10,()=>{for(let i=0;i<9;i++)L(`M-110 ${10+i*34}L110 ${10+i*34}`,9,K)});
  at(0,62,()=>{const q=ez((t-.7)/.5);for(let i=0;i<16;i++)at(0,0,()=>L(`M0 ${-80-10*q}L0 ${-80-46*q}`,8,i%2?CO:YE),1,i*T/16+t*.4);F(heart(lp(20,74,q)*(1+.05*Math.sin(t*8))),CO,K,10)});HD.polilla(t)},{y:900})},
todos(t){for(let i=0;i<70;i++){const x=rnd(i)*1080,y=250+((rnd(i+20)*980+t*(120+80*rnd(i*3)))%980);at(x,y,()=>i%4==0?F(star(15),YE,K,4):F('M-6-15L7-13L6 15L-7 13Z',[CY2,CO,K,CY2][i%4],null),1,t*2+i)}
 const g=(x,y,s,b,h,i)=>{const u=back((t-.08*i)/.4);at(x,lp(1700,y,u)-10*Math.abs(Math.sin(t*5+i)),()=>{b();h()},s)};
 g(270,830,.62,()=>{cuerpo(WH,pPez(CY2));tortuga(CY2)},()=>{HD.oso(t);gorrito(20,-430,CO,.1,1.1)},0);g(812,836,.62,()=>{cuerpo(CY,pZig(WH));tortuga(CO)},()=>HD.leon(t),1);g(540,760,.62,()=>{cuerpo(K,pTri(CY2),1,{l:WH});mono(CO)},()=>HD.conejo(t),2);
 g(170,1110,.6,()=>{cuerpo(CY2,pFlo());camisa()},()=>{HD.zorro(t,Math.sin(t*2));gorrito(0,-388,CY,-.05)},3);g(910,1110,.6,()=>{cuerpo(WH,pCua(K,60,7));camisa(CY2)},()=>{HD.buho(t);gorrito(0,-428,CO,.08)},4);g(420,1120,.62,()=>{cuerpo(CO,null);L('M0 0L0 400',8);camisa()},()=>{HD.perro(t);gorrito(-14,-424,CY2,-.12)},5);g(672,1130,.62,()=>{cuerpo(WH,pRay(CY2,50,22));tortuga(K)},()=>{HD.gato(t,0);gorrito(6,-354,YE,.1)},6)}
};
const SC=[
[3.2,['No eres la','misma persona','que comenzó *este año.*'],N.cebra],
[2.8,['Viviste momentos','que te hicieron','*feliz,*'],N.perro],
[2.5,['otros que','te pusieron','*a prueba*'],N.gato],
[3.0,['y algunos que','cambiaron tus planes','*por completo.*'],N.conejo],
[3.2,['Quizá hubo cosas','que no sucedieron','*como esperabas,*'],N.ciervo],
[3.0,['personas que *llegaron,*','otras que *se fueron*'],N.pinguinos],
[3.4,['y experiencias','que todavía estás','aprendiendo a *comprender.*'],N.buho],
[2.8,['Pero también hubo','*pequeños momentos,*'],N.raton],
[2.5,['aprendizajes,','*encuentros*'],N.jirafas],
[2.6,['y razones para','*seguir adelante.*'],N.caracol],
[2.3,['*Agradece*','lo que fue,'],N.oso],
[2.7,['*acepta*','lo que no pudo ser'],N.elefante],
[3.0,['y *reconoce*','todo lo que','has atravesado.'],N.leon],
[2.7,['No necesitas tener','*todo resuelto*'],N.oveja],
[3.0,['para recibir','un nuevo año','*con esperanza.*'],N.gallo],
[3.6,['Que al mirar atrás','puedas reconocer','tu historia *con cariño*'],N.zorro],
[3.4,['y recibir lo que viene','con el *corazón abierto.*'],N.polilla],
[3.4,['Gracias,','*2026.*'],N.todos]];
let q_=0;const ST=SC.map(s=>{const a=q_;q_=+(q_+s[0]).toFixed(3);return a}),TE_=q_,DUR=q_+3;
window.draw=fr=>{const t=fr/12;KF=Math.floor(fr/2)%3;A.setTransform(Z,0,0,Z,0,0);A.globalAlpha=1;A.fillStyle=WH;A.fillRect(0,0,W,H);
 let i=SC.length-1;while(ST[i]>t+1e-6)i--;const fin=t>=TE_-1e-6;
 if(!fin){const lt=t-ST[i],le=SC[i][0]-lt,l0=i?lt:lt+.45;const y=i==SC.length-1?0:(1-back(l0/.36))*760+(le<.17?(1-le/.17)*620:0);
  A.save();A.beginPath();A.rect(0,0,W,YB+20);A.clip();const fo=(k,l)=>{A.fillStyle=WH;A.fillRect(0,0,W,H);FD[k](l)};
  if(i&&lt<.32){fo(i-1,lt+SC[i-1][0]);A.save();A.beginPath();const v=io((lt+.08)/.4);if(i%3==0)A.arc(540,YB,v*1500,0,T);else if(i%3==1)A.rect(0,YB+20-v*1300,W,1400);else{A.moveTo(-10,-10);A.lineTo(v*2000,-10);A.lineTo(v*2000-800,YB+40);A.lineTo(-10,YB+40);A.closePath()}A.clip();fo(i,lt);A.restore()}else fo(i,lt);A.translate(0,i==5||i==9||i==8?y*1.05:y);if([0,1,2,3,4,6,7,10,11,12,13].includes(i)){A.translate(540,YB);A.scale(1.13,1.13);A.translate(-540,-YB)}SC[i][2](Math.max(0,lt));A.restore();band(t);
  const big=i==SC.length-1;text(SC[i][1],i?lt:lt+1,big?{h:112,lh:182,cy:1450}:{});}
 else{const lt=t-TE_;F('M-40-40L1120-40L1120 1960L-40 1960Z','#C2F1F2',null);for(let k=0;k<150;k++){const q=rnd(k)*T,m=.75+rnd(k*2.2)*.9,x=540+Math.cos(q)*520*m,y=905+Math.sin(q)*620*m;L(`M${x.toFixed(0)} ${y.toFixed(0)}L${(x-Math.sin(q)*26).toFixed(0)} ${(y+Math.cos(q)*26).toFixed(0)}`,4,k%4?WH:CY2)}
  [[190,560,40,CO],[890,600,30,K],[170,1300,30,K],[900,1290,44,WH],[300,430,20,WH],[800,1420,22,YE]].forEach((v,j)=>{const s=back((lt-.3-j*.07)/.3);if(lt>.3+j*.07)at(v[0],v[1],()=>F(star(v[2],v[2]*.4,4),v[3],K,6),Math.max(.01,s),.15*Math.sin(t*3+j))})}
 out.setTransform(Z,0,0,Z,0,0);out.imageSmoothingQuality='high';out.globalAlpha=1;out.filter=`url(#b${KF})`;out.drawImage(A.canvas,0,0,W,H);out.filter='none';out.drawImage(TEX[KF],0,0,W,H);
 if(fin){const lt=t-TE_,a=ez((lt-.12)/.35),w=760,h=w*img.logo.height/img.logo.width;out.globalAlpha=a;out.drawImage(img.logo,(W-w)/2,810+24*(1-a),w,h);out.fillStyle='#000';out.textAlign='center';out.globalAlpha=ez((lt-.35)/.35);out.font='500 45px Lora';out.fillText('Tanatología y Arte como terapia',W/2,1062);out.globalAlpha=ez((lt-.55)/.35);out.font='600 50px Lora';out.fillText('www.colorme.mx',W/2,1610);out.globalAlpha=1}
 else out.drawImage(img.logo,(W-150)/2,1770,150,150*img.logo.height/img.logo.width);
 return true};
window.info=()=>({DUR,ST});
