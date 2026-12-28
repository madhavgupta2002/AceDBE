// Shared kit. seek(t) draws the frame for time t; nothing depends on real time.
const clamp=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),ease=x=>1-Math.pow(1-clamp(x),3),smooth=x=>{x=clamp(x);return x*x*(3-2*x)},mix=(a,b,k)=>a+(b-a)*k;
const T={};let META={};
const wt=s=>[...s].reduce((n,c)=>n+(/[.?!:]/.test(c)?7:/[,;]/.test(c)?4:1),0);
// at('b3|phrase') = second at which that phrase of beat b3 is spoken. at('b3') = beat start. at('b3|phrase|0.4') adds 0.4 s
function at(spec){const [id,ph,off]=String(spec).split('|');const b=T[id];if(!b)throw Error('no beat '+id);let t=b.start;
  if(ph){const i=b.say.toLowerCase().indexOf(ph.toLowerCase());if(i<0)throw Error('phrase not in beat: '+spec);t+=b.dur*wt(b.say.slice(0,i))/wt(b.say)}
  return t+(+off||0)}
const on=(t,spec,d=.5)=>ease((t-at(spec))/d);            // 0→1 from that moment
const off=(t,spec,d=.35)=>1-smooth((t-at(spec)+d)/d);    // 1→0, finished at that moment
const $=s=>document.querySelector(s);
const C={green:'#17634b',greenbg:'#dfeae0',greenmid:'#bccdc0',red:'#b0402b',redbg:'#f5e0d8',redmid:'#e3b3a5',blue:'#31568a',bluebg:'#dfe6f1',amber:'#8a5a14',amberbg:'#f3e3c3',line:'#d3ccbe',head:'#232f33',text:'#3f464b',muted:'#656d70',sheet:'#fffcf6',bg:'#f1ede5'};
const tx=(x,y,s,o={})=>`<text x="${x}" y="${y}" font-size="${o.z||30}" font-weight="${o.w||400}" text-anchor="${o.a||'start'}" style="fill:${o.f||C.text}" opacity="${o.o??1}">${s}</text>`;
const rc=(x,y,w,h,o={})=>`<rect x="${x}" y="${y}" width="${Math.max(0,w)}" height="${Math.max(0,h)}" rx="${o.r??0}" fill="${o.f||'none'}" stroke="${o.s||'none'}" stroke-width="${o.sw||2}" ${o.d?`stroke-dasharray="${o.d}"`:''} opacity="${o.o??1}"/>`;
const ln=(x1,y1,x2,y2,o={})=>`<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${o.s||C.line}" stroke-width="${o.sw||2}" ${o.d?`stroke-dasharray="${o.d}"`:''} opacity="${o.o??1}"/>`;
const ci=(x,y,r,o={})=>`<circle cx="${x}" cy="${y}" r="${Math.max(0,r)}" fill="${o.f||'none'}" stroke="${o.s||'none'}" stroke-width="${o.sw||2}" opacity="${o.o??1}"/>`;
// arrow drawn from (x1,y1) to (x2,y2); k = 0..1 how much is drawn
function ar(x1,y1,x2,y2,o={}){const k=o.k??1;if(k<=0)return'';const X=mix(x1,x2,k),Y=mix(y1,y2,k),a=Math.atan2(y2-y1,x2-x1),h=o.h||16,p=(d)=>`${X-h*Math.cos(a+d)},${Y-h*Math.sin(a+d)}`;return ln(x1,y1,X-h*.7*Math.cos(a),Y-h*.7*Math.sin(a),{s:C.head,sw:3,...o})+`<polygon points="${X},${Y} ${p(.45)} ${p(-.45)}" fill="${o.s||C.head}" opacity="${o.o??1}"/>`}
const path=(pts,o={})=>`<polyline points="${pts.map(p=>p.join()).join(' ')}" fill="${o.f||'none'}" stroke="${o.s||C.head}" stroke-width="${o.sw||3}" stroke-linejoin="round" ${o.d?`stroke-dasharray="${o.d}"`:''} opacity="${o.o??1}"/>`;
// first k (0..1) of a polyline, for drawing a curve progressively; along() = the point at k
function along(pts,k){let d=[],s=0;for(let i=1;i<pts.length;i++){const l=Math.hypot(pts[i][0]-pts[i-1][0],pts[i][1]-pts[i-1][1]);d.push(l);s+=l}k=clamp(k)*s;for(let i=0;i<d.length;i++){if(k<=d[i])return[mix(pts[i][0],pts[i+1][0],d[i]?k/d[i]:0),mix(pts[i][1],pts[i+1][1],d[i]?k/d[i]:0)];k-=d[i]}return pts.at(-1)}
function part(pts,k){let d=[],s=0;for(let i=1;i<pts.length;i++){const l=Math.hypot(pts[i][0]-pts[i-1][0],pts[i][1]-pts[i-1][1]);d.push(l);s+=l}let r=clamp(k)*s,o=[pts[0]];for(let i=0;i<d.length;i++){if(r<=d[i]){o.push(along([pts[i],pts[i+1]],d[i]?r/d[i]:0));break}o.push(pts[i+1]);r-=d[i]}return o}
const draws=[];const drawIn=(sel,fn)=>draws.push({sel,fn});  // fn(t) returns the inner SVG of sel; runs while its scene is visible
const math=e=>renderMathInElement(e,{delimiters:[{left:'$$',right:'$$',display:true},{left:'$',right:'$',display:false}],throwOnError:true});
function fit(el,max,min,h){let z=max;el.style.fontSize=z+'px';while(el.scrollHeight>h&&z>min){z--;el.style.fontSize=z+'px'}return z}
function questionScene(q,i,n){const c=(window.QA||{})[q.k]||{};const d=document.createElement('div');d.className='scene q'+(q.options&&!c.noOptions?'':' qwide');d.dataset.from=q.k;d.dataset.q=q.k;
  const opts=q.options&&!c.noOptions?Object.entries(q.options).map(([l,x])=>`<div class="opt" data-l="${l}"><i>${l}</i><span>${(c.optHtml||{})[l]||x}</span></div>`).join(''):'';
  d.innerHTML=`<div class=crumb>${c.label||q.label} · Question ${i+1} of ${n}</div><div class=qstem>${c.stem||q.stem}</div><div class=qopts>${opts}</div><div class=qright>${c.fig?`<div class=qfig>${c.fig}</div>`:''}<div class=why>${c.why||q.defWhy||''}</div></div><svg class=clock></svg>`;
  document.body.appendChild(d);return d}
function layoutQ(d,q){const s=d.querySelector('.qstem'),o=d.querySelector('.qopts'),r=d.querySelector('.qright'),c=(window.QA||{})[q.k]||{};
  fit(s,c.stemSize||48,28,300);const top=92+s.scrollHeight+44;o.style.top=r.style.top=top+'px';const H=1020-top;fit(o,36,24,H);
  const f=d.querySelector('.qfig'),w=d.querySelector('.why');const fh=f?f.offsetHeight+28:0;fit(w,c.whySize||38,26,H-fh);q.clock=[f?1432:(d.classList.contains('qwide')?1700:1432),f?Math.min(940,top+fh+90):Math.min(top+200,820)];}
function initStage(beats,meta){META=meta;beats.forEach(b=>T[b.id]=b);
  if(!document.querySelector('.scene[data-from=intro]')){const d=document.createElement('div');d.className='scene';d.dataset.from='intro';
    const f=meta.order===1;d.innerHTML=`<div class=abs style="left:96px;top:300px;font-size:36px;color:var(--muted)">${f?meta.course:'Module '+meta.module+' · '+meta.moduleTitle}</div><div class=abs style="left:96px;top:356px;width:1728px;font-size:${f?100:84}px;font-weight:750;letter-spacing:-.03em;line-height:1.08;color:var(--head)">${f?'Module '+meta.module+': '+meta.moduleTitle:(window.TITLE||meta.title)}</div><div class=abs id=agenda style="left:96px;top:650px;font-size:40px;line-height:1.6">${(window.AGENDA||[]).map(a=>`<div data-in="${a.at}">${a.text}</div>`).join('')}</div>`;document.body.prepend(d)}
  const qs=meta.questions;qs.forEach((q,i)=>{if(T[q.k]&&!document.querySelector(`.scene[data-from=${q.k}]`)){q.el=questionScene(q,i,qs.length)}});
  document.querySelectorAll('.scene,.math').forEach(e=>math(e));qs.forEach(q=>q.el&&layoutQ(q.el,q));
  const els=[...document.querySelectorAll('[data-in]')].map(e=>({e,a:at(e.dataset.in),z:e.dataset.out?at(e.dataset.out):1e9,dy:+(e.dataset.dy??16)}));
  const sc=[...[...document.querySelectorAll('.scene')].map(e=>({e,a:at(e.dataset.from)})),...qs.filter(q=>q.el&&((window.QA||{})[q.k]||{}).work).map(q=>({e:q.el,a:T[q.k+'a'].start}))].sort((x,y)=>x.a-y.a);sc.forEach((s,i)=>s.z=sc[i+1]?sc[i+1].a:1e9);
  const end=beats.at(-1).end,bar=document.createElement('div');bar.id='bar';document.body.appendChild(bar);let last='';
  window.seek=t=>{sc.forEach(s=>s.e._o=0);sc.forEach(({e,a,z},i)=>{const o=e._o=Math.max(e._o,smooth((t-a+(i?.1:0))/.35)*(1-smooth((t-Math.min(z,end)+.45)/.35)));e._v=o>.001;e.style.opacity=+o.toFixed(3);e.style.visibility=e._v?'visible':'hidden'});
    els.forEach(({e,a,z,dy})=>{const k=ease((t-a)/.5);e.style.opacity=+(k*(1-smooth((t-z+.3)/.3))).toFixed(3);e.style.transform=k<1?`translateY(${((1-k)*dy).toFixed(2)}px)`:''});
    draws.forEach(d=>{const s=d.el||(d.el=$(d.sel));if(!s)throw Error('no svg '+d.sel);if(d.sc===undefined)d.sc=s.closest('.scene');if(!d.sc||d.sc._v)s.innerHTML=d.fn(t)});
    qs.forEach(q=>{if(!q.el||!q.el._v)return;const A=T[q.k+'a'],a=A.start,k=smooth((t-a)/.4),keys=String(q.key||'').split(/[^A-Za-z0-9]+/).filter(Boolean);
      q.el.querySelectorAll('.opt').forEach(o=>{const hit=keys.includes(o.dataset.l);if(hit){o.style.background=k>.5?C.greenbg:C.sheet;o.style.borderColor=k>.5?C.green:C.line}else o.style.opacity=+(1-.55*k).toFixed(3)});
      const w=q.el.querySelector('.why');w.style.opacity=+on(t,((window.QA||{})[q.k]||{}).whyAt||q.k+'a',.6).toFixed(3);
      const wk=((window.QA||{})[q.k]||{}).work,ca=wk?T[wk].start:a,z=T[q.k].start+T[q.k].dur,g=ca-z,p=(t-z)/g;let s='';if(p>0&&p<1&&g>2){const[x,y]=q.clock,R=70,c=2*Math.PI*R,o=Math.min(1,(t-z)*4,(ca-t)*4);s=`<g opacity="${o.toFixed(3)}">`+ci(x,y,R,{s:C.line,sw:11})+`<circle cx="${x}" cy="${y}" r="${R}" fill="none" stroke="${C.green}" stroke-width="11" stroke-dasharray="${c}" stroke-dashoffset="${c*p}" transform="rotate(-90 ${x} ${y})"/>`+tx(x,y+16,Math.ceil(ca-t),{a:'middle',z:46,w:700,f:C.head})+'</g>'}q.el.querySelector('.clock').innerHTML=s});
    const B=window.BAR||{offset:0,total:end};bar.style.width=Math.round(1280*(B.offset+t)/B.total)*1.5+'px';
    const now=document.body.innerHTML;const ch=now!==last;last=now;return ch};
  // layout audit at the current frame
  window.audit=()=>{const out=[],it=[];const vis=e=>{let o=1;for(let p=e;p&&p.nodeType===1;p=p.parentElement){const s=getComputedStyle(p);o*=+s.opacity;if(s.visibility==='hidden'||s.display==='none')return 0}return o};
    const w=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT);const seen=new Set();let n;while(n=w.nextNode()){if(!n.data.trim())continue;let e=n.parentElement;if(/SCRIPT|STYLE/.test(e.tagName))continue;const kx=e.closest('.katex');if(kx){if(seen.has(kx))continue;seen.add(kx);e=kx}
      if(vis(e)<.35||e.closest('[data-ok]'))continue;let r;if(kx)r=(kx.querySelector('.katex-html')||kx).getBoundingClientRect();else{const g=document.createRange();g.selectNodeContents(n);r=g.getBoundingClientRect()}
      const z=parseFloat(getComputedStyle(e).fontSize),x=(kx?kx.textContent.slice(0,30):n.data.trim().slice(0,40));it.push({r,e,x,block:e.closest('p,div,td,th,li,text')});
      if(r.left<40||r.right>1880||r.top<30||r.bottom>1062)out.push(`off edge: "${x}" [${[r.left,r.top,r.right,r.bottom].map(Math.round)}]`);if(z<24)out.push(`text ${z}px, minimum 24: "${x}"`)}
    for(let i=0;i<it.length;i++)for(let j=i+1;j<it.length;j++){const a=it[i],b=it[j];if(a.block===b.block)continue;const X=Math.min(a.r.right,b.r.right)-Math.max(a.r.left,b.r.left),Y=Math.min(a.r.bottom,b.r.bottom)-Math.max(a.r.top,b.r.top);if(X>4&&Y>9)out.push(`overlap: "${a.x}" × "${b.x}"`)}
    qs.forEach(q=>{if(q.el&&q.el._v)[['.qopts',1020],['.qright',1030]].forEach(([s,m])=>{const r=q.el.querySelector(s).getBoundingClientRect();if(r.bottom>m+6)out.push(`${q.k} ${s} too tall (${Math.round(r.bottom)})`)})});return out};}
