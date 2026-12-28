# auto.py COURSE... : renders and joins each module once all its topics pass the check and have been quiet for 8 minutes. Re-renders topics edited later.
import json,os,subprocess as sp,sys,time,glob
from concurrent.futures import ThreadPoolExecutor
os.chdir(os.path.join(os.path.dirname(os.path.abspath(__file__)),'..'));mt=lambda p:os.path.getmtime(p) if os.path.exists(p) else 0
src=lambda t:max(mt(f'{t}/script.json'),mt(f'{t}/index.html'));log=lambda *a:print(time.strftime('%H:%M'),*a,flush=True)
run=lambda *a:sp.run(['nice','-n','5','node','engine/rv.mjs',*a],capture_output=True,text=True)
mods=[(c,m['module'],[f"{c}/{t['id']}" for t in m['topics']]) for c in sys.argv[1:] for m in json.load(open(c+'/plan.json'))['modules']];done={}
for c,m,ts in mods:
    f=glob.glob(f'{c}/{c} Module {m} - *.mp4');n=max(src(t) for t in ts)
    if f and mt(f[0])>n: done[(c,m)]=n
while True:
    left=0
    for c,m,ts in mods:
        k=(c,m);new=max(src(t) for t in ts)
        if done.get(k)==new: continue
        left+=1
        if any(not os.path.exists(t+'/timeline.json') for t in ts) or time.time()-new<480: continue
        bad=[]
        for t in ts:
            r=run('check',t)
            if 'PASS' not in r.stdout: bad.append((t,r.stdout.strip().split('\n')[-2:]))
        if bad: log('not passing',bad);continue
        def rend(t):
            for _ in range(2):
                r=run('render',t)
                if r.returncode==0:log(r.stdout.strip());return True
            log('RENDER FAIL',t,r.stdout[-300:],r.stderr[-300:]);return False
        # a changed length moves the progress bar of the whole module, so render all of it
        with ThreadPoolExecutor(3) as ex: ok=all(list(ex.map(rend,ts)))
        r=run('join',f'{c}/{m}') if ok else None
        if ok and r.returncode==0: done[k]=new;log('JOINED',r.stdout.strip())
        else: log('JOIN FAIL',c,m,r and r.stderr[-300:])
    if not left: log('ALL DONE');break
    time.sleep(45)
