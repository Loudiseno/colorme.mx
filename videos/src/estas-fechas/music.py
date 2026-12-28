import numpy as np,wave
sr=44100;D=31.2;N=int(sr*D);L=np.zeros(N+sr*4);R=L.copy();rng=np.random.default_rng(2)
def note(t,m,v,pan=0,d=3.2):
    t+=rng.uniform(0,.012);f=440*2**((m-69)/12);n=int(sr*d);x=np.arange(n)/sr
    y=sum(a*np.sin(2*np.pi*f*k*(1+.0003*k*k)*x)*np.exp(-x*(1.1+.75*k)*(f/300)**.35) for k,a in[(1,1),(2,.32),(3,.12),(4,.04)])
    y*=np.minimum(1,x/.012)*np.minimum(1,(d-x)/.3)*v;i=int(t*sr);y=y[:len(L)-i]
    L[i:i+len(y)]+=y*(1-pan)*.7;R[i:i+len(y)]+=y*(1+pan)*.7
b=31.2/38
ch=[(48,[60,64,67,71]),(45,[60,64,67,72]),(41,[60,65,69,72]),(43,[59,62,67,71]),(45,[60,64,69,72]),(41,[60,65,69,76])] 
mel=[(0,76),(2.5,74),(4,72),(6.5,71),(8,69),(10,72),(12,74),(14.5,71),(16,72),(17,76),(18.5,74),(20,72),(21,76),(22,79)]
for i,(r,c) in enumerate(ch[:5]+ch[1:4]+[(43,[59,62,65,71])]):
    t=i*4*b;note(t,r,.34,-.2,4);note(t,r-12,.16,-.2,4)
    for j,k in enumerate([0,1,2,3,2,1,2,1]):note(t+j*b/2,c[k],.15+.03*(j%4==0),.15*(j%3-1))
for j,m in enumerate([36,48,55,60,64,67,72]):note(36*b+j*.09,m,.22,.1*(j%3-1),4)
mel=mel[:-3]+[(20,76),(22.5,77),(24,76),(26,72),(28,74),(30.5,76),(32,74),(34,71),(36,72)]
for t,m in mel:note(t*b,m,.26,.12,3.5)
n=int(sr*2.2);x=np.arange(n)/sr
def rev(s):
    h=np.convolve(rng.normal(size=n)*np.exp(-x*2.6),np.ones(14)/14,'same');h/=np.sqrt((h**2).sum());M=2**21
    return s+.42*np.fft.irfft(np.fft.rfft(s,M)*np.fft.rfft(h,M),M)[:len(s)]
o=np.stack([rev(L),rev(R)],1)[:N];o[-int(sr*.9):]*=np.linspace(1,0,int(sr*.9))[:,None]**1.5
o*=.6/abs(o).max();w=wave.open('m.wav','wb');w.setparams((2,2,sr,0,'NONE',''));w.writeframes((o*32767).astype('<i2').tobytes())
