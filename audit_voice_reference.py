#!/usr/bin/env python3
"""Signal triage against the opening of F01-intro. Not speaker verification.
Requires Python 3, numpy, scipy and ffmpeg. Never infers gender or identity.
Usage: python audit_voice_reference.py --repo project --out voice-audit-20261226
"""
import argparse, csv, json, math, subprocess
from pathlib import Path
import numpy as np
from scipy import signal, fft

SR=8000
FRAME=400
HOP=320
NFFT=1024
LAGS=np.arange(20,115)
FILT=signal.butter(2,[70,3300],fs=SR,btype='bandpass',output='sos')
HANN=np.hanning(FRAME).astype(np.float32)
MEL=lambda h:2595*np.log10(1+h/700)
HZ=lambda m:700*(10**(m/2595)-1)
freq=np.fft.rfftfreq(NFFT,1/SR)
points=HZ(np.linspace(MEL(80),MEL(3500),26))
FB=np.stack([np.maximum(0,np.minimum((freq-a)/(b-a),(c-freq)/(c-b))) for a,b,c in zip(points,points[1:],points[2:])],axis=1).astype(np.float32)
FB/=np.maximum(FB.sum(axis=0),1e-8)

def get_signal(p, seconds=None):
    cmd=['ffmpeg','-v','error','-i',str(p)]
    if seconds:cmd+=['-t',str(seconds)]
    cmd+=['-vn','-ac','1','-ar',str(SR),'-f','f32le','-']
    a=np.frombuffer(subprocess.check_output(cmd),dtype=np.float32)
    return a, len(a)/SR

def extract(a):
    filtered=signal.sosfilt(FILT,a).astype(np.float32)
    if len(filtered)<FRAME:
        return np.empty(0),np.empty(0),np.empty((0,12))
    frames=np.lib.stride_tricks.sliding_window_view(filtered,FRAME)[::HOP]
    # Per-file RMS threshold for voiced frames, not a speaker feature.
    rms_est=np.sqrt(np.mean(frames[::5]**2,axis=1))
    threshold=max(.0015,np.percentile(rms_est,80)*.12)
    ts=[]; f0s=[]; mf=[]
    for off in range(0,len(frames),1500):
        v=frames[off:off+1500].copy()
        v-=v.mean(axis=1,keepdims=True)
        rms=np.sqrt(np.mean(v*v,axis=1))
        ac=fft.irfft(np.abs(fft.rfft(v,n=NFFT,axis=1))**2,axis=1)[:,:115]
        cs=np.c_[np.zeros(len(v)),np.cumsum(v*v,axis=1)]
        den=np.sqrt(np.maximum(0,cs[:,FRAME-LAGS]*(cs[:,FRAME:FRAME+1]-cs[:,LAGS])))+1e-12
        z=ac[:,LAGS]/den
        peaks=np.zeros_like(z,dtype=bool);peaks[:,1:-1]=(z[:,1:-1]>=z[:,:-2])&(z[:,1:-1]>z[:,2:])
        maxp=np.max(np.where(peaks,z,0),axis=1)
        good=peaks&(z>=np.maximum(.65,maxp[:,None]*.88))
        ok=good.any(axis=1)&(rms>threshold)
        # Earliest strong periodicity peak; susceptible to octave errors.
        lag=LAGS[np.argmax(good,axis=1)]
        if np.any(ok):
            v=v[ok]
            power=np.abs(fft.rfft(v*HANN,n=NFFT,axis=1))**2
            mel=power@FB
            coeff=fft.dct(np.log(np.maximum(mel,1e-12)),type=2,axis=1,norm='ortho')[:,1:13]
            f0s.append(SR/lag[ok]);mf.append(coeff)
            ts.append((off+np.flatnonzero(ok))*HOP/SR+FRAME/(2*SR))
    if not ts:return np.empty(0),np.empty(0),np.empty((0,12))
    return np.concatenate(ts),np.concatenate(f0s),np.concatenate(mf)

def summary(times,f0,mfcc,a,b,minimum=18):
    mask=(times>=a)&(times<b)
    if mask.sum()<minimum:return None
    fq=f0[mask]; ce=mfcc[mask]
    return dict(n=int(mask.sum()),f0=float(np.median(fq)),p10=float(np.percentile(fq,10)),p90=float(np.percentile(fq,90)),
                med=np.median(ce,axis=0),iqr=np.percentile(ce,75,axis=0)-np.percentile(ce,25,axis=0))

def cdist(a,b,scale):
    d=np.r_[ (a['med']-b['med'])/scale, .5*(a['iqr']-b['iqr'])/scale ]
    return float(np.sqrt(np.mean(d*d)))
def semitone(f,ref):return 12*math.log2(f/ref)
def tc(t):return '%d:%02d'%(t//60,t%60)

def main(repo,out):
    out.mkdir(parents=True,exist_ok=True)
    ref=repo/'audio'/'F01-introduction.mp3'
    x,dur=get_signal(ref,12)
    rt,rf,rm=extract(x)
    baseline=summary(rt,rf,rm,0,12)
    if baseline is None:raise ValueError('Insufficient voiced material in reference')
    rscale=np.maximum((np.percentile(rm,75,axis=0)-np.percentile(rm,25,axis=0))/1.349,.25)
    refwins=[]
    for a in range(8):
        s=summary(rt,rf,rm,a,a+5)
        if s:refwins.append((a,s))
    if len(refwins)<4:raise ValueError('Insufficient reference windows')
    refpitch=[s['f0'] for _,s in refwins]
    refdist=[cdist(s,baseline,rscale) for _,s in refwins]
    # Conservative internal triage thresholds; not calibrated for speaker identity.
    spec_cut=max(.45,1.5*max(refdist))
    pitch_low=min(semitone(f,baseline['f0']) for f in refpitch)-3.5
    pitch_high=max(semitone(f,baseline['f0']) for f in refpitch)+3.5
    data={'reference':str(ref.relative_to(repo)),'start_s':0,'end_s':12,'f0_median_hz':baseline['f0'],
          'f0_p10_hz':baseline['p10'],'f0_p90_hz':baseline['p90'],'voiced_frames':baseline['n'],
          'ref_window_f0_min':min(refpitch),'ref_window_f0_max':max(refpitch),
          'spectral_distance_ref_max':max(refdist),'spectral_threshold':spec_cut,
          'pitch_low_semitones':pitch_low,'pitch_high_semitones':pitch_high,
          'note':'Heuristic acoustic triage; unequal speakers, same speaker, gender and words cannot be inferred. First 12 s chosen as opening proxy, user validated the beginning but not exact 12 s. Overlapping ref windows not independent.',
          'reference_windows':[{'start_s':a,'end_s':a+5,'f0_median_hz':s['f0'],'spectral_distance':cdist(s,baseline,rscale),'voiced_frames':s['n']} for a,s in refwins]}
    print('REFERENCE',json.dumps(data,ensure_ascii=False),flush=True)
    windows=[];records=[]
    for path in sorted((repo/'audio').glob('*.mp3')):
        a,duration=get_signal(path); t,f,m=extract(a)
        file=path.name; allsum=summary(t,f,m,0,duration)
        ws=[]; prev=None
        for start in range(0,math.ceil(duration),5):
            end=min(start+5,duration)
            if end-start<2.5:continue
            s=summary(t,f,m,start,end)
            if s is None:
                row={'file':file,'start_s':start,'end_s':round(end,2),'voiced_frames':int(np.sum((t>=start)&(t<end))),'status':'unmeasurable','f0_median_hz':'','f0_p10_hz':'','f0_p90_hz':'','pitch_delta_st':'','spectral_distance':'','pitch_jump_st':'','pitch_flag':'','spectral_flag':'','jump_flag':''}
                ws.append(row);prev=None;continue
            pd=semitone(s['f0'],baseline['f0']);sd=cdist(s,baseline,rscale)
            jump=semitone(s['f0'],prev['f0']) if prev is not None else 0
            pf=(pd<pitch_low or pd>pitch_high);sf=sd>spec_cut;jf=abs(jump)>=5
            very=abs(pd)>=7
            # Two complementary acoustic signals OR especially large F0 shift.
            stat='priority' if (pf and sf) or very or (jf and (pf or sf)) else 'review' if pf or sf or jf else 'no_flag'
            row={'file':file,'start_s':start,'end_s':round(end,2),'voiced_frames':s['n'],'status':stat,'f0_median_hz':round(s['f0'],2),'f0_p10_hz':round(s['p10'],2),'f0_p90_hz':round(s['p90'],2),'pitch_delta_st':round(pd,2),'spectral_distance':round(sd,3),'pitch_jump_st':round(jump,2),'pitch_flag':int(pf),'spectral_flag':int(sf),'jump_flag':int(jf)}
            ws.append(row);prev=s
        windows.extend(ws)
        usable=[r for r in ws if r['status']!='unmeasurable']
        suspect=[r for r in usable if r['status']=='priority']
        review=[r for r in usable if r['status']=='review']
        rank=lambda r: abs(r['pitch_delta_st'])/7+r['spectral_distance']/spec_cut+abs(r['pitch_jump_st'])/5
        tops=sorted(suspect+review,key=rank,reverse=True)[:3]
        rec={'file':file,'duration_s':round(duration,2),'voiced_frames':0 if not allsum else allsum['n'],'f0_median_hz':round(allsum['f0'],2) if allsum else '', 'spectral_distance_global':round(cdist(allsum,baseline,rscale),3) if allsum else '',
             'windows_total':len(ws),'windows_measurable':len(usable),'windows_priority':len(suspect),'windows_review':len(review),'windows_no_flag':len(usable)-len(suspect)-len(review),'windows_unmeasurable':len(ws)-len(usable),
             'pitch_flags':sum(r['pitch_flag'] for r in usable),'spectral_flags':sum(r['spectral_flag'] for r in usable),'jump_flags':sum(r['jump_flag'] for r in usable),'priority_pct':round(100*len(suspect)/len(usable),1) if usable else '',
             'timecodes_top':'; '.join(f"{tc(r['start_s'])}–{tc(r['end_s'])} (F0 {r['f0_median_hz']:.0f} Hz, Δ {r['pitch_delta_st']:+.1f} demi-tons, spectre {r['spectral_distance']:.2f})" for r in tops),
             'verdict':'NON VALIDÉ — écoute comparative requise'}
        records.append(rec);print(file,rec['windows_priority'],rec['windows_review'],rec['windows_measurable'],rec['timecodes_top'],flush=True)
    for filename,rows in [('AUDIO_VOICE_REFERENCE_WINDOWS.csv',windows),('AUDIO_VOICE_REFERENCE_SUMMARY.csv',records)]:
        with (out/filename).open('w',newline='',encoding='utf-8') as f:
            w=csv.DictWriter(f,fieldnames=list(rows[0]),lineterminator='\n');w.writeheader();w.writerows(rows)
    data['totals']={'files':len(records),'total_windows':len(windows),'measurable':sum(r['windows_measurable'] for r in records),'priority':sum(r['windows_priority'] for r in records),'review':sum(r['windows_review'] for r in records),'no_flag':sum(r['windows_no_flag'] for r in records),'unmeasurable':sum(r['windows_unmeasurable'] for r in records),'files_with_priority':sum(r['windows_priority']>0 for r in records)}
    (out/'reference_metrics.json').write_text(json.dumps(data,ensure_ascii=False,indent=2)+'\n')
    print('TOTAL',data['totals'],flush=True)

if __name__=='__main__':
    a=argparse.ArgumentParser();a.add_argument('--repo',type=Path,required=True);a.add_argument('--out',type=Path,required=True);v=a.parse_args();main(v.repo,v.out)
