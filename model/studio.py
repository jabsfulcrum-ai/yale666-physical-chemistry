"""Generate studio reflection panorama, roughness tiles and their design values from scratch."""
from pathlib import Path
from PIL import Image
import numpy as np, json
out=Path(__file__).resolve().parents[1]/'assets'/'maps'
out.mkdir(parents=True,exist_ok=True)
materials={
'Ivory':['E8E7E1',.045,.305,'satin',.28],
'Iron':['292A2C',.68,.43,'cast',.0],
'Brushed':['B9BEC1',.94,.265,'brush',.0],
'Chrome':['D3D6D8',.97,.159,'polish',.0],
'Black':['202124',.78,.3,'satin',.0],
'Rubber':['151517',0,.65,'cast',.0],
'Ceramic':['E6DFCC',.0,.77,'pore',.0],
'Glass':['D3DEE0',.03,.09,None,.48],
'Signal':['FF4F1F',.09,.285,'satin',.34],
'Bronze':['C08859',.84,.26,'brush',0],
'Steel':['596068',.9,.31,'brush',0],
'Liner':['83878B',.62,.365,'satin',0],
'Bore':['63594B',0,.78,'pore',0],
'Ink':['0C0D0F',.05,.5,None,0],
'Porcelain':['F6F3E9',.05,.37,None,.32],
'Pellet':['AA7856',.13,.64,'pore',0]}
(out/'alloys.json').write_text(json.dumps(materials,indent=1))
rng=np.random.default_rng(335231)
for tag in ['brush','cast','pore','polish','satin']:
 size=384
 a=rng.normal(size=(size,size))
 if tag in ('brush','polish'):
  a=sum(np.roll(a,n,1) for n in range(46))/6.8+rng.normal(size=(size,1))*.52
 else:
  a+=np.roll(a,1,0)*.28+np.roll(a,1,1)*.22
 if tag=='pore':
  small=(rng.random((size,size))>.977)*1.
  a+=sum(np.roll(np.roll(small,x,1),y,0)*1.8 for x,y in [(1,0),(0,1),(1,1),(0,0)])
 gain={'brush':19,'cast':18,'pore':25,'polish':6,'satin':6}[tag]
 Image.fromarray(np.clip(206+gain*a,68,254).astype(np.uint8)).save(out/(tag+'.png'),optimize=True)
# High dynamic range cyc studio. Rectangular scrims with feathered edges and narrow negative fill.
w,h=1024,512
u,v=np.meshgrid((np.arange(w)+.5)/w,(np.arange(h)+.5)/h)
lon=(u-.5)*2*np.pi;lat=(.5-v)*np.pi
x=np.cos(lon)*np.cos(lat);y=np.sin(lat);z=np.sin(lon)*np.cos(lat)
D=np.stack([x,y,z],axis=-1)
a=.125+.12*(y+1)+.4*np.exp(-((y+.75)*6)**2)
def rect(n,ww,hh,strength,soft=.05):
 n=np.array(n);n=n/np.linalg.norm(n);r=np.cross([0.,1.,0.],n);r/=np.linalg.norm(r);up=np.cross(n,r)
 t=np.maximum(1e-5,D@n)
 q=np.maximum(np.abs(D@r)/ww,np.abs(D@up)/hh)/t
 return np.clip((1+soft-q)/(2*soft),0,1)*strength
a+=rect((-.42,.8,.34),1.36,.54,3.8,.13)
a+=rect((.35,.57,-.96),1.5,.15,6.5)
a+=rect((-.85,.16,-.45),.105,1.22,7)
a+=rect((.8,.1,.64),.225,1.52,3.5)
a+=rect((.04,-.32,.86),1.34,.087,2.1)
a+=rect((-.49,.08,.84),.07,1.55,1.9)
a+=rect((.1,-.76,-.66),1.3,.32,.9)
a*=1-rect((.23,.02,.97),.13,1.2,.96)
a*=1-rect((-.9,-.28,.21),.3,1.35,.98)
c=a[...,None]*np.array([1.012,1.006,1.])
m,e=np.frexp(c.max(-1))
img=np.concatenate([c/np.exp2(e[...,None])*256,(e+128)[...,None]],axis=-1).astype('uint8')
with (out/'workshop.hdr').open('wb') as f:
 f.write(b'#?RADIANCE\nFORMAT=32-bit_rle_rgbe\n\n-Y 512 +X 1024\n')
 for row in img:
  f.write(bytes([2,2,w//256,w%256]))
  for ch in row.T:
   i=0
   while i<w:
    n=1
    while n<127 and i+n<w and ch[i+n]==ch[i]:n+=1
    if n>=3:f.write(bytes([128+n,ch[i]]));i+=n
    else:
     j=i+1
     while j<min(i+126,w) and not (j+2<w and ch[j]==ch[j+1]==ch[j+2]):j+=1
     f.write(bytes([j-i])+ch[i:j].tobytes());i=j
