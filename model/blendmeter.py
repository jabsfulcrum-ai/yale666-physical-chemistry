"""§4.6 Thermostated equilibrium drum and independent phase samplers."""
from pathlib import Path
src=Path(__file__).with_name('liquid_instruments.py')
exec(compile(src.read_text(),str(src),'exec'))
kind='blendmeter'
travel=(3.2,0,0)
labels=['Isothermal','Sampling','Composition','Half','Pressure','Pure B','Rewind']
def law(t):
 u=progress(t);p=40+40*u;y=80*u/p
 assert abs(p*y-80*u)+abs(p*(1-y)-40*(1-u))<1e-6
 return u,y,p
plinth(8.84,-1.94,2.43,'V L E    /    04.06',3.5)
group=collection('02 • Isothermal two-phase drum')
X=-2.18
for j in (-1,1):
 box('Mount',(X+j*.96,-1.58,0),(.36,.737,1.17),'Iron',.051)
 ring('Clamp',(X+j*.96,-1.69,.625),.098,.085,'Brushed',n=6)
for r,z,b,mat,inside in [(1.72,-.78,.132,'Black',0),(1.65,-.655,.163,'Brushed',0),(1.66,-.04,1.15,'Iron',1.38),(1.781,.526,.16,'Chrome',1.354),(1.704,.643,.113,'Steel',1.375),(1.46,.707,.093,'Black',1.324),(1.378,.637,.022,'Glass',0)]:
 ring('Clamp flange',(X,.055,z),r,b,mat,inner=inside,n=128,edge=.017)
for j in range(18):
 a=j*pi/9;x=X+1.576*sin(a);y=.055+1.576*cos(a)
 ring('Cap nut',(x,y,.731),.09,.102,'Brushed',n=6)
 screw(x,y,.775,r=.047)
for z in (-.444,-.263,-.082,.099,.28):
 ring('Thermal jacket',(X,.055,z),1.718,.089,'Bronze',inner=1.65,n=96)
for h in [-1,1]:
 ring('Chamber cap',(X,.055+1.77*h,0),.17,.171,'Steel','y',n=6)
 pipe('Sampling capillary',[(X+1.25,.055+h*.947,-.27),(X+1.661,.055+h*1.42,-.27),(.615,.055+h*1.42,-.27)],.068,'Bronze')
ring('Valve',(X,2.018,0),.075,.305,'Chrome','y')
ring('Regulator',(X,2.157,0),.312,.076,'Black','y')
ring('Index cap',(X,2.21,0),.136,.044,'Signal','y')
for h in [-1,1]:
 o=ring('Phase contrast',(X,.055,-.51),1.376,.07,'Ivory' if h>0 else 'Steel',n=80,span=pi)
 if h<0:o.rotation_euler.y=pi
box('Free surface',(X,.055,0),(2.743,.019,1.074),'Glass',.004)
box('Meniscus',(X,.055,.54),(2.711,.029,.043),'Signal',.007)
group=collection('03 • Paired sampling scales / pressure tap')
for x in [.211,3.897]:
 ring('Strut',(x,.045,-.38),.113,3.883,'Brushed','y')
 for y in [-1.795,1.836]:union(x,y,-.38)
pipe('Pressure tap',[(-.55,.055,0),(.368,.055,0),(.368,.055,-.23),(1.83,.055,-.23)],.088,'Chrome')
for y,key,lab in [(1.555,'gas','VAPOUR  /  y B'),(-1.445,'liquid','LIQUID  /  x B')]:
 box('Sensor housing',(2.05,y,-.01),(4.187,.902,.68),'Iron',.073)
 box('Cermet scale',(2.05,y,.353),(4.031,.757,.087),'Porcelain',.034)
 text(lab,(2.05,y+.244,.402),.155,'Ink')
 for j in range(51):
  x=.45+.064*j
  box('Graduation',(x,y+.043,.405),(.014 if j%5 else .019,.083 if j%5 else .159,.009),'Ink',.002)
  if j%10==0:text(str(j*2),(x,y-.255,.402),.127,'Ink')
 for x in [.183,3.917]:
  box('Slide stop',(x,y-.093,.476),(.169,.239,.216),'Steel',.023)
  screw(x,y-.092,.589)
 ring('Traverse shaft',(2.05,y-.091,.492),.047,3.792,'Chrome','x')
 pivots[key]=(.45,y-.091,.492)
 box('Shoe',(.45,y-.091,.538),(.151,.129,.176),'Black',.016,key)
 box('Pointer',(.45,y+.01,.637),(.044,.261,.023),'Signal',.007,key)
 screw(.45,y-.091,.65,key,r=.033)
box('Tap support',(2.05,.055,-.594),(.514,2.2,.242),'Iron',.036)
dial(2.05,.055,.245,1.017,'P  /  kPa',25)
for x in [.571,3.529]:
 plate('mol %',(x,.055,.041),.747,.266)
 box('Unit plate seat',(x,.055,-.186),(.813,.344,.417),'Brushed',.046)
def tracer(i,t,x,y):
 gas=i<18
 j=i if gas else i-18
 n=18 if gas else 36
 a=pi*(j*.61803398875%1)*.915+.132
 r=.225+.967*sqrt(((j+.29)*.41421356)%1)
 return (X+r*cos(a)+.047*sin(i+t),.055+(1 if gas else -1)*(.069+r*sin(a)+.033*sin(i*1.6+t)),.325*cos(2.43*i+t)), 'Signal' if ((j*13%n)+.5)<n*(y if gas else x) else ('Ink' if gas else 'Porcelain')
native()
group=collection('04 • Composition markers')
markers(54,tracer)
verify()
render((5.5,3.44,18.64),-.128,57)
