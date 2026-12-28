import re,glob,os,textwrap
from concurrent.futures import ThreadPoolExecutor
D='/tmp/srtsrv/files/'
t=lambda s:sum(float(x)*y for x,y in zip(s.replace(',','.').split(':'),(3600,60,1)))
def fm(x):
    m=round(x*1000); return f'{m//3600000:02}:{m//60000%60:02}:{m//1000%60:02},{m%1000:03}'
fit=lambda s:len(textwrap.wrap(s,42,break_long_words=False,break_on_hyphens=False))<=2
def cut(s):
    if fit(s): return [s]
    w=s.split(' '); best=None
    for i in range(1,len(w)):
        a,b=' '.join(w[:i]),' '.join(w[i:])
        e=w[i-1][-1]; pen=0 if e in '.?!' else 12 if e in ',;:' else 40
        if e=='.' and len(w[i-1])<=2: pen=40
        sc=abs(len(a)-len(b))*.6+pen+(60 if min(len(a),len(b))<18 else 0)
        if best is None or sc<best[0]: best=(sc,a,b)
    return cut(best[1])+cut(best[2])
def go(p):
    out=[];src=[]
    for blk in re.split(r'\n\s*\n',open(p,encoding='utf-8').read().strip()):
        L=blk.split('\n'); a,b=map(t,L[1].split(' --> ')); s=' '.join(' '.join(L[2:]).split()); src.append(s)
        ps=cut(s); wt=[len(x)+(8 if x[-1] in '.?!' else 3 if x[-1] in ',;:' else 0) for x in ps]; T=sum(wt); c=a
        for x,k in zip(ps,wt):
            e=c+(b-a)*k/T; out.append((c,e,x)); c=e
    assert ' '.join(x for *_,x in out)==' '.join(src)
    n=os.path.basename(p)
    open(D+n,'w',encoding='utf-8').write('\n'.join(f'{i}\n{fm(a)} --> {fm(b)}\n'+'\n'.join(textwrap.wrap(x,42,break_long_words=False,break_on_hyphens=False))+'\n' for i,(a,b,x) in enumerate(out,1)))
    d=[b-a for a,b,_ in out]
    return n,len(out),round(min(d),2),round(max(d),2)
R=[go(p) for p in sorted(glob.glob(D+'*.srt'))]
print(len(R),'cues',sum(r[1] for r in R),'min',min(r[2] for r in R),'max',max(r[3] for r in R))
