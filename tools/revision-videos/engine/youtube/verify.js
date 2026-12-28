window.__r='';window.__l=[];
if(!window.__tk){window.__tk=1;const Q=new Map();let n=1e9;const os=window.setTimeout.bind(window),oc0=window.clearTimeout.bind(window);
window.setTimeout=(cb,ms=0,...a)=>{if(typeof cb!=='function')return os(cb,ms);const id=n++;Q.set(id,[performance.now()+(+ms||0),cb,a]);return id};
window.clearTimeout=id=>{if(!Q.delete(id))oc0(id)};
window.requestAnimationFrame=cb=>window.setTimeout(()=>cb(performance.now()),16);window.cancelAnimationFrame=id=>window.clearTimeout(id);
(async()=>{for(;;){try{await fetch('http://127.0.0.1:8791/tick?'+Math.random())}catch(e){await new Promise(r=>os(r,1000))}const t=performance.now();for(const[id,[at,cb,a]]of[...Q])if(at<=t&&Q.delete(id)){try{cb(...a)}catch(e){console.error(e)}}}})()}
const w=ms=>new Promise(r=>setTimeout(r,ms)),norm=s=>s.replace(/\s+/g,' ').trim(),D=document;
const until=async(f,ms=50000)=>{const t=Date.now();while(Date.now()-t<ms){let v;try{v=f()}catch(e){}if(v)return v;await w(300)}};
(async()=>{const s=await(await fetch('http://127.0.0.1:8791/'+K+'.srt')).text();const mine=norm(s.split(/\n\n+/).map(b=>b.trim().split('\n').slice(2).join(' ')).join(' '));
const b=await until(()=>{const x=D.querySelector('#m2-editor-button');return x.getBoundingClientRect().width&&x});await w(2000);b.click();
const T=()=>[...D.querySelectorAll('ytve-captions-editor-modal textarea')].map(x=>x.value).join(' '),g=()=>D.querySelector('ytve-captions-editor-modal #toggle-button');
await until(()=>T().length>50);await w(1500);const mode=g().innerText.trim();if(mode==='Edit as text')g().click();
const ok=await until(()=>norm(T())===mine,20000);window.__r=(ok?'VERIFIED ':'BAD ')+mode+' '+norm(T()).length+'/'+mine.length})();return 1
