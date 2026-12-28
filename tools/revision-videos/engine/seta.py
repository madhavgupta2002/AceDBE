# seta.py COURSE/topic beat "text before A" : says that lone A as a letter
import json,subprocess,sys,os
E=os.path.dirname(os.path.abspath(__file__));T,b,pre=sys.argv[1:4];p=f'{E}/../{T}/script.json';d=json.load(open(p))
s={x[1]:x[2] for x in json.loads(subprocess.run(['node',E+'/rv.mjs','spoken',T],capture_output=True,text=True).stdout)}[b]
assert pre+'A' in s,(s,);[x.update(tts=s.replace(pre+'A',pre+'eh',1)) for x in d if x['id']==b]
open(p,'w').write('[\n'+',\n'.join(json.dumps(x,ensure_ascii=False) for x in d)+'\n]\n')
