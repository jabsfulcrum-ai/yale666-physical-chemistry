"""§8.2. Adjustable-width eigenfunction plotter, not a particle animation.
Lengths in units L0, energy in h²/(8mL0²). The lower vertical scale differs
from the upper: 0.71 per 2 probability-density units vs 0.704 per sqrt(2)
amplitude units. Every active curve is anchored on the left wall."""
row=next(a for a in json.loads((root/'model/series.json').read_text()) if a[0]==code)
_,topic,name,title,en,sub,LL,RR,*extra=row
frames=json.loads((root/('artifacts/bench/'+code+'.json')).read_text())
right_cell=False
ranges={}
lib=(root/'model/heat_rigs.py').read_text()
exec(lib[lib.index('def barrel('):lib.index('def cell(')])
bed(8.939,-1.928,.392,2.401)
group=collection('02 • Scanning bed and calibrated crosshead')
bank(0,-1.326,8.366,1.208,1.691)
x=-3.367
L=3.486
box('Rear panel',(.118,.638,-.053),(7.668,2.687,.816),'Iron',.066)
for i in [-1,1]:
 xx=.119+i*3.892
 box('Column',(xx,.698,.128),(.348,2.912,1.219),'Iron',.039)
 box('Gib',(xx,.698,.733),(.292,2.753,.059),'Steel',.028)
 for j in range(5):screw(xx,-.514+j*.606,.783,r=.061)
 barrel('Adjuster',xx,2.131,2.211,.147,'Chrome',.227,n=8)
box('Scale case',(.119,2.027,.161),(8.152,.299,1.074),'Black',.041)
box('Upper rule',(.119,2.039,.731),(7.408,.288,.082),'Porcelain',.012)
for i in range(81):
 xx=x+i*L/40
 h=.086 if i%10==0 else .044
 box('Width graduation',(xx,1.913+h/2,.784),(.014 if i%5==0 else .009,h,.009),'Ink',.002)
 if i%10==0:text(format(i/40,'.3g'),(xx,2.079,.787),.123,'Ink')
for y in [-.671,1.869]:
 ring('Linear bearing rail',(.119,y,.531),.064,7.813,'Chrome','x')
for j in range(13):
 xx=x+.087+j*.562
 box('Standby rib',(xx,.537,.364),(.014,2.191,.022),'Steel',.004)
group=collection('03 • Active box / zero boundary conditions')
pivots['curvePlate']=(x,0,.623)
box('Active domain',(x+L/2,.596,.623),(L,2.515,.091),'Porcelain',.007,'curvePlate')
for i in range(1,12):
 xx=x+L*i/12
 box('Spatial division',(xx,.596,.684),(.005,2.447,.01),'Brushed',.001,'curvePlate')
for yy in [.358,1.766,-.137,.218]:
 box('Vertical scale',(x+L/2,yy,.687),(L,.009,.008),'Brushed',.001,'curvePlate')
for yy in [1.062,-.492]:
 box('Zero line',(x+L/2,yy,.697),(L,.024,.01),'Steel',.002,'curvePlate')
box('Interplot divider',(x+L/2,.288,.685),(L,.024,.009),'Liner',.002,'curvePlate')
# Every profile has 144 intervals, placing all internal nodes on vertices.
for n in range(1,4):
 for rho in [False,True]:
  key=('curveRho' if rho else 'curvePsi')+str(n)
  y=-.492 if rho else 1.062
  pivots[key]=(x,y,.801)
  points=[]
  for j in range(145):
   psi=sin(j*n*pi/144)
   points.append((x+L*j/144,y+(.71*psi*psi if rho else .704*psi),.801))
  pipe('Probability density' if rho else 'Real eigenfunction',points,.029,'Signal' if rho else 'Ink',key,radius=.007)
  for j in range(1,n):
   for k in range(10):
    yy=y+(-1 if not rho else 1)*(.036+k*.074)
    box('Nodal guide',(x+L*j/n,yy,.792),(.009,.027,.014),'Steel',.001,key)
# The rail, shoes and clamps are fixed size, only their position changes.
pivots['moveXwall']=(x+L,.596,.713)
for sg in [-1,1]:
 xw=x if sg<0 else x+L
 key='frame' if sg<0 else 'moveXwall'
 box('Stationary jaw' if sg<0 else 'Moving jaw',(xw+sg*.087,.598,.673),(.171,2.555,.321),'Iron',.018,key)
 box('Rule edge',(xw+sg*.02,.598,.831),(.033,2.512,.047),'Chrome',.007,key)
 for yy in [-.671,1.869]:
  ring('Rail sleeve',(xw+sg*.109,yy,.531),.123,.259,'Steel','x',.066,key)
  box('Clamp',(xw+sg*.092,yy,.744),(.209,.192,.146),'Brushed',.021,key)
  screw(xw+sg*.092,yy,.825,key,.048)
 for yy in [1.062,-.492]:
  box('End condition',(xw+sg*.072,yy,.857),(.144,.029,.036),'Signal',.004,key)
 if sg>0:box('Length index',(xw,1.925,.864),(.027,.188,.041),'Signal',.006,key)
# Engraved Greek symbols in geometry, independent of the local font set.
for yy,density in [(1.49,False),(-.119,True)]:
 box('Trace legend plate',(-3.918,yy,.851),(.713,.268,.08),'Black',.025)
 xx=-3.943 if density else -3.918
 ink='Signal' if density else 'Porcelain'
 def mark(points):
  pipe('Legend',[(xx+u,yy+v,.903) for u,v in points],.012,ink,radius=.008)
 mark([(-.075,.054),(-.064,-.005),(-.042,-.029),(0,-.039),(.044,-.027),(.061,.002),(.075,.054)])
 mark([(-.016,-.095),(.012,.084)])
 if density:
  for side in [-.119,.119]:mark([(side,-.092),(side,.092)])
  mark([(.167,.071),(.191,.091),(.221,.082),(.22,.055),(.166,.012),(.223,.012)])
for yy,label in [(1.062,'0'),(-.492,'0'),(.218,'2')]:
 text(label,(-3.623,yy,.788),.082,'Ivory')
group=collection('04 • Independent energy and gap readings')
for i in [-1,1]:
 cx=1.399*i
 box('Bezel',(cx,-1.33,.901),(2.694,.902,.076),'Iron',.042)
 box('Scale',(cx,-1.216,.962),(2.573,.607,.067),'Porcelain',.019)
 text('E' if i<0 else 'GAP',(cx,-1.039,1.006),.133,'Ink')
 intervals=9 if i<0 else 7
 for j in range(intervals*4+1):
  xx=cx-1.103+2.206*j/(intervals*4)
  h=.094 if j%4==0 else .056
  box('Division',(xx,-1.492+h*.5,1.001),(.017 if j%4==0 else .009,h,.014),'Ink',.002)
  if j%4==0:text(str(j//4),(xx,-1.267,1.007),.132,'Ink')
 ring('Guide',(cx,-1.623,.989),.041,2.463,'Chrome','x')
 key='moveXenergy' if i<0 else 'moveXgap'
 pivots[key]=(cx-1.103,-1.623,.989)
 ring('Foot',pivots[key],.075,.136,'Steel','x',.043,key)
 box('Index',(cx-1.103,-1.495,1.066),(.041,.274,.033),'Signal',.009,key)
ctrl(-3.417,-1.333,'wheel',.437,1.001)
ctrl(3.417,-1.422,'selector',.33,1.001)
