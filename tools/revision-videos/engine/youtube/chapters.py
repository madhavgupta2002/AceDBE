# python3 chapters.py : writes "YouTube chapters/<video name>.txt" for every final video, from plan.json and each topic's timeline.json
import json,glob,os,math,re
os.chdir(os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','..','..'));os.makedirs('YouTube chapters',exist_ok=True)
ts=lambda s:(f"{s//3600}:{s%3600//60:02d}:{s%60:02d}" if s>=3600 else f"{s//60}:{s%60:02d}")
al=[];bad=0
for f in sorted(glob.glob('*/?????? M? *.mp4')+glob.glob('*/????? M? *.mp4')):
    b=os.path.basename(f)[:-4];c,m=re.match(r'(\w+) M(\d)',b).groups();M=next(x for x in json.load(open(f'Working/{c}/plan.json'))['modules'] if x['module']==int(m));o=0;L=[]
    for t in M['topics']:
        B=json.load(open(f"Working/{c}/{t['id']}/timeline.json"));L.append((int(o+.5) if o else 0,re.sub(r'[<>]','',t['title'])))
        q=next((x for x in B if x['id']=='q01'),None)
        if q:L.append((int(o+q['start']),'Questions: '+re.sub(r'^\d\.\d(-\d\.\d)? ','',t['title'])))
        o+=math.ceil(B[-1]['end']*24)/24
    if len(L)<3 or any(y[0]-x[0]<10 for x,y in zip(L,L[1:])) or L[0][0]: bad+=1;print('CHECK',b)
    s='\n'.join(f'{ts(a)} {n}' for a,n in L);open(f'YouTube chapters/{b}.txt','w').write('Chapters\n'+s+'\n');al.append(f'===== {b} =====\n\nChapters\n{s}\n')
open('YouTube chapters/_ALL CHAPTERS.txt','w').write('\n\n'.join(al));print(len(al),'bad',bad)
