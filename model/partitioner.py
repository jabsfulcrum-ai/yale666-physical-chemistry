"""§4.7 Dual equilibrium sample cells with concentration floats and independent dose indicator."""
from pathlib import Path
src=Path(__file__).with_name('liquid_instruments.py')
exec(compile(src.read_text(),str(src),'exec'))
kind='partitioner'
travel=(0,3.04,0)
labels=['Two phases','No solute','Dose','Half','Balance','100 mmol','Rewind']
def law(t):
 u=progress(t);a=2*u/3;b=u/3
 assert abs(a-2*b)+abs(a+b-u)<1e-7
 return a,b,100*u
plinth(8.548,-2.069,2.208,'DISTRIBUTION    /    04.07',3.71)
group=collection('02 • Dosing head')
ring('Central stem',(0,-.715,-.234),.299,2.637,'Iron','y')
ring('Stem foot',(0,-1.924,-.234),.496,.242,'Brushed','y')
for i in range(6):
 ring('Finned coupling',(0,-1.579+.113*i,-.234),.385,.057,'Steel','y')
ring('Distributor',(0,-.643,-.112),.316,.604,'Chrome')
ring('Valve seat',(0,-.643,.238),.21,.185,'Black')
ring('Star wheel',(0,-.643,.458),.422,.098,'Iron',inner=.317,n=72)
for j in range(4):
 a=pi*j/2
 o=box('Spoke',(.226*sin(a),-.643+.226*cos(a),.451),(.064,.332,.071),'Brushed',.011)
 o.rotation_euler.y=a
ring('Valve cap',(0,-.643,.372),.128,.272,'Signal',n=6)
screw(0,-.643,.519)
pipe('Inlet',[(0,-.51,-.382),(0,2.481,-.382)],.091,'Chrome')
union(0,2.29,-.382,.263)
ring('Feed funnel',(0,2.491,-.382),.311,.129,'Steel','y',inner=.115)
dial(0,1.027,.174,1.145,'n / mmol',25)
for sign,key,lab in [(-1,'liquid','ALPHA'),(1,'gas','BETA')]:
 group=collection('03 • '+lab+' independent sampler')
 X=sign*2.239
 pipe('Distribution manifold',[(.184*sign,-.676,-.212),(sign*1.14,-.676,-.212),(sign*1.14,-1.728,-.212),(X,-1.728,-.212)],.063,'Bronze',radius=.179)
 pipe('Sampling line',[(0,2.225,-.382),(X,2.225,-.382),(X,2.225,0),(X,1.624,0)],.072,'Brushed')
 union(X,1.946,0)
 for h in (-1.894,1.754):
  ring('Cap',(X,h,0),.758,.232,'Iron','y',n=80,edge=.033)
  ring('Compression plate',(X,h+.128,0),.827,.072,'Brushed','y',n=80,edge=.015)
  ring('Gland',(X,h-.128,0),.788,.043,'Steel','y',n=80)
  for j in range(6):
   a=j*pi/3
   ring('Flange stud',(X+.709*sin(a),h+.187,.709*cos(a)),.071,.064,'Chrome','y',n=6)
  plate(lab if h>0 else '1  kg',(X,h,.761),.894,.211)
 ring('Borosilicate wall',(X,-.067,0),.607,3.393,'Glass','y',inner=.56,n=96)
 ring('Contrast reflector',(X,-.067,0),.661,3.348,'Steel','y',inner=.632,n=48,span=pi).rotation_euler.z=pi/2
 for j in [-1,1]:
  ring('Tensioner',(X+j*.695,-.035,0),.043,3.412,'Chrome','y')
  for h in [-1.613,1.529]:ring('Ferrule',(X+j*.695,h,0),.084,.198,'Steel','y',n=6)
 ring('Meniscus',(X,1.348,0),.552,.026,'Glass','y')
 ring('Surface line',(X,1.348,0),.556,.022,'Ivory','y',inner=.527)
 for h in [-1.711,1.566]:
  box('Bracket',(sign*3.408,h,.157),(1.328,.141,.359),'Brushed',.035)
  screw(sign*3.927,h,.354,r=.044)
 A=3.63*sign
 box('Scale block',(A,-.055,.144),(.72,3.809,.31),'Iron',.039)
 box('Molality',(A,-.073,.337),(.572,3.442,.112),'Ivory',.018)
 for j in range(51):
  h=-1.564+j*.0608
  box('Index',(A-.132*sign,h,.402),(.218 if j%5==0 else .114,.017 if j%5==0 else .011,.008),'Ink',.001)
  if j%5==0:text(str(j*2),(A+.116*sign,h,.406),.108,'Ink')
 plate('mmol / kg',(A,1.817,.324),.936,.213)
 ring('Plunger guide',(3.107*sign,-.084,.481),.055,3.355,'Chrome','y')
 for h in [-1.739,1.579]:
  box('Guide lug',(3.107*sign,h,.322),(.207,.116,.465),'Black',.012)
  screw(3.107*sign,h,.569)
 pivots[key]=(X,-1.564,0)
 ring('Magnetic collar',(X,-1.564,0),.669,.091,'Signal','y',inner=.63,g=key,n=80,span=pi).rotation_euler.z=-pi/2
 box('Readout arm',(sign*2.889,-1.564,.681),(.787,.066,.065),'Steel',.012,key)
 box('Contact shoe',(sign*3.107,-1.564,.515),(.201,.191,.28),'Iron',.027,key)
 screw(sign*3.107,-1.564,.685,key)
 box('Index pointer',(sign*3.315,-1.564,.7),(.296,.043,.029),'Signal',.008,key)
 box('Link pin',(sign*2.533,-1.564,.62),(.107,.082,.164),'Chrome',.01,key)
def tracer(i,t,a,b):
 j=i%40;side=-1 if i<40 else 1
 rho=.427*sqrt(((j+.084)*.618034)%1)
 ang=j*2.31+t*.31
 return (side*2.239+rho*cos(ang),-.195+1.331*sin(j*3.76+t*.639),rho*sin(ang)), 'Signal' if j+.5<60*(a if side<0 else b) else 'Porcelain'
native()
group=collection('04 • Equilibrium sample markers')
markers(80,tracer)
verify()
render((-4.69,3.446,19.77),-.04,56)
