# uv run --with kokoro-onnx python engine/scan.py COURSE : lone letter A that the voice would read as "uh"
import json,re,subprocess,sys,os
from kokoro_onnx.tokenizer import Tokenizer
k=Tokenizer();C=sys.argv[1];E=os.path.dirname(os.path.abspath(__file__));P=json.load(open(f'{E}/../{C}/plan.json'))
for m in P['modules']:
    for t in m['topics']:
        for T,b,s in json.loads(subprocess.run(['node',E+'/rv.mjs','spoken',f"{C}/{t['id']}"],capture_output=True,text=True).stdout or '[]'):
            for x in re.finditer(r"\bA\b(?!')",s):
                after=s[x.end():x.end()+30]
                # article at a sentence start followed by an ordinary lower-case word is fine
                if re.match(r" (?!(?:and|or|is|has|to|was|with|then|versus|gives|takes|gets|wins|scores|beats|in|on|for|from|plus|minus|equals|times)\b)[a-z0-9]",after) and re.search(r'(?:^|[.?!:"]\s*)$',s[:x.start()]):continue
                p=k.phonemize(re.sub(r'\b[Aa]\b','the',s[:x.start()])+'A'+re.sub(r'\b[Aa]\b','the',s[x.end():]),'en-us')
                if re.search(r'(?:^|\s)[ɐə](?=[\s,.]|$)',p):print(T,b,'|',s[max(0,x.start()-40):x.end()+35])
