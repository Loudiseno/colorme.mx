# Pieza original: marimba + colchón cálido; cambia a mayor en "Pero también hubo pequeños momentos"
import numpy as np,wave
sr=44100;D=56.1;N=int(sr*D);L=np.zeros(N+sr*4);R=L.copy();rng=np.random.default_rng(11);b=D/84;f_=lambda m:440*2**((m-69)/12)
def add(t,y,p):
    i=max(0,int(t*sr));y=y[:len(L)-i];L[i:i+len(y)]+=y*(1-p)*.7;R[i:i+len(y)]+=y*(1+p)*.7
def mar(t,m,v,p=0):
    d=1.9;x=np.arange(int(sr*d))/sr;f=f_(m);y=(np.sin(2*np.pi*f*x)*np.exp(-x*3.2*(f/300)**.4)+.22*np.sin(2*np.pi*f*3.93*x)*np.exp(-x*14)+.07*np.sin(2*np.pi*f*9.2*x)*np.exp(-x*34))
    add(t+rng.uniform(0,.01),y*np.minimum(1,x/.004)*np.minimum(1,(d-x)/.2)*v,p)
def pad(t,m,v,d,p):
    x=np.arange(int(sr*d))/sr;f=f_(m);y=sum(a*np.sin(2*np.pi*f*k*x*(1+e)+q) for k,a,e,q in[(1,1,0,0),(1,.7,.0018,1),(2,.22,0,2),(3,.07,.001,.5)]);add(t,y*np.minimum(1,x/.7)*np.minimum(1,(d-x)/.9)*v,p)
def bajo(t,m,v):
    d=1.5;x=np.arange(int(sr*d))/sr;f=f_(m);add(t,(np.sin(2*np.pi*f*x)+.3*np.sin(4*np.pi*f*x))*np.exp(-x*1.9)*np.minimum(1,x/.012)*np.minimum(1,(d-x)/.2)*v,0)
def sh(t,v,p):
    n=int(sr*.09);x=np.arange(n)/sr;z=np.diff(rng.normal(size=n+1));add(t,z*np.exp(-x*55)*np.minimum(1,x/.008)*v,p)
C={'Bm':(35,[59,62,66,69]),'G':(43,[59,62,67,71]),'D':(38,[57,62,66,69]),'A':(45,[57,61,64,69]),'Em':(40,[59,64,67,71]),'F#':(42,[57,61,66,69])}
seq=['Bm','G','D','A','Bm','G','Em','F#','A','D','A','Bm','G','D','G','Em','A','G','A','D','D']
for i,q in enumerate(seq):
    r,c=C[q];t=i*4*b;br=i>=9
    for k in c[:3]:pad(t-.2,k-(0 if br else 0),.05,4*b+1,.25*(k%3-1))
    bajo(t,r,.3);
    if i<20:bajo(t+2.5*b,r+(7 if br else 0),.17)
    if i<20:
        for j,k in enumerate([0,2,1,3,0,2,3,1] if br else [0,1,2,3,2,1]):mar(t+(j*b/2 if br else j*b*2/3),c[k]+(12 if br and j%4==3 else 0),.15+.05*(j%4==0),.35*(j%3-1))
    if br and i<19:
        for j in range(8):sh(t+j*b/2,.05+.035*(j%2),.3*(j%2)-.1)
M=[(1,74),(2.5,73),(4,71),(6.5,74),(8,78),(10,76),(12,73),(16,74),(18,71),(20,74),(22.5,79),(24,78),(26,76),(28,73),(32,76),(34,73),(36,78),(37,78),(38,81),(39.5,78),(40,76),(42,73),(43,76),(44,78),(46,74),(48,79),(49.5,78),(50,74),(52,78),(54,81),(56,83),(57.5,81),(58,79),(60,79),(62,76),(64,81),(65.5,79),(66,76),(68,79),(70,83),(71,81),(72,81),(74,85),(76,86),(77,81),(78,78),(79,74)]
for t,m in M:mar(t*b,m,.3,.1);mar(t*b,m-12,.09,-.1)
for j,m in enumerate([50,57,62,66,69,74,78,86]):mar(80*b+j*.09,m,.24,.1*(j%3-1))
n=int(sr*1.8);x=np.arange(n)/sr
def rev(s):
    h=np.convolve(rng.normal(size=n)*np.exp(-x*3.2),np.ones(10)/10,'same');h/=np.sqrt((h**2).sum());Z=2**22;return s+.3*np.fft.irfft(np.fft.rfft(s,Z)*np.fft.rfft(h,Z),Z)[:len(s)]
o=np.stack([rev(L),rev(R)],1)[:N];o[-int(sr*1.1):]*=np.linspace(1,0,int(sr*1.1))[:,None]**1.4;o*=.7/abs(o).max()
w=wave.open('m.wav','wb');w.setparams((2,2,sr,0,'NONE',''));w.writeframes((o*32767).astype('<i2').tobytes())
