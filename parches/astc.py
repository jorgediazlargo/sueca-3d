#!/usr/bin/env python3
"""python3 parches/astc.py <carpeta de la web> <carpeta tex de la fuente>  →  m/*.astc.bin y parches/astc.json
Fotos de los materiales del móvil en ASTC, el formato que la gráfica del teléfono lee sin descomprimir: ocupan en memoria entre 4 y 16 veces menos
que un JPG, que se descomprime entero al subirlo. Para cada foto se elige el bloque más grande (8x8, 6x6, 5x5, 4x4) que se parece al original
al menos tanto como el JPG que ya había en m/. La que no lo consigue ni con 4x4 se queda en JPG.
Repetir cuando cambie algún JPG de m/ y después pasar parches/carga-unica.py. Necesita: pip install astc-encoder-py numpy pillow"""
import sys,os,re,json,zlib,glob,hashlib
from concurrent.futures import ProcessPoolExecutor
import numpy as np
from PIL import Image
import astc_encoder as A
W,TEX=sys.argv[1],sys.argv[2]
RGBA=A.ASTCSwizzle.from_str('RGBA')
lineal=lambda f:bool(re.search(r'_(n|nh|r)-',f))                     # normales, alturas y rugosidad: datos, no color
def ctx(b,lin):return A.ASTCContext(A.ASTCConfig(A.ASTCProfile.LDR if lin else A.ASTCProfile.LDR_SRGB,b,b,1,90))
def mete(c,a):h,w=a.shape[:2];return c.compress(A.ASTCImage(A.ASTCType.U8,w,h,1,a.tobytes()),RGBA)
def saca(c,d,w,h):o=A.ASTCImage(A.ASTCType.U8,w,h,1);c.decompress(d,o,RGBA);return np.frombuffer(o.data,np.uint8).reshape(h,w,4)[...,:3]
def psnr(a,b):return 10*np.log10(65025/max(1e-6,((a.astype(np.float32)-b)**2).mean()))
def niveles(a,lin):                                                   # como generateMipmap: media de áreas, el color en luz lineal
    f=a.astype(np.float32)/255;f=f if lin else np.where(f<=.04045,f/12.92,((f+.055)/1.055)**2.4);h,w=a.shape[:2];L=[a];k=0
    while max(w>>k,h>>k)>1:
        k+=1;n=(max(1,w>>k),max(1,h>>k));g=np.stack([np.asarray(Image.fromarray(f[...,c]).resize(n,Image.BOX)) for c in range(3)],-1)
        if not lin:g=np.where(g<=.0031308,g*12.92,1.055*np.maximum(g,0)**(1/2.4)-.055)
        L.append((np.clip(g,0,1)*255+.5).astype(np.uint8))
    return L
def una(f):
    n=re.sub(r'-[A-Z0-9]{8}\.jpg$','.jpg',f);jpg=np.asarray(Image.open(f'{W}/m/{f}').convert('RGB'));h,w=jpg.shape[:2];o=f'{TEX}/{n}';ref=jpg;minimo=40.;origen='jpg'
    if os.path.exists(o):
        q=Image.open(o).convert('RGB');q=q if q.size==(w,h) else q.resize((w,h),Image.LANCZOS);q=np.asarray(q);p=psnr(q,jpg)
        # si en m/ hay otra versión de la foto, la fuente no vale
        if p>24:ref,minimo,origen=q,min(p,46.),'fuente'
    a=np.dstack([ref[::-1],np.full((h,w),255,np.uint8)]).copy();lin=lineal(f)   # del revés: las comprimidas no admiten flipY
    for b in(8,6,5,4):
        c=ctx(b,lin);d=mete(c,a);p=psnr(a[...,:3],saca(c,d,w,h))
        if p>=minimo-.05:break
    else:return f,None,(origen,round(minimo,1),round(p,1))
    z=zlib.compress(b''.join([d]+[mete(c,np.dstack([x,np.full(x.shape[:2],255,np.uint8)]).copy()) for x in niveles(a[...,:3],lin)[1:]]),9)
    g=f'{n[:-4]}-{hashlib.md5(z).hexdigest()[:8].upper()}.astc.bin';open(f'{W}/m/{g}','wb').write(z);return f,[g,w,h,b],(origen,round(minimo,1),round(p,1))
if __name__=='__main__':
    for f in glob.glob(f'{W}/m/*.astc.bin'):os.remove(f)
    F=sorted(os.path.basename(f) for f in glob.glob(f'{W}/m/*.jpg'));R={}
    with ProcessPoolExecutor() as e:
        for f,r,q in e.map(una,F):
            print(f,r and f'{r[3]}x{r[3]}',*q)
            if r:R[f]=r
    json.dump(R,open(f'{W}/parches/astc.json','w'),separators=(',',':'))
    t=sum(4*w*h*4/3 for _,w,h,_ in R.values());c=sum(16*np.ceil(w/b)*np.ceil(h/b)*4/3 for _,w,h,b in R.values())
    print(len(R),'de',len(F),'fotos; en la gráfica',round(t/1e6),'MB ->',round(c/1e6),'MB; ficheros',round(sum(os.path.getsize(f'{W}/m/{r[0]}') for r in R.values())/1e6,1),'MB')
