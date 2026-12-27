from PIL import Image,ImageFilter,ImageDraw
import numpy as np
P='/home/user/colorme.mx/public/'
for n,f in [('girl','columpio'),('heart','corazon'),('man','adolecente-hombre')]:
    a=Image.open(P+f+'.webp').convert('RGBA')
    if n=='man':
        k=a.width/690;d=ImageDraw.Draw(a)
        for r in [(30,370,190,520),(0,330,38,385),(186,500,232,548),(503,168,672,332),(425,280,480,332),(628,115,690,170)]:
            d.rectangle([v*k for v in r],fill=(0,0,0,0))
    x=np.asarray(a).astype(float);al=x[...,3]/255;g=np.clip(x[...,1]/245,0,1)
    ink=al*(1-g);col=al*g
    o=np.zeros(x.shape,'uint8');o[...,3]=ink*255;Image.fromarray(o).resize((1000,int(1000*a.height/a.width))).save(n+'_ink.png')
    c=Image.fromarray((col*255).astype('uint8')).filter(ImageFilter.MedianFilter(7)).filter(ImageFilter.MaxFilter(7))
    o[...,:3]=(0x9c,0xee,0xea);o[...,3]=np.asarray(c);Image.fromarray(o).resize((1000,int(1000*a.height/a.width))).save(n+'_col.png')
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
