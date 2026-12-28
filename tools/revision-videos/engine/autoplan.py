#!/usr/bin/env python3
"""autoplan.py draft COURSE  -> COURSE/draft.json + COURSE/OUTLINE.md (sections, questions, automatic bank matches)
   autoplan.py build COURSE  -> reads COURSE/split.json, writes COURSE/plan.json + PLAN.md, and checks coverage"""
import json,re,sys,os,glob,math
from collections import Counter,defaultdict
cmd,C=sys.argv[1:3];HERE=os.path.join(os.path.dirname(os.path.abspath(__file__)),'..',C);os.makedirs(HERE,exist_ok=True)
ROOT=os.path.expanduser(f'~/Desktop/Side Projects/AceDBE/AceDBE/public/data/Subjects/{C}/')
L=['']+open(ROOT+'SHORT_NOTES.md').read().split('\n')
QS=re.compile(r'^(?:> ?)?\*\*((?:CLA|PYQ|Q)(?:/(?:CLA|PYQ|Q))?)\b([^*]*?):?\*\*:?\s*(.*)$')
RECAP=re.compile(r'(quick reference|sounds right|key decision rules)',re.I)
blank=lambda s:s.strip() in('','>','---')
# ---------- parse ----------
mods=[];mod=sec=None
def newsec(t,i,recap=False):
    global sec
    sec={'id':f"m{mod['module']}.s{len(mod['sections'])+1}",'title':t,'lines':[i,i],'recap':recap,'questions':[],'blocks':[]};mod['sections'].append(sec)
i=1
while i<len(L):
    s=L[i];m=re.match(r'^## MODULE (\d+):\s*(.+)',s)
    if m: mod={'module':int(m[1]),'title':m[2].strip(),'sections':[]};mods.append(mod);sec=None;i+=1;continue
    m=re.match(r'^(##|###) (.+)',s)
    if m: newsec(m[2].strip(),i,bool(RECAP.search(m[2])) );i+=1;continue
    if blank(s) or not mod: i+=1;continue
    if sec is None: newsec('Opening lines',i)
    sec['lines'][1]=i
    q=QS.match(s)
    if q:
        j=i+1;quoted=s.startswith('>');seen='✓' in s
        while j<len(L):
            t=L[j]
            if QS.match(t) or re.match(r'^#{2,4} ',t) or t.strip()=='---':break
            if quoted and not t.startswith('>'):break
            if not quoted and t.strip() and not t.startswith('>'):
                if seen or any('✓' in L[k] for k in range(i,j)):break
                if j-i>1 and blank(L[j-1]) and any(L[k].startswith('>') for k in range(i,j)):break
            j+=1
        while blank(L[j-1]):j-=1
        body=[re.sub(r'^> ?','',x) for x in L[i+1:j]];k=next((n for n,x in enumerate(body) if re.match(r'^\s*(- |\*Why|\$|\*\*(Ans|Fact|Rule|Issue))',x) or '✓' in x),None)
        stem=q[3];ans=body
        if k: stem+='\n'+'\n'.join(body[:k]);ans=body[k:]
        parts=re.split(r'<br>\s*\*\*Also asked:?\*\*:?\s*',stem)
        full='\n'.join(L[i:j]);A='\n'.join(re.sub(r'^\s*- ','',x) for x in ans if x.strip()).strip()
        if '✓' in full or A: sec['questions'].append({'line':i,'span':[i,j-1],'type':q[1],'sub':q[2].strip(' ()[]:'),'stem':parts[0].strip(),'alt':[p.strip() for p in parts[1:]],'ans':A})
        else: sec['blocks'].append({'lines':[i,j-1],'text':'Case/context: '+full[:200]})
        sec['lines'][1]=max(sec['lines'][1],j-1);i=j;continue
    # content block
    j=i+1
    if s.startswith('|'):
        while j<len(L) and L[j].startswith('|'):j+=1
        text=f"Table, {j-i-2} rows ({' | '.join(c.strip(' *') for c in s.strip('|').split('|'))}): "+', '.join(re.sub(r'[*$]','',L[k].strip('|').split('|')[0]).strip() for k in range(i+2,j))
    elif s.startswith('$$'):
        while not L[j-1].rstrip().endswith('$$') or (j-1==i and s.strip()=='$$'):j+=1
        text='Formula: '+' '.join(L[i:j])
    else:
        while j<len(L) and L[j].strip() and not re.match(r'^([-*] |\d+\. |\||#|\$\$|---)',L[j]) and not QS.match(L[j]):j+=1
        text=' '.join(x.strip() for x in L[i:j])
        if text.startswith('#'):text='Heading: '+text.lstrip('# ')
    sec['blocks'].append({'lines':[i,j-1],'text':re.sub(r'\s+',' ',text)[:260]});sec['lines'][1]=j-1;i=j
# join very short neighbouring blocks (bullets of one list) so the checklist stays usable
for m in mods:
    for s in m['sections']:
        out=[]
        for b in s['blocks']:
            p=out[-1] if out else None
            if p and (p['text'].startswith('Heading') or (len(p['text'])+len(b['text'])<230 and not b['text'].startswith(('Table','Formula','Case','Heading')) and not p['text'].startswith('Table'))) and not any(q['span'][0]>p['lines'][1] and q['span'][1]<b['lines'][0] for q in s['questions']):
                p['lines'][1]=b['lines'][1];p['text']+=' / '+b['text']
            else: out.append(b)
        s['blocks']=out
        for n,q in enumerate(s['questions'],1):q['id']=f"{s['id']}.q{n}"
secs={s['id']:s for m in mods for s in m['sections']};NQ={q['id']:q for s in secs.values() for q in s['questions']}
# ---------- bank ----------
bank={};passage={}
for f in sorted(glob.glob(ROOT+'CLA/*.json')+glob.glob(ROOT+'Exam/*.json')):
    r=os.path.relpath(f,ROOT)
    for b in json.load(open(f))['questions']:
        (passage if b.get('is_passage') else bank)[f"{r}#{b['question_id']}"]={**b,'file':r}
STOP=set('the a an of to in is are and or for which what following best that this by from on as it be with not most select all apply its their how does when who if at can was were has have'.split())
def tok(s):
    s=re.sub(r'<[^>]+>|[*_`$\\{}]',' ',str(s).lower());return [w[:-1] if len(w)>4 and w.endswith('s') else w for w in re.findall(r'[a-z0-9.]+',s) if w.strip('.') and w not in STOP]
def key_text(b):
    o=b.get('options') or {};return ' '.join(str(o.get(k,'')) for k in re.split(r'[^A-Za-z0-9]+',str(b.get('correct_option_label') or '')) if k) or str(b.get('explanation') or '')[:400]
df=Counter(w for q in NQ.values() for w in set(tok(q['stem']+' '+q['ans'])));N=len(NQ) or 1;idf=lambda w:math.log(1+N/(1+df[w]))
def sim(a,b):
    A,B=set(a),set(b);u=sum(map(idf,A&B));return u and 2*u/(sum(map(idf,A))+sum(map(idf,B)))
modof={q:int(q[1:q.index('.')]) for q in NQ};pre={k:([tok(x) for x in [q['stem'],*q['alt']]],tok(q['ans'])) for k,q in NQ.items()}
match={};cand={}
for k,b in bank.items():
    bt,ba=tok(b['question_text']),tok(key_text(b));sc=[]
    for q,(st,an) in pre.items():
        v=.62*max(sim(bt,x) for x in st)+.38*sim(ba,an);v*=1 if modof[q]==int(b.get('module') or 0) else .82;sc.append((round(v,3),q))
    sc.sort(reverse=True);cand[k]=sc[:3];match[k]=sc[0][1] if sc and (sc[0][0]>=.5 or (sc[0][0]>=.38 and sc[0][0]-sc[1][0]>.12)) else None
words=lambda a,b:sum(len(L[i].split()) for i in range(a,b+1))
if cmd=='draft':
    json.dump({'course':C,'modules':mods,'match':match,'cand':cand},open(HERE+'/draft.json','w'),indent=1,ensure_ascii=False)
    o=[f'# {C} outline','Per section: id, title, note lines, words of notes excluding questions, questions.','']
    inv=defaultdict(list);[inv[v].append(k) for k,v in match.items() if v]
    for m in mods:
        o.append(f"\n## Module {m['module']}: {m['title']}")
        for s in m['sections']:
            qw=sum(words(*q['span']) for q in s['questions']);o.append(f"- **{s['id']}** {s['title']} | lines {s['lines'][0]}-{s['lines'][1]} | {words(*s['lines'])-qw} words | {len(s['questions'])} questions"+(' | RECAP TABLE' if s['recap'] else ''))
    o.append('\n## Bank questions with no confident match (assign each in split.json "bank")')
    for k,v in match.items():
        if not v:b=bank[k];o.append(f"- `{k}` (module {b.get('module')}) {b['question_text'][:260]!r} KEY {b.get('correct_option_label')}: {key_text(b)[:160]!r}\n  - closest: "+' ; '.join(f"{q} {sc} [{NQ[q]['stem'][:90]} => {NQ[q]['ans'][:60]}]" for sc,q in cand[k]))
    o.append('\n## Weak automatic matches (look at each; fix wrong ones in split.json "bank")')
    for k,v in match.items():
        if v and cand[k][0][0]<.62:b=bank[k];o.append(f"- `{k}` -> {v} ({cand[k][0][0]}) BANK {b['question_text'][:150]!r} KEY {key_text(b)[:90]!r} | NOTES {NQ[v]['stem'][:120]!r} => {NQ[v]['ans'][:90]!r}")
    o.append('\n## Matched, but the bank key and the notes answer look different (check which is right)')
    for k,v in match.items():
        if v and sim(tok(key_text(bank[k])),pre[v][1])<.3:b=bank[k];o.append(f"- `{k}` -> {v} KEY {b.get('correct_option_label')} {key_text(b)[:110]!r} | NOTES => {NQ[v]['ans'][:130]!r}")
    o.append('\n## Notes questions with no bank question (shown without options)')
    o.append(', '.join(q for q in NQ if q not in inv) or 'none')
    open(HERE+'/OUTLINE.md','w').write('\n'.join(o));print(C,'sections',len(secs),'notes questions',len(NQ),'bank',len(bank),'unmatched',sum(v is None for v in match.values()),'weak',sum(1 for k,v in match.items() if v and cand[k][0][0]<.62),'notes-only',sum(q not in inv for q in NQ),'words',sum(words(*s['lines']) for s in secs.values()));sys.exit()
# ---------- build ----------
sp=json.load(open(HERE+'/split.json'));err=[];note=[]
for k,v in sp.get('bank',{}).items():
    if k not in bank: err.append(f'bank: no question {k}');continue
    match[k]=v
inv=defaultdict(list);extra=defaultdict(list)
for k,v in match.items():
    if v is None: err.append(f'bank question not assigned: {k}')
    elif v in NQ: inv[v].append(k)
    elif str(v).startswith('add:'): extra[v[4:]].append(k)
    elif str(v).startswith('skip:'): note.append(f'{k} left out: {v[5:]}')
    else: err.append(f'bank {k}: unknown target {v}')
order=lambda k:(0 if k.startswith('Exam') else 1,k)
def lab(k): return ('PYQ '+os.path.basename(k.split('#')[0])[:-5]) if k.startswith('Exam') else ('Practice' if 'Practice' in k or 'Mock' in k else 'CLA')
used=Counter();out=[];tids=set()
for m in mods:
    sm=next((x for x in sp['modules'] if x['module']==m['module']),None)
    if not sm: err.append(f"module {m['module']} missing");continue
    T=[]
    for n,t in enumerate(sm['topics'],1):
        tid=f"m{m['module']}-t{n:02d}";tids.add(tid);ss=[]
        for x in t['sections']:
            sid,_,rng=x.partition(':')
            if sid not in secs: err.append(f'{tid}: no section {sid}');continue
            a,b=(map(int,rng.split('-')) if rng else secs[sid]['lines']);ss.append((secs[sid],a,b));used.update(i for i in range(a,b+1) if not blank(L[i]))
        qs=[];bl=[]
        for s,a,b in ss:
            bl+=[{'text':x['text'],'lines':[x['lines']]} for x in s['blocks'] if a<=x['lines'][0]<=b];qs+=[q for q in s['questions'] if a<=q['line']<=b]
        Q=[]
        def add(q,ks):
            ks=sorted(ks,key=order);p=next((k for k in ks if len([v for v in (bank[k].get('options') or {}).values() if str(v).strip()])>1),ks[0] if ks else None)
            labs=list(dict.fromkeys(lab(k) for k in ([p]+ks if p else [])));b=bank.get(p) or {};ref=lambda k:{'file':bank[k]['file'],'question_id':bank[k]['question_id'],'label':lab(k)}
            key=sp.get('keys',{}).get(p,b.get('correct_option_label'));txt=(b.get('question_text') or q['stem'])
            Q.append({'id':f"{tid}-q{len(Q)+1:02d}",'src':q and q.get('id'),'type':'PYQ' if any(l.startswith('PYQ') for l in labs) else 'CLA' if 'CLA' in labs else 'Practice','label':' · '.join(labs) or {'Q':'Practice'}.get(q['type'],q['type']),'notes_line':q.get('line'),'notes_span':q.get('span'),'notes_stem':q.get('stem'),'notes_alt':q.get('alt') or [],'notes_answer_md':(q.get('ans') or '').replace('✓','').strip(),'bank':ref(p) if p else None,'also_bank':[ref(k) for k in ks if k!=p],'key':key,'needs_passage':b.get('passage_id'),'needs_image':re.findall(r'\((\S+?\.png)\)',str(b)) or None,'answer':key_text({**b,'correct_option_label':key}) if p else '','calculation':bool(re.search(r'\b(calculate|compute|find the|how many|what is the (value|expected|test))',txt,re.I) and re.search(r'\d',txt)),**({'note':f"Site key {b.get('correct_option_label')} is wrong, use {key}"} if p in sp.get('keys',{}) else {})})
        for q in qs:add(q,inv.pop(q['id'],[]))
        for k in extra.pop(tid,[]):add({'type':'CLA'},[k])
        w=sum(words(*c['lines'][0]) for c in bl);T.append({'id':tid,'order':n,'title':t['title'],'voice':('af_heart','am_michael')[(n-1)%2],'model':t.get('model','opus'),'visual':t.get('visual',''),'boundary':t.get('boundary',''),'recap':all(s['recap'] for s,_,_ in ss),'notes_lines':[[a,b] for _,a,b in ss],'concepts':bl,'questions':Q,'watch_out':t.get('watch_out',[]),'words':w})
        if not t.get('title') or t.get('model','opus') not in('opus','sonnet'):err.append(f'{tid}: title/model')
    out.append({'module':m['module'],'title':sm.get('title') or m['title'],'topics':T})
for s in secs.values():
    for i in range(s['lines'][0],s['lines'][1]+1):
        if not blank(L[i]) and used[i]!=1 and not re.match('#{2,3} ',L[i]):err.append(f"line {i} ({s['id']}) used {used[i]} times: {L[i][:60]}")
err+=[f'bank add: to unknown topic {k}' for k in extra]+[f'questions {k} in no topic' for k in inv if inv[k]]
json.dump({'course':C,'title':sp['title'],'pron':sp.get('pron',{}),'notes_file':ROOT+'SHORT_NOTES.md','bank_folder':ROOT,'modules':out,'problems':sp.get('problems',[])},open(HERE+'/plan.json','w'),indent=1,ensure_ascii=False)
tot=0;o=[f"# {sp['title']} ({C}): video plan",'']
for m in out:
    o+=[f"## Module {m['module']}: {m['title']}",'','| # | Topic | Voice | Agent | Note words | Questions |','|---|---|---|---|---|---|']+[f"| {t['id']} | {t['title']} | {'Female' if t['order']%2 else 'Male'} | {t['model']} | {t['words']} | {len(t['questions'])} |" for t in m['topics']]+['']
o+=['## Problems found','']+[f"- **{p['id']}** {p.get('where','')}: {p.get('problem','')} -> {p.get('handling','')}" for p in sp.get('problems',[])]
open(HERE+'/PLAN.md','w').write('\n'.join(o))
A=[t for m in out for t in m['topics']];print('\n'.join(err[:60]));print('\n'.join(note));print(('FAIL %d'%len(err)) if err else 'PASS',f"{len(A)} topics, {sum(len(t['questions']) for t in A)} question screens, opus {sum(t['model']=='opus' for t in A)} sonnet {sum(t['model']=='sonnet' for t in A)}; words max {max(t['words'] for t in A)}, questions max {max(len(t['questions']) for t in A)}");sys.exit(bool(err))
