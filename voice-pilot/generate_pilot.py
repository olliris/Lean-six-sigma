import hashlib, importlib.metadata, json, pathlib, subprocess, wave, array, math, sys
from piper_tts import PiperVoice, SynthesisConfig

BASE=pathlib.Path(__file__).parent
CFG=json.loads((BASE/'pilot_config.json').read_text())
models=BASE/'model'; models.mkdir(exist_ok=True)
out=BASE/'result'; out.mkdir(exist_ok=True)
def digest(p):
    return hashlib.sha256(pathlib.Path(p).read_bytes()).hexdigest()
def download(url,p):
    subprocess.run(['curl','-fL','--retry','2','--max-time','180','-o',str(p),url],check=True)
model=models/(CFG['voice_id']+'.onnx'); config=models/(CFG['voice_id']+'.onnx.json')
download(CFG['model_url'],model); download(CFG['config_url'],config)
if digest(model)!=CFG['model_sha256']:
    raise SystemExit('Model SHA-256 differs; stop instead of switching voice')
c=json.loads(config.read_text())
assert c['num_speakers']==CFG['required_num_speakers']==1
assert c['espeak']['voice']=='fr'
assert importlib.metadata.version('piper-tts')==CFG['engine_version']
voice=PiperVoice.load(model,config_path=config,use_cuda=False)
assert voice.config.num_speakers==1
syn=SynthesisConfig(length_scale=CFG['length_scale'],noise_scale=CFG['noise_scale'],noise_w_scale=CFG['noise_w_scale'],volume=CFG['volume'],sentence_silence=CFG['sentence_silence'])
parts=[
("Bienvenue dans ce test de narration. Nous allons apprendre à mesurer un processus, en utilisant un exemple de maintenance. Imagine un atelier qui reçoit vingt équipements à contrôler. Trois demandent une intervention supplémentaire.",0.7),
("Quel est le pourcentage d'équipements qui demandent cette intervention ? Prends quelques secondes pour réfléchir.",3.5),
("Divise trois par vingt. Tu obtiens zéro virgule quinze. Multiplie le résultat par cent. Cela représente quinze pour cent. Retenons une idée importante : le pourcentage permet de comparer des groupes de tailles différentes. Mais il faut toujours préciser ce que nous avons compté.",0.5)
]
def render(text,p):
    with wave.open(str(p),'wb') as f:voice.synthesize_wav(text,f,syn_config=syn)
def measure(p):
    with wave.open(str(p),'rb') as f:
        rate=f.getframerate();n=f.getnframes();data=f.readframes(n)
        assert f.getnchannels()==1 and f.getsampwidth()==2 and n>0
    a=array.array('h');a.frombytes(data)
    if sys.byteorder!='little':a.byteswap()
    peak=max(abs(x) for x in a)
    rms=math.sqrt(sum(x*x for x in a)/len(a))
    assert peak<32767 and rms>50 and n/rate>0.5,(p,peak,rms)
    return rate,data,{'duration_s':round(n/rate,3),'peak':peak,'rms':round(rms,1),'sha256':digest(p)}
results=[];blocks=[];rate=0
for i,(text,pause) in enumerate(parts):
    p=out/f'part-{i+1}.wav';render(text,p);rate2,d,m=measure(p)
    assert rate in (0,rate2);rate=rate2;blocks.extend([d,b'\0\0'*round(rate*pause)])
    results.append(m)
w=out/'pilot-piper-tom.wav'
with wave.open(str(w),'wb') as f:
    f.setnchannels(1);f.setsampwidth(2);f.setframerate(rate)
    f.writeframes(b''.join(blocks))
_,_,qm=measure(w)
# Independent takes of the same words: reproducibility check, not a biometric guarantee.
test_text="Voici une phrase de contrôle pour vérifier la constance du moteur de narration."
temps=[]
for i in [1,2]:
    q=out/f'check-{i}.wav';render(test_text,q);_,d,m=measure(q);temps.append((hashlib.sha256(d).hexdigest(),m))
mp3=out/'pilot-piper-tom.mp3'
subprocess.run(['ffmpeg','-v','error','-y','-i',str(w),'-ar','24000','-ac','1','-c:a','libmp3lame','-b:a','64k',str(mp3)],check=True)
subprocess.run(['ffmpeg','-v','error','-i',str(mp3),'-f','null','-'],check=True)
duration=float(subprocess.check_output(['ffprobe','-v','error','-show_entries','format=duration','-of','csv=p=0',str(mp3)],text=True))
assert abs(duration-qm['duration_s'])<.2
report={'candidate':CFG,'model_config_sha256':digest(config),'speaker_count':voice.config.num_speakers,'sample_rate':rate,'parts':results,'merged_wav':qm,'mp3_duration_s':duration,'mp3_sha256':digest(mp3),'repeat_identical_pcm':temps[0][0]==temps[1][0],'repeated_pcm_sha256':[x[0] for x in temps],'dependencies':subprocess.check_output([sys.executable,'-m','pip','freeze'],text=True).splitlines(),'validation':'technical_only; user listening approval required'}
(out/'qualification.json').write_text(json.dumps(report,indent=2,ensure_ascii=False)+'\n')
(out/'pilot_script.txt').write_text('\n\n'.join(x[0] for x in parts)+'\n')
print(json.dumps({k:v for k,v in report.items() if k!='dependencies'},ensure_ascii=False,indent=2))
