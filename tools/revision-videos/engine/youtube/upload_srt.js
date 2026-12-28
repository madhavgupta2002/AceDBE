window.__r='';window.__l=[];
if(!window.__tk){window.__tk=1;const Q=new Map();let n=1e9;const os=window.setTimeout.bind(window),oc0=window.clearTimeout.bind(window);
window.setTimeout=(cb,ms=0,...a)=>{if(typeof cb!=='function')return os(cb,ms);const id=n++;Q.set(id,[performance.now()+(+ms||0),cb,a]);return id};
window.clearTimeout=id=>{if(!Q.delete(id))oc0(id)};
window.requestAnimationFrame=cb=>window.setTimeout(()=>cb(performance.now()),16);window.cancelAnimationFrame=id=>window.clearTimeout(id);
(async()=>{for(;;){try{await fetch('http://127.0.0.1:8791/tick?'+Math.random())}catch(e){await new Promise(r=>os(r,1000))}const t=performance.now();for(const[id,[at,cb,a]]of[...Q])if(at<=t&&Q.delete(id)){try{cb(...a)}catch(e){console.error(e)}}}})()}
const w=ms=>new Promise(r=>setTimeout(r,ms)),norm=s=>s.replace(/\s+/g,' ').trim(),D=document,vis=x=>x&&x.getBoundingClientRect().width>0;
const until=async(f,ms=60000)=>{const t=Date.now();while(Date.now()-t<ms){let v;try{v=f()}catch(e){}if(v)return v;await w(300)}return null};
(async()=>{try{
const buf=await(await fetch('http://127.0.0.1:8791/'+K+'.srt')).arrayBuffer();
const mine=norm(new TextDecoder().decode(buf).split(/\n\n+/).map(b=>b.trim().split('\n').slice(2).join(' ')).join(' '));
const fi=[],oc=HTMLInputElement.prototype.click;HTMLInputElement.prototype.click=function(){if(this.type==='file'){fi.push(this);return}return oc.call(this)};
const sec=await until(()=>D.querySelector('ytgn-video-translations-section'));if(!sec)return window.__r='NO PAGE';
const ed=()=>vis(sec.querySelector('#m2-editor-button'));
await until(()=>ed()||vis(sec.querySelector('#confirm-button')));await w(2000);
if(!ed()){const li=()=>sec.querySelector('#language-input').innerText.trim();
 for(let q=0;q<6&&li()!=='English';q++){if(!D.querySelector('tp-yt-paper-item'))sec.querySelector('ytcp-dropdown-trigger div[role=button]').click();const en=await until(()=>[...D.querySelectorAll('tp-yt-paper-item')].find(x=>x.textContent.trim()==='English'),8000);await w(800);en?.click();await w(1500)}
 const c=sec.querySelector('[role=checkbox]');if(c?.getAttribute('aria-checked')==='true'){c.click();await w(800)}
 if(li()!=='English'||c?.getAttribute('aria-checked')==='true')return window.__r='LANG STATE '+li();
 sec.querySelector('#confirm-button').click();window.__l.push('lang set');if(!await until(ed))return window.__r='LANG NOT SAVED';await w(2000)}
sec.querySelector('#m2-editor-button').click();
const m=await until(()=>D.querySelector('ytve-captions-editor-modal'));if(!m)return window.__r='NO EDITOR';
const tg=()=>m.querySelector('#toggle-button'),tas=()=>[...m.querySelectorAll('ytve-captions-editor-options-panel textarea, ytve-captions-editor-transcript-editor textarea')],p1=()=>norm(tas()[0]?.value||'');
const menu=()=>[...m.querySelectorAll('ytcp-button,tp-yt-paper-item,button,[role=button]')].find(x=>x.innerText.trim()==='Upload file'&&vis(x));await until(()=>p1().length>5||menu(),40000);await w(1500);const fresh=p1().length<=5&&menu();
const cues=new TextDecoder().decode(buf).split(/\n\n+/).slice(0,3).map(b=>norm(b.trim().split('\n').slice(2).join(' ')));const isMine=()=>{const t=tas();return t.length>2&&cues.every((c,j)=>norm(t[j].value)===c)};
if(!fresh&&/Edit as text/.test(tg().innerText)){tg().click();await until(()=>/Edit timings/.test(tg().innerText)&&tas()[0]?.value.length>1000,30000);await w(800)}
const cur=norm(tas().map(x=>x.value).join(' '));window.__l.push('had '+cur.length+' mine '+mine.length);
if(cur===mine)return window.__r='VERIFIED';if(V)return window.__r='MISMATCH '+cur.slice(0,80);
if(!fresh)m.querySelector('#more-actions-menu').click();
const up=fresh||await until(()=>[...D.querySelectorAll('tp-yt-paper-item')].find(x=>x.textContent.trim()==='Upload file'),10000);if(!up)return window.__r='NO UPLOAD ITEM';up.click();
const c=await until(()=>[...D.querySelectorAll('ytve-captions-editor-upload-dialog ytcp-button')].find(x=>/Continue/.test(x.textContent)&&vis(x)),8000);c?.click();
const i=await until(()=>fi[0]||(c?null:D.querySelector('#captions-file-loader')),10000);if(!i)return window.__r='NO FILE INPUT';
let ok=0;for(let q=0;q<5&&!ok;q++){const d=new DataTransfer();d.items.add(new File([buf],K+'.srt',{type:'application/x-subrip'}));i.files=d.files;i.dispatchEvent(new Event('change',{bubbles:true}));window.__l.push('up'+q);
await until(()=>/Edit as text/.test(tg()?.innerText)&&isMine(),20000);ok=1;for(let z=0;z<12&&ok;z++){await w(500);if(!isMine())ok=0}}
if(!ok)return window.__r='NOT STABLE '+p1().slice(0,60);
m.querySelector('#publish-button').click();window.__l.push('publish clicked');
await until(()=>!D.querySelector('ytve-captions-editor-modal')||/Cannot publish/.test(D.body.innerText),25000);await w(3000);
window.__r='PUBLISHED '+[...D.querySelectorAll('tp-yt-paper-dialog')].filter(vis).map(x=>norm(x.innerText).slice(0,120)).join('|')
}catch(e){window.__r='ERR '+e}})();return 'started'
