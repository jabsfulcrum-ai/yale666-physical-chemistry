"""Thermodynamics benches, in the Blender context prepared by series.py. Dimensions in scene units."""
row=next(a for a in json.loads((root/'model/series.json').read_text()) if a[0]==code)
_,topic,name,title,en,sub,LL,RR,*extra=row
frames=json.loads((root/('artifacts/bench/'+code+'.json')).read_text())
X=json.loads((root/'model/heat-layout.json').read_text())[code]['axis']
right_cell=code in ['hb','hc']
ranges={'ha':((300,450),(0,150)),'hb':((0,1800),(0,720)),'hc':((300,360),(0,120)),'hf':((0,16),(0,30)),'hg':((0,2),(0,2)),'hi':((0,1),(-80,20))}
def barrel(label,x,lo,hi,r,m='Brushed',z=0,g='frame',bore=0,n=64):
 return ring(label,(x,(lo+hi)/2,z),r,hi-lo,m,'y',bore,g,n,edge=min(.012,(hi-lo)/4))
def bank(x,y,w,h,d=.96,m='Iron',z=0):
 box('Casting',(x,y,z),(w,h,d),m,.098)
 box('Inset',(x,y,z+d*.5),(w-.103,h-.098,.047),'Steel',.035)
 for i in (-1,1):
  for j in (-1,1):screw(x+i*(w*.5-.121),y+j*(h*.5-.125),z+d*.5+.036,r=.041)
def foot(x,z,y):
 barrel('Elastomer',x,y-.186,y-.078,.236,'Rubber',z)
 barrel('Levelling shoe',x,y-.085,y+.054,.19,'Steel',z,n=8)
def bed(w,y,h,d=2.3,m='Iron',x=0):
 for u in (-1,1):
  for v in (-1,1):foot(x+u*(w/2-.396),v*(d/2-.35),y-h)
 box('Bed',(x,y-h/2,0),(w,h,d),m,min(.083,h/4))
 box('Table',(x,y-.029,0),(w-.025,.058,d-.036),'Brushed',.016)
 plate('PC  '+topic+'    '+en,(x+(1.591 if code=='hf' else 0),y-.55*h,d/2+.018),min(2.77,w*.8),min(.221,.59*h))
 for i in (-1,1):
  for j in range(5):box('Cooling slot',(x+i*(w/2-.26-.105*j),y-.56*h,d/2+.008),(.041,.45*h,.017),'Ink',.005)
def dial(i,x,y,r,shape='round',z=.69):
 k=['left','right'][i];lab=[LL,RR][i]
 lo,hi=ranges[code][i]
 if shape=='round':
  for radius,delta,thick,mat in [(1,-.394,.602,'Iron'),(1.026,-.156,.134,'Chrome'),(.974,-.075,.092,'Steel'),(.916,-.038,.056,'Black'),(.882,-.012,.024,'Porcelain')]:
   ring('Readout',(x,y,z+delta),r*radius,thick,mat,n=96,edge=.009)
  for j in range(8):screw(x+.95*r*cos(j*pi/4),y+.95*r*sin(j*pi/4),z-.019,r=.031)
 else:
  for delta,w,d,m in [(-.37,2.08,.624,'Iron'),(-.092,2.003,.1,'Brushed'),(-.047,1.892,.051,'Black'),(-.018,1.805,.036,'Porcelain')]:
   box('Recorder',(x,y,z+delta),(r*w,r*w,d),m,.043)
  for a in [-1,1]:
   for b in [-1,1]:screw(x+a*r*.96,y+b*r*.96,z-.022,r=.028)
 for j in range(101):
  a=(j-50)*pi/75;big=j%10==0
  h=(.13 if big else .082 if j%5==0 else .047)*r
  t=.836*r-h*.5
  o=box('Graduation',(x+t*sin(a),y+t*cos(a),z+.008),((.021 if big else .009)*r,h,.011),'Signal' if code=='hi' and i and j==80 else 'Ink',.001)
  o.rotation_euler.y=a
  if big and (code!='ee' or i or j%20==0):text(format(lo+(hi-lo)*j/100,'.4g'),(x+.58*r*sin(a),y+.58*r*cos(a),z+.011),r*(.112 if hi>999 else .127),'Ink')
 plate(lab,(x,y-.562*r,z+.023),r*.933,r*.214)
 pivots[k]=(x,y,z+.075)
 box('Pointer',(x,y+.299*r,z+.075),(.036*r,1.012*r,.032),'Signal',.008,k)
 box('Counterweight',(x,y-.145*r,z+.075),(.091*r,.195*r,.043),'Ink',.006,k)
 ring('Pivot',(x,y,z+.098),.107*r,.098,'Chrome',g=k,n=36)
 screw(x,y,z+.149,k,.044)
def ctrl(x,y,k,r,z):
 mode=k=='selector'
 pivots[k]=(x,y,z+.16)
 ring('Mount',(x,y,z-.051),r*.77,.219,'Brushed')
 ring('Bearing',(x,y,z+.037),r*.58,.208,'Black')
 if mode:
  for j,l in enumerate(['I','II','III']):
   a=(j-1)*pi/2
   text(l,(x+1.48*r*sin(a),y+1.46*r*cos(a),z-.093),.161,'Ivory')
  ring('Detent',(x,y,z+.156),r,.212,'Chrome',g=k,n=48)
  ring('Selector',(x,y,z+.25),r*.897,.109,'Black',g=k,n=48)
  box('Lever',(x,y+r*.24,z+.337),(.098,r*1.34,.094),'Signal',.02,k)
  for j in range(20):ring('Knurl',(x+r*cos(j*pi/10),y+r*sin(j*pi/10),z+.16),.016,.164,'Steel',g=k,n=8)
 else:
  ring('Rim',(x,y,z+.16),r,.157,'Black',inner=r*.742,g=k,n=80,edge=.03)
  ring('Polish',(x,y,z+.242),r*.928,.02,'Chrome',inner=r*.86,g=k,n=80)
  for j in range(3):
   a=j*2*pi/3
   o=box('Spoke',(x+r*.43*sin(a),y+r*.43*cos(a),z+.16),(.083,r*.729,.104),'Brushed',.013,k)
   o.rotation_euler.y=a
  ring('Grip',(x,y+r*.83,z+.314),.066,.312,'Signal',g=k,n=32)
  ring('Boss',(x,y,z+.159),r*.27,.228,'Chrome',g=k,n=6)
 screw(x,y,z+.366 if mode else z+.284,k,.054)
def cell(y2):
 barrel('Borosilicate',X,-1.2,y2,1.003,'Glass',bore=.946,n=120)
 for y in [-1.2,y2]:
  barrel('Gasket',X,y-.038,y+.038,1.034,'Rubber',bore=.947,n=96)
  barrel('Clamp',X,y-.022,y+.022,1.052,'Chrome',bore=1.033,n=96)
 for j in range(21):
  y=-1.16+j*.087
  box('Witness marks',(X-.756,y,.666),(.139 if j%5==0 else .064,.013,.015),'Ivory',.003)
def piston(cap):
 cell(cap)
 pivots['piston']=(X,.8,0)
 for h,r,w,m in [(.828,.928,.056,'Signal'),(.894,.921,.076,'Iron'),(.96,.932,.056,'Chrome'),(1.013,.917,.05,'Black'),(1.068,.827,.06,'Steel')]:
  barrel('Floating head',X,h-w/2,h+w/2,r,m,g='piston',n=96)
 for j in range(8):
  a=pi*j/4
  barrel('Stack bolt',X+.729*cos(a),1.098,1.144,.055,'Chrome',.729*sin(a),'piston',n=6)
def drive(top):
 pivots['rotor']=(X,0,0)
 barrel('Shaft',X,-.946,top,.073,'Chrome',g='rotor')
 for h in (-.871,-.57):
  barrel('Magnetic impeller',X,h-.079,h+.079,.196,'Brushed',g='rotor')
  for a in (0,pi*.5):
   blade=box('Agitator',(X,h,0),(.49,.12,.048),'Steel',.021,'rotor');blade.rotation_euler.z=a
 for h,r,w,m in [(top-.398,.288,.093,'Chrome'),(top-.22,.319,.297,'Iron'),(top-.034,.322,.072,'Brushed')]:
  barrel('Drive',X,h-w/2,h+w/2,r,m)
 for j in range(12):barrel('Fin',X+.316*cos(j*pi/6),top-.34,top-.083,.021,'Steel',.316*sin(j*pi/6),n=10)
def terminals(x,h,z):
 for i in (-1,1):
  ring('Ceramic terminal',(x+i*.23,h,z),.126,.214,'Porcelain')
  ring('Lead plug',(x+i*.23,h,z+.132),.077,.092,'Signal' if i==1 else 'Black')
def tube(pts,mat='Bronze',r=.055):
 pipe('Conduit',pts,r,mat,radius=.157)
def coil(x,y,r,n,d):
 pts=[(x+r*cos(a*.19635),y+d*a/32,r*sin(a*.19635))for a in range(n*32+1)]
 c=B.data.curves.new('Winding','CURVE');c.dimensions='3D';c.bevel_depth=d*.31;c.bevel_resolution=3;c.use_fill_caps=True
 path=c.splines.new('POLY');path.points.add(len(pts)-1)
 for a,v in zip(path.points,pts):a.co=(*P(*v),1)
 place('Winding',c,'Bronze','frame')
group=collection('02 • '+en+' / transducer')
if code=='ha':
 # Open-topped deadweight pressure cylinder. The load always clears the liner.
 bed(8.21,-1.763,.448)
 piston(1.19)
 barrel('Hot plate',X,-1.789,-1.205,1.265,'Iron')
 for j in range(3):barrel('Shield',X,-1.675+.119*j,-1.621+.119*j,1.313,'Steel',bore=1.22)
 coil(X,-1.083,1.083,4,.112)
 barrel('Stainless push rod',X,1.085,2.124,.171,'Chrome',g='piston')
 barrel('Deadweight carrier',X,1.912,2.014,.752,'Steel',g='piston')
 for j in range(3):
  y=2.011+j*.14
  barrel('Removable mass',X,y,y+.138,.672-j*.097,'Brushed' if j==1 else 'Iron',g='piston',bore=.18,n=96)
  barrel('Weight band',X,y+.043,y+.067,.683-j*.097,'Bronze',g='piston',bore=.67-j*.097)
 barrel('Pin',X,2.072,2.509,.164,'Chrome',g='piston')
 barrel('Guide column',X-1.34,-1.775,1.69,.098,'Brushed')
 for j in range(29):ring('Scale',(X-1.337,-1.07+j*.091,.102),.028 if j%4==0 else .014,.028,'Ink',n=10)
 box('Limit bridge',(X-1.31,1.593,0),(.492,.13,.365),'Steel',.035)
 # weights travel inside the bore, radius .752; the guide is a lateral sight rod

 bank(.347,-.24,1.59,3.041)
 ctrl(.347,.412,'wheel',.508,.642);ctrl(.347,-.89,'selector',.376,.642)
 terminals(.347,-1.52,.523)
 tube([(X-1.081,-.942,0),(X-1.52,-.942,0),(X-1.52,-1.675,0)])
 for i,d in enumerate([-1,1]):tube([(.347+.23*d,-1.52,.697),(.347+.23*d,-1.61,1.07),(X+1.29,-1.61,1.07),(X+1.24,-1.52,.41*d)],'Black' if d<0 else 'Bronze',.04)
 barrel('Gauge post',2.524,-1.78,1.45,.193,'Chrome',-.36)
 for i,h in enumerate((1.19,-.776)):
  dial(i,2.524,h,.942)
  tube([(2.524,h,0),(2.524,h,-.842),(X,h,-.842),(X,0,-.942)],'Steel',.057)
elif code=='hb':
 # Weighted crosshead lifts an external stack by the same displacement as the gas.
 bed(8.831,-1.854,.368,2.22,'Steel')
 piston(1.15)
 barrel('Heater',X,-1.858,-1.2,1.114,'Black')
 coil(X,-1.11,1.047,3,.102)
 barrel('Power ram',X,1.091,1.954,.172,'Chrome',g='piston')
 for xx in (X-1.245,1.918):
  barrel('Crosshead guide',xx,-1.863,2.408,.075,'Chrome')
  barrel('Slide bushing',xx,1.715,2.063,.156,'Bronze',bore=.08,g='piston')
  barrel('Socket',xx,-1.852,-1.596,.155,'Steel')
  barrel('Stop',xx,2.318,2.456,.145,'Chrome',n=6)
 box('Portal',(-.097,2.266,0),(4.487,.135,.457),'Iron',.041)
 box('Lift beam',(-.093,1.889,0),(4.37,.17,.42),'Brushed',.037,'piston')
 for z in (-.217,.217):box('Strain band',(-.092,1.91,z),(4.16,.061,.019),'Signal',.006,'piston')
 for xx in (.46,1.621):barrel('Hanger',xx,-.607,1.806,.043,'Brushed',g='piston')
 box('Load cradle',(1.04,-.62,0),(1.363,.112,1.232),'Iron',.033,'piston')
 for j in range(4):
  h=-.445+j*.233
  box('Lifted load',(1.043,h,0),(1.043,.228,1.014),'Steel' if j%2 else 'Bronze',.047,'piston')
  text(str(j+1),(1.043,h,.514),.151,'Ivory','piston')
 for j in range(21):
  box('Lift ruler',(2.069,-1.14+j*.078,.017),(.134 if j%5 else .228,.012,.051),'Steel',.002)
 box('Scale rail',(2.079,-.366,-.038),(.22,2.985,.059),'Ivory',.015)
 box('Travel flag',(1.909,-.643,.119),(.373,.067,.08),'Signal',.014,'piston')
 for i,x in enumerate([-3.231,3.302]):
  bank(x,-.924,1.903,1.876)
  dial(i,x,.815,.913,'rect')
  ctrl(x,-.98,'selector' if i else 'wheel',.464 if i else .594,.641)
  plate('WORK' if i else 'HEAT',(x,-.183,.533),1.08,.227)
  tube([(x,.77,.043),(x,.77,-.769),(x,-1.529,-.769),(X if i==0 else 1.918,-1.529,-.318)],'Bronze',.068)
elif code=='hc':
 # Three modes: locked volume, free pressure, or electrical heating at constant load.
 bed(8.72,-1.694,.478,2.39,'Iron')
 piston(1.232)
 barrel('Insulated inlet',X,-1.718,-1.202,1.139,'Ceramic')
 barrel('Resistance heater',X,-1.492,-1.302,1.172,'Iron')
 coil(X,-1.089,1.046,3,.106)
 barrel('Ram',X,1.097,1.953,.259,'Chrome',g='piston')
 barrel('Flange',X,1.579,1.74,.787,'Steel',g='piston')
 barrel('Constant load',X,1.741,1.894,.59,'Bronze',g='piston')
 # Lock slides away horizontally as the mode changes at zero temperature rise.
 for d in (-1,1):
  x=X+1.336*d
  box('Yoke rail',(x,.193,0),(.212,3.748,.472),'Brushed',.048)
  box('Grip',(x,1.259,0),(.55,.486,.632),'Iron',.056)
  screw(x,1.251,.334,r=.097)
  pivot='catchL' if d==-1 else 'catchR';pivots[pivot]=(x,1.326,0)
  box('Latch',(x-d*.402,1.4816666667,0),(.804,.15,.337),'Signal',.024,pivot)
  for j in range(4):screw(x,-.92+j*.431,.244,r=.054)
 box('Insulating header',(X,2.116,0),(3.017,.239,.71),'Iron',.055)
 plate('V    /    P    /    E',(X,2.12,.37),2.221,.215)
 bank(-2.035,-.9,4.21,1.488)
 for i,x in enumerate([-3.08,-.993]):
  dial(i,x,.859,.965,'rect' if i==0 else 'round')
  box('Post',(x,.058,-.172),(.449,.612,.401),'Iron',.049)
  ctrl(x,-.958,'selector' if i else 'wheel',.398 if i else .548,.636)
 terminals(-2.087,-.978,.54)
 for i,d in enumerate([-1,1]):
  tube([(-2.087+.23*d,-.978,.683),(-2.087+.23*d,-1.44,1.194+i*.108),(.512+i*.265,-1.44,1.194+i*.108),(.536+i*.242,-1.275,0),(X-1.039,-1.275,.188*d)],'Black' if d<0 else 'Signal',.046)
elif code=='hf':
 # Twin graduated burettes and an insulated stirred receiver.
 bed(8.72,-1.547,.798,2.49,'Iron')
 cell(.987);drive(1.65)
 barrel('Heat shield',X,-1.56,-1.198,1.315,'Steel')
 barrel('Dewar collar',X,-1.198,-.739,1.207,'Porcelain',bore=1.01)
 barrel('Cork',X,.987,1.192,1.117,'Ceramic')
 for j in range(2):
  x=-3.775+j*.981
  barrel('Bracket',x,-1.566,2.409,.081,'Chrome',-.447)
  barrel('Tube',x,-.091,2.309,.266,'Glass',bore=.232)
  if j==0:
   pivots['dose']=(x,-.076,0)
   barrel('Metered water',x,-.076,.924,.22,'Ceramic',g='dose')
   barrel('Meniscus',x,.912,.924,.227,'Signal',g='dose')
  else:barrel('Reference solution',x,-.076,1.247,.22,'Bronze')
  for h in (-.089,2.313):
   barrel('End ring',x,h-.059,h+.059,.311,'Brushed')
   box('Retainer',(x,h,-.402),(.135,.097,.344),'Steel',.017)
  barrel('Stopper',x,2.378,2.488,.173,'Iron',n=8)
  for n in range(20):box('Volume scale',(x+.09,.072+n*.109,.244),(.212 if n%4==0 else .093,.015,.018),'Ink')
  barrel('Cock',x,-.558,-.14,.092,'Chrome')
  ring('Swivel',(x,-.372,.148),.115,.327,'Steel')
  box('Stopcock handle',(x,-.368,.337),(.513,.09,.091),'Signal',.019)
  tube([(x,-.563,0),(x,-.912,-.076),(x+.386,-.912,-.596),(x+.386,1.436+j*.323,-.596),(X-.768+j*.32,1.436+j*.323,-.596),(X-.768+j*.32,1.092,-.496)],'Chrome',.047)
  plate('H2O' if j==0 else 'REF',(x,2.291,.322),.471,.247)
 for j in range(8):barrel('Jacket bolt',X+1.103*cos(j*pi/4),-1.491,-.731,.039,'Brushed',1.103*sin(j*pi/4),n=12)
 barrel('Thermowell',X+.696,.994,1.79,.071,'Steel')
 tube([(X+.696,1.738,0),(X+.696,2.053,0),(2.701,2.053,-.451),(2.701,-1.511,-.451)],'Bronze')
 bank(2.565,.323,2.775,3.765,.54,'Brushed',-.372)
 for i,y in enumerate([1.223,-.569]):dial(i,2.572,y,.843,'rect',.569)
 for i,x in enumerate([-3.371,-.842]):
  box('Bezel',(x,-1.644,1.232),(1.642,1.112,.151),'Iron',.119)
  ctrl(x,-1.713,'selector' if i else 'wheel',.292 if i else .429,1.423)
elif code=='hg':
 # Horizontal converter. 1:3 intake stubs, inspection windows and an axial distributor.
 bed(8.813,-1.826,.338,2.3,'Steel')
 H=-.633
 pivots['rotor']=(0,H,0)
 ring('Inspection tube',(0,H,0),.986,3.364,'Glass','x',.946,n=112)
 ring('Spindle',(0,H,0),.085,3.79,'Chrome','x',g='rotor')
 for i in [-1,1]:
  ring('Distributor',(i*1.433,H,0),.893,.067,'Steel','x',.679,'rotor',n=80)
  for j in range(6):
   a=j*pi/3
   o=box('Distributor arm',(i*1.433,H+.392*cos(a),.392*sin(a)),(.084,.714,.078),'Brushed' if j else 'Signal',.017,'rotor')
   o.rotation_euler.x=a
  for u,r,w,m in [(1.692,1.132,.136,'Iron'),(1.798,1.152,.076,'Chrome'),(1.912,1.022,.147,'Steel'),(2.037,.863,.109,'Iron'),(2.201,.51,.228,'Brushed')]:
   ring('Pressure head',(u*i,H,0),r,w,m,'x',n=88)
  for j in range(12):
   a=j*pi/6
   ring('Through stud',(1.807*i,H+.983*cos(a),.983*sin(a)),.083,.379,'Chrome','x',n=6)
  box('Saddle',(1.731*i,-1.586,0),(.409,.527,1.586),'Iron',.052)
  barrel('Stand',i*1.13,-1.81,1.565,.131,'Iron',-.976)
  tube([(i*1.13,1.298,-1.01),(i*1.13,1.298,-.095)],'Brushed',.126)
  dial(int(i==1),1.13*i,1.405,.918,'round',.4)
  bank(3.492*i,-1.098,1.627,1.443,.987,'Iron')
  ctrl(3.492*i,-1.187,'wheel' if i<0 else 'selector',.542 if i<0 else .381,.647)
 for j in range(4):
  x=-4.126+.474*j
  barrel('Feed manifold',x,-.41,.995,.156,'Bronze' if j==0 else 'Steel')
  barrel('Gas port',x,.974,1.171,.181,'Chrome',n=6)
  tube([(x,1.163,0),(x,1.446,-.37),(-2.48,1.446,-.37),(-2.48,H,-.37),(-2.213,H,0)],'Brushed',.057)
 box('Feed header',(-3.39,1.466,-.362),(1.863,.19,.26),'Steel',.046)
 plate('N2',(-4.131,.58,.178),.446,.251)
 plate('3 H2',(-3.104,.58,.178),1.159,.251)
 tube([(2.198,H,0),(2.469,H,0),(2.469,.982,0),(3.561,.982,0),(3.561,.648,0)],'Bronze',.092)
 barrel('Product receiver',3.561,-.397,.705,.532,'Iron')
 for h in [-.26,.479]:barrel('Product hoop',3.561,h,h+.076,.57,'Chrome')
 plate('2 NH3',(3.561,.146,.536),.961,.268)
elif code=='hi':
 # Isoperibol cup. Closed water circulation, feed ampoule and a bipolar heat scale.
 bed(8.74,-1.752,.464,2.55,'Brushed')
 cell(.842);drive(1.479)
 barrel('Inner cup',0,-1.754,-1.2,1.168,'Ceramic')
 barrel('Calorimeter lid',0,.855,1.037,1.217,'Iron')
 for h in [-1.28,.832]:
  barrel('Outer bath',0,h-.085,h+.085,1.395,'Brushed',bore=1.035)
 for j in range(11):
  a=j*pi/10
  barrel('Jacket rib',1.24*cos(a),-1.337,.844,.097,'Steel',-1.24*sin(a),n=24)
 coil(0,-1.137,1.175,3,.093)
 for i,d in enumerate([-1,1]):
  x=3.063*d
  tube([(d*1.319,-1.259,0),(d*1.861,-1.259,0),(d*1.861,1.632,0),(d*.693,1.632,0),(d*.693,1.019,0)],'Bronze' if d<0 else 'Chrome',.081)
  barrel('Probe',d*.693,1.03,1.313,.163,'Porcelain')
  bank(x,-.968,2.013,1.61,.87,'Iron')
  dial(i,x,.788,.947,'round' if i else 'rect')
  ctrl(x,-1.031,'selector' if i else 'wheel',.427 if i else .57,.591)
  box('Mast',(x,-.121,-.199),(.482,.464,.433),'Steel',.036)
  ring('Rosette',(d*1.864,.105,.03),.168,.173,'Brushed')
  text('+' if d<0 else '-',(d*1.864,.105,.126),.234,'Ink')
 # A pair of thermometric reference bulbs, away from the central impeller.
 for i,d in enumerate([-1,1]):
  x=.69*d
  barrel('Bulb',x,1.738,2.257,.204,'Glass',bore=.163)
  barrel('Bulb insert',x,1.744,1.921,.146,'Signal' if d<0 else 'Steel')
  for h in (1.683,2.281):barrel('Bulb end',x,h-.074,h+.074,.245,'Black')
 box('Thermopile',(0,2.209,-.346),(2.15,.287,.332),'Steel',.069)
 for d in [-1,1]:box('Support',(d*.69,2.256,-.187),(.175,.196,.249),'Brushed')
