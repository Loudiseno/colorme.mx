import numpy as np,wave
sr=44100;D=52.6;N=int(sr*D);L=np.zeros(N+sr*4);R=L.copy();rng=np.random.default_rng(5)
def note(t,m,v,pan=0,d=3.2):
    t+=rng.uniform(0,.012);f=440*2**((m-69)/12);n=int(sr*d);x=np.arange(n)/sr
    y=sum(a*np.sin(2*np.pi*f*k*(1+.0003*k*k)*x)*np.exp(-x*(1.1+.75*k)*(f/300)**.35) for k,a in[(1,1),(2,.32),(3,.12),(4,.04)])
    y*=np.minimum(1,x/.012)*np.minimum(1,(d-x)/.3)*v;i=int(t*sr);y=y[:len(L)-i]
    L[i:i+len(y)]+=y*(1-pan)*.7;R[i:i+len(y)]+=y*(1+pan)*.7
b=52.6/63
P={'F':(41,[57,60,65,69]),'C':(48,[55,60,64,67]),'D':(38,[57,62,65,69]),'B':(46,[58,62,65,70]),'A':(45,[57,60,64,69]),'G':(43,[58,62,67,70]),'S':(48,[55,60,65,67])}
for i,q in enumerate('FCDBFABSDBFABS'):
    r,c=P[q];t=i*4*b;note(t,r,.32,-.2,4);note(t+2*b,r+12,.12,-.2,3)
    for j,k in enumerate([0,2,1,3,2,1,3,2]):note(t+j*b/2,c[k]+(12 if i>4 and j%4==3 else 0),.14+.03*(j%4==0),.15*(j%3-1))
for j,m in enumerate([29,41,53,57,60,65,69,77]):note(56*b+j*.1,m,.2,.1*(j%3-1),4.5)
for t,m in[(0,72),(1.5,69),(3,70),(4,67),(7,69),(8,65),(9.5,67),(11,69),(12,70),(14,65),(16,72),(17.5,77),(19,76),(20,72),(22.5,69),(24,70),(25.5,74),(27,72),(28,72),(30,67),(32,74),(33.5,77),(35,74),(36,70),(38,69),(40,72),(41.5,69),(43,77),(44,76),(46,72),(48,74),(49.5,70),(51,69),(52,67),(54,65)]:note(t*b,m,.26,.12,3.6)
n=int(sr*2.2);x=np.arange(n)/sr
def rev(s):
    h=np.convolve(rng.normal(size=n)*np.exp(-x*2.6),np.ones(14)/14,'same');h/=np.sqrt((h**2).sum());M=2**22
    return s+.42*np.fft.irfft(np.fft.rfft(s,M)*np.fft.rfft(h,M),M)[:len(s)]
o=np.stack([rev(L),rev(R)],1)[:N];o[-int(sr*.9):]*=np.linspace(1,0,int(sr*.9))[:,None]**1.5
o*=.6/abs(o).max();w=wave.open('m.wav','wb');w.setparams((2,2,sr,0,'NONE',''));w.writeframes((o*32767).astype('<i2').tobytes())
