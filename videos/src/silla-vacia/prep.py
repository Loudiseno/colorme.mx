from PIL import Image,ImageFilter,ImageDraw
import numpy as np
P='/home/user/colorme.mx/public/'
l=Image.open(P+'logo-colorme-negro.png');l.crop(l.getbbox()).save('logo.png')
# grain tiles
rng=np.random.default_rng(4);N=1024
def nz(sx,sy,ang=0):
    fx=np.fft.fftfreq(N)[None];fy=np.fft.fftfreq(N)[:,None];c,s=np.cos(ang),np.sin(ang)
    u=fx*c+fy*s;v=-fx*s+fy*c
    z=np.fft.ifft2(np.fft.fft2(rng.normal(size=(N,N)))*np.exp(-2*np.pi**2*((u*sx)**2+(v*sy)**2))).real
    return z/z.std()
def tile(name,th,streak,tooth,soft):
    z=streak*nz(45,2.6,-1.0)+tooth*nz(1.3,1.3)+.35*nz(30,30)
    a=np.clip((z-th)/soft+.5,0,1) # removed amount
    o=np.zeros((N,N,4),'uint8');o[...,3]=a*255;Image.fromarray(o).save(name)
tile('gcol.png',.95,.9,.75,.9)
tile('gink.png',1.75,.45,.9,.6)
