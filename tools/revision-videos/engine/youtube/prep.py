import re,glob,os,subprocess,shutil
from concurrent.futures import ThreadPoolExecutor
R=os.path.expanduser('~/Desktop/Module Revision Videos')
mp={}
for p in glob.glob(R+'/*/*.mp4'):
    m=re.match(r'(\w+) M(\d+) ',os.path.basename(p))
    if m: mp[m[1]+'-M'+m[2]]=p
sr={}
for p in glob.glob(R+'/Working/*41x/*.srt')+glob.glob(R+'/Working/*42x/*.srt'):
    m=re.match(r'(\w+) Module (\d+) ',os.path.basename(p))
    if m: sr[m[1]+'-M'+m[2]]=p
t=lambda s:sum(float(x)*y for x,y in zip(s.replace(',','.').split(':'),(3600,60,1)))
def f(k):
    d=float(subprocess.run(['ffprobe','-v','error','-show_entries','format=duration','-of','csv=p=0',mp[k]],capture_output=True,text=True).stdout)
    s=open(sr[k],encoding='utf-8').read()
    c=[(t(a),t(b)) for a,b in re.findall(r'(\d+:\d\d:\d\d,\d{3}) --> (\d+:\d\d:\d\d,\d{3})',s)]
    bad=sum(b<=a for a,b in c); ov=sum(c[i+1][0]<c[i][1]-.001 for i in range(len(c)-1))
    ln=max(len(l) for l in s.splitlines())
    shutil.copy(sr[k],f'/tmp/srtsrv/files/{k}.srt')
    return f'{k} dur {d:.0f} cues {len(c)} first {c[0][0]:.1f} last {c[-1][1]:.0f} gap {d-c[-1][1]:.1f} bad {bad} overlap {ov} maxline {ln} kb {len(s)//1024}'
print(len(mp),len(sr),set(mp)^set(sr))
with ThreadPoolExecutor(8) as e: print(*e.map(f,sorted(mp)),sep='\n')
