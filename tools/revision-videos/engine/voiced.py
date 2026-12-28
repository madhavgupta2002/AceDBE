# Shared voice service: keeps Kokoro loaded, takes jobs from /tmp/rv-voice (shortest first, older jobs gain priority). voiced.py [workers] [threads]
import os,sys,json,time,glob,multiprocessing as mp
Q='/tmp/rv-voice';W=int(sys.argv[1]) if len(sys.argv)>1 else 3;TH=int(sys.argv[2]) if len(sys.argv)>2 else 4
def work(n):
    import onnxruntime as rt,soundfile as sf
    from kokoro_onnx import Kokoro
    D=os.path.expanduser('~/models/kokoro/');o=rt.SessionOptions();o.intra_op_num_threads=TH;o.inter_op_num_threads=1;o.add_session_config_entry('session.intra_op.allow_spinning','0')
    k=Kokoro.from_session(rt.InferenceSession(D+'kokoro-v1.0.onnx',o,providers=['CPUExecutionProvider']),D+'voices-v1.0.bin')
    while True:
        open(Q+'/alive','w').close();c=[]
        for f in glob.glob(Q+'/*.json'):
            try:c.append((os.path.getsize(f)/1000-(time.time()-os.path.getmtime(f))/40,f))
            except OSError:pass
        got=None
        for _,f in sorted(c):
            try:os.rename(f,f[:-5]+'.work');got=f[:-5]+'.work';break
            except OSError:continue
        if not got:time.sleep(.4);continue
        t=time.time();a=0
        try:
            j=json.load(open(got));d=j['dir'];hf=d+'/hash.json';os.makedirs(d,exist_ok=True)
            for b in j['jobs']:
                s,sr=k.create(b['text'],voice=j['voice'],speed=1.0,lang='en-us');p=f"{d}/{b['id']}.wav";sf.write(p+'.tmp',s,sr,format='WAV',subtype='PCM_16');os.replace(p+'.tmp',p);a+=len(s)/sr
                h=json.load(open(hf)) if os.path.exists(hf) else {};h[b['id']]=b['h'];open(hf+'.t','w').write(json.dumps(h));os.replace(hf+'.t',hf);open(Q+'/alive','w').close()
            print(time.strftime('%H:%M:%S'),n,os.path.basename(got)[:-5],f"{a/60:.1f} min audio in {time.time()-t:.0f}s",flush=True)
        except Exception as e:print('ERR',got,e,flush=True);open(got[:-5]+'.err','w').write(str(e))
        os.remove(got)
if __name__=='__main__':
    os.makedirs(Q,exist_ok=True);[os.rename(f,f[:-5]+'.json') for f in glob.glob(Q+'/*.work')]
    P=[mp.Process(target=work,args=(i,)) for i in range(W)];[p.start() for p in P];[p.join() for p in P]
