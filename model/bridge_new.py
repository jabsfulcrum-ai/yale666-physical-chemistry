"""§7.3. AC slide-wire bridge, detector, decade standard and a side cell.
A and B are ends of a uniform bridge wire. The moving knife C contacts
that wire and the pickup bar above. D is the fixed junction. The cell and
test resistor are selected by a two-position contact on the right.
"""
row=next(a for a in json.loads((root/'model/series.json').read_text()) if a[0]==code)
_,topic,name,title,en,sub,LL,RR,*extra=row
frames=json.loads((root/('artifacts/bench/'+code+'.json')).read_text())
right_cell=True
ranges={'ed':((0,1),(-1,1))}
lib=(root/'model/heat_rigs.py').read_text()
exec(lib[lib.index('def barrel('):lib.index('def cell(')])
M['Glass'].node_tree.nodes.get('Principled BSDF').inputs['Alpha'].default_value=.068
bed(8.86,-1.906,.418,2.31)
group=collection('02 • Bridge terminal board / reference resistor and phase trim')
X=-1.476
bank(X,-.059,5.415,3.687,1.378)
for i in [0,1]:
 x=X+(2*i-1)*1.631
 dial(i,x,1.008,.789,'round' if i else 'square',1.009)
 text('x' if not i else '0',(x,.756,1.033),.121,'Ink')
 if i:
  box('Null fiducial',(x,1.66,1.029),(.019,.095,.016),'Signal',.004)
# Open wound standard, ceramic shoulders and visible D node.
for sg in [-1,1]:
 xx=X+.522*sg
 box('Resistor cradle',(xx,.697,.84),(.11,.449,.263),'Steel',.023)
 ring('Ceramic insulator',(xx,.764,.938),.171,.098,'Porcelain','x',n=36)
 ring('Standard lug',(xx+.095*sg,.764,.938),.088,.154,'Bronze','x',n=6)
ring('Former',(X,.764,.938),.105,.951,'Ceramic','x')
pipe('Reference winding',[(X-.45+.9*j/176,.764+.126*cos(j*pi/8),.938+.126*sin(j*pi/8)) for j in range(177)],.018,'Bronze',radius=.01)
plate('R1  100',(X,.408,.75),1.068,.215)
ring('Trim',(X,1.329,.901),.219,.281,'Black',n=48)
ring('Trim collar',(X,1.329,1.029),.245,.103,'Chrome',inner=.202)
box('Screwdriver slot',(X,1.329,1.043),(.246,.039,.021),'Ivory',.006).rotation_euler.y=.412
text('K',(X-.398,1.541,.749),.159,'Ivory')
for sg in [-1,1]:
 ring('Tap',(X+.558*sg,1.343,.878),.067,.244,'Chrome')
 pipe('Trim parallel',[(X+.556*sg,.769,.943),(X+.556*sg,1.344,.944),(X+.157*sg,1.344,.944)],.024,'Bronze',radius=.075)
text('D',(X+.681,1.152,.747),.142,'Porcelain')
group=collection('03 • Uniform wire, knife contact and live pickup bus')
box('Rule body',(X,-.213,.789),(5.261,.735,.198),'Iron',.029)
box('Rule face',(X,-.075,.89),(4.82,.418,.029),'Porcelain',.012)
for i in range(101):
 x=X-2.27+4.54*i/100
 box('Wire graduation',(x,-.183+.018*(i%10==0),.914),(.013,.099 if i%10==0 else .061,.012),'Ink',.002)
 if i%10==0:text(format(i/100,'.1g'),(x,-.019,.92),.132,'Ink')
for sg in (-1,1):
 x=X+sg*2.27
 ring('Terminal',(x,-.429,.924),.091,.25,'Brushed',n=8)
 screw(x,-.429,1.064,r=.057)
 text('A' if sg<0 else 'B',(x+sg*.211,-.434,.928),.182,'Porcelain')
 box('Insulating support',(x,-.668,.827),(.135,.294,.203),'Steel',.014)
ring('Resistance wire',(X,-.426,1.045),.026,4.54,'Bronze','x',n=24,edge=.004)
ring('Collector',(X,-.652,.914),.051,4.553,'Chrome','x',n=32)
key='moveXcontact'
x=X-2.27
pivots[key]=(x,-.652,.914)
ring('Carriage',(x,-.652,.914),.116,.274,'Black','x',.053,key,n=30)
box('Insulated slide',(x,-.588,1.081),(.245,.257,.156),'Steel',.023,key)
box('Contact blade',(x,-.398,1.098),(.056,.283,.054),'Signal',.009,key)
box('Index',(x,-.256,1.108),(.034,.114,.026),'Signal',.006,key)
text('C',(x,-.59,1.162),.162,'Porcelain',key)
group=collection('04 • AC generator, three settings, slide drive')
bank(X,-1.324,4.896,1.064,.127,'Black',.738)
ctrl(X-1.516,-1.362,'wheel',.414,.932)
ctrl(X+1.503,-1.403,'selector',.29,.924)
for x in [X-.84,X+.844]:
 for j in range(6):box('Vents',(x,-1.087-j*.101,.834),(.179,.038,.017),'Black',.007)
box('Generator bezel',(X,-1.301,.837),(1.202,.463,.071),'Chrome',.031)
box('Oscilloscope',(X,-1.302,.876),(1.134,.414,.026),'Ink',.021)
for v in range(7):box('Graticule',(X+v*.1627-.488,-1.302,.892),(.008,.362,.006),'Steel',.001)
box('Zero',(X,-1.302,.892),(.998,.01,.006),'Steel',.001)
pipe('Excitation',[(X-.488+.976*j/40,-1.302+.149*sin(j*pi/20),.899)for j in range(41)],.012,'Signal',radius=.008)
text('A C',(X,-1.693,.851),.137,'Porcelain')
# Two fixed contacts, one switched detector lead. Mode III selects a resistor.
for j in [0,1]:
 ring('Test contact',(.886,1.852+j*.215,-.185),.069,.166,'Bronze')
box('Test commutator',(.535,1.919,-.313),(.88,.583,.207),'Black',.047)
key='moveYshunt'
pivots[key]=(.655,1.852,-.105)
box('Contact blade',(.655,1.852,-.099),(.439,.076,.05),'Chrome',.008,key)
box('Flag',(.539,1.852,-.066),(.167,.097,.054),'Signal',.012,key)
text('Rx',(.248,1.853,-.187),.111,'Ivory')
text('100',(.248,2.067,-.187),.111,'Ivory')
group=collection('05 • Conductivity vessel, insulated feed and parallel platinum electrodes')
xx=2.868
for y,r,d,m,ri in [(-1.716,1.225,.357,'Iron',0),(-1.504,1.128,.094,'Chrome',0),(-1.428,1.052,.069,'Rubber',0),(-1.374,.991,.063,'Porcelain',0),(.033,.938,2.814,'Glass',.886),(1.395,.963,.138,'Black',0),(1.516,1.083,.143,'Brushed',0),(1.632,.935,.11,'Iron',0)]:
 ring('Cell '+m,(xx,y,0),r,d,m,'y',ri,n=88,edge=.012)
ring('Liquid surface',(xx,.811,0),.877,.022,'Glass','y',n=72)
ring('Meniscus',(xx,.819,0),.879,.019,'Liner','y',.858,n=72)
for h in [-1.322,1.325]:
 ring('Gasket',(xx,h,0),.975,.057,'Chrome','y',.934,n=80)
for j in range(8):
 a=pi*j/4
 barrel('Flange bolt',xx+.989*cos(a),1.579,1.639,.062,'Steel',.989*sin(a),n=6)
for sg in [-1,1]:
 x=xx+sg*.533
 box('Parallel platinum',(x,-.314,0),(.099,1.877,.861),'Steel',.018)
 box('Electrode edge',(x,-.314,.427),(.114,1.86,.033),'Chrome',.006)
 barrel('Feedthrough',x,.571,1.986,.071,'Chrome')
 barrel('Glass seal',x,1.674,1.834,.139,'Porcelain')
 barrel('Clamp',x,1.817,1.949,.119,'Brushed',n=6)
 barrel('Boot',x,1.933,2.064,.08,'Signal' if sg<0 else 'Rubber')
 y=2.185 if sg<0 else 2.468
 px=1.043 if sg<0 else -.318
 pipe('Coaxial lead',[(x,2.016,0),(x,y,0),(px,y,0),(px,1.85,0),(.887 if sg<0 else -.318,1.85,-.168)],.044,'Signal' if sg<0 else 'Rubber',radius=.151)
barrel('B side return',-.318,1.761,1.904,.092,'Black',-.14)
barrel('Lead sleeve',-.318,1.786,1.91,.075,'Black',0)
for h in range(12):
 box('Immersion level',(xx-.701,-1.151+.162*h,.663),(.147 if h%3==0 else .082,.015,.019),'Ink',.002)
plate('25 C',(xx,-1.729,1.237),1.001,.237)
