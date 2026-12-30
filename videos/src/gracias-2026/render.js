const{chromium}=require('playwright'),fs=require('fs');(async()=>{
const only=process.argv[2]?process.argv[2].split(',').map(Number):null;const all=only||[...Array(+process.env.N||660).keys()];fs.mkdirSync('f',{recursive:true});
const b=await chromium.launch({args:['--allow-file-access-from-files','--disable-web-security']});const J=only?(process.env.Z?4:2):4;
await Promise.all([...Array(J).keys()].map(async j=>{const p=await b.newPage();p.on('pageerror',e=>console.log('ERR',e.message));
await p.goto('file://'+__dirname+'/index.html?z='+(process.env.Z||1));await p.evaluate(()=>window.ready.then(()=>1));
for(let i=j;i<all.length;i+=J){const d=await p.evaluate(f=>{draw(f);return document.getElementById('c').toDataURL('image/png')},all[i]);fs.writeFileSync(`f/${String(all[i]).padStart(4,'0')}.png`,Buffer.from(d.split(',')[1],'base64'))}}));await b.close()})()
