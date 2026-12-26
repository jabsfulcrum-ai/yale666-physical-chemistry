"""§7.11. Polarization measurement. The ammeter belongs to the controlled
current path. The reference and the Luggin capillary are potential sense
only. The working electrode faces the impeller. No gas evolution shown."""
row=next(a for a in json.loads((root/'model/series.json').read_text()) if a[0]==code)
_,topic,name,title,en,sub,LL,RR,*extra=row
frames=json.loads((root/('artifacts/bench/'+code+'.json')).read_text())
right_cell=True
ranges={}
lib=(root/'model/heat_rigs.py').read_text()
exec(lib[lib.index('def barrel('):lib.index('def cell(')])
M['Glass'].node_tree.nodes.get('Principled BSDF').inputs['Alpha'].default_value=.052
bed(9.014,-1.938,.413,3.293)
group=collection('02 • Controlled-current cell / impeller and purge')
x=.932
for lo,hi,r,m,ri in [(-1.942,-1.719,1.608,'Iron',0),(-1.717,-1.627,1.546,'Steel',0),(-1.61,-1.523,1.496,'Rubber',0),(-1.533,-1.464,1.421,'Porcelain',0),(-1.486,.958,1.407,'Glass',1.348),(.501,.518,1.343,'Glass',0),(.497,.528,1.343,'Steel',1.322),(.903,1.006,1.492,'Chrome',1.309),(.997,1.119,1.474,'Iron',0),(1.111,1.163,1.384,'Steel',0)]:
 barrel('Cell',x,lo,hi,r,m,bore=ri,n=88)
for j in range(10):
 a=j*pi/5
 barrel('Lid bolt',x+1.303*cos(a),1.149,1.217,.055,'Chrome',1.303*sin(a),n=6)
# N2 sweeps the headspace, not the solution.
pipe('N2 inlet',[(x-.604,1.119,-.441),(x-.604,1.512,-.441),(x-.604,1.512,-1.012),(x-1.288,1.512,-1.012)],.056,'Steel',radius=.099)
barrel('N2 coupler',x-.604,1.151,1.337,.119,'Chrome',-.441)
barrel('N2 vent',x+.594,1.108,1.427,.114,'Steel',-.452,bore=.066)
plate('N2',(x-.604,1.467,-.286),.39,.163)
key='turnYpaddle'
pivots[key]=(x,0,0)
barrel('Rotating shaft',x,-1.341,1.455,.066,'Chrome',g=key)
barrel('Spinner',x,-1.363,-1.149,.126,'Steel',g=key)
for j in range(4):
 a=pi*j/2+.345
 xx=x+.312*cos(a)
 zz=.312*sin(a)
 blade=box('Impeller blade',(xx,-1.277,zz),(.461,.155,.069),'Signal' if j==0 else 'Brushed',.02,key)
 blade.rotation_euler.z=-a
for lo,hi,r,m in [(1.172,1.274,.235,'Chrome'),(1.287,1.461,.156,'Rubber'),(1.459,1.573,.361,'Steel'),(1.563,2.113,.323,'Iron'),(2.109,2.168,.335,'Chrome')]:
 barrel('Stirrer motor',x,lo,hi,r,m)
for j in range(6):barrel('Motor fin',x,1.615+.078*j,1.638+.078*j,.367,'Brushed')
for sg in [-1,1]:
 xx=x+sg*.952
 box('Zn cathode' if sg>0 else 'Counter electrode',(xx,-.372,0),(.149,1.632,1.124),'Brushed' if sg>0 else 'Steel',.017)
 box('Electrode edge',(xx,-.366,.552),(.161,1.593,.038),'Chrome',.009)
 barrel('Electrode',xx,.421,1.654,.051,'Chrome')
 barrel('Feedthrough',xx,1.152,1.434,.133,'Porcelain')
 barrel('Lock nut',xx,1.421,1.529,.133,'Brushed',n=6)
 barrel('Boot',xx,1.513,1.67,.094,'Rubber' if sg>0 else 'Signal')
 box('Polarity tag base',(x+.853*sg,1.017,1.271),(.343,.156,.242),'Iron',.024)
 plate('Zn  -' if sg>0 else '+',(x+.853*sg,1.017,1.409),.694 if sg>0 else .412,.212)
group=collection('03 • Calomel reference and fine Luggin tip')
xr=3.494
for lo,hi,r,m,bore in [(-1.922,-1.704,.617,'Iron',0),(-1.698,-1.488,.443,'Chrome',0),(-1.489,1.194,.382,'Glass',.333),(-1.451,-1.054,.32,'Chrome',0),(-1.054,-.763,.325,'Porcelain',0),(-.759,.622,.321,'Glass',0),(.613,.639,.323,'Chrome',.302),(1.096,1.226,.429,'Brushed',0),(1.202,1.372,.37,'Ink',0),(1.362,1.518,.124,'Porcelain',0)]:
 barrel('Reference half-cell',xr,lo,hi,r,m,bore=bore)
barrel('Sealed Pt',xr,-1.239,1.379,.037,'Chrome')
barrel('Internal glass',xr,-1.022,1.116,.081,'Glass',bore=.043)
for j in range(13):
 a=j*2*pi/13
 box('Excess KCl',(xr+.196*cos(a),-.68+.057*sin(3*a),.196*sin(a)),(.109,.112,.095),'Ivory',.017)
plate('REF',(xr,1.272,.413),.825,.218)
# Outside the counter-electrode current path. Approach via a side
# port; the capillary curves in front of the plate, leaving a finite gap.
path=[(xr-.246,.279,0),(2.497,.279,0),(2.497,.279,.761),(1.794,.279,.761),(1.794,-.219,.761),(1.794,-.219,.654)]
pipe('Luggin capillary',path,.071,'Glass',radius=.149)
pipe('Electrolyte path',path,.019,'Steel',radius=.149)
ring('Luggin tip',(1.794,-.219,.649),.043,.095,'Chrome',inner=.027)
ring('Side gland',(2.327,.279,0),.12,.215,'Steel','x',.066)
group=collection('04 • Potentiometric recorder and current setting')
X=-2.55
bank(X,.067,3.566,3.959,1.485)
box('Recorder frame',(X,.605,.802),(3.414,2.646,.096),'Black',.038)
box('Chart',(X,.633,.873),(3.209,2.419,.084),'Porcelain',.021)
for j in range(10):
 xx=-3.524+2.333*j/9
 box('J division',(xx,.696,.921),(.011,1.912,.009),'Brushed',.002)
 text(str(j),(xx,-.386,.931),.133,'Ink')
for j in range(8):
 yy=-.232+1.855*j/7
 box('E division',(-2.358,yy,.921),(2.38,.009,.009),'Brushed',.002)
 text('%.3f'%(-.795+.005*j),(-3.858,yy,.933),.114,'Ink')
text('E / V',(-3.853,1.761,.938),.119,'Ink')
text('J    /    mA cm-2',(-1.926,1.765,.938),.113,'Ink')
for yy in [-.268,1.674]:ring('Abscissa',(-2.358,yy,.936),.02,2.471,'Steel','x')
for xx in [-3.579,-1.135]:barrel('Ordinate',xx,-.274,1.671,.022,'Steel',.936)
key='moveXcurrent'
pivots[key]=(-3.524,.696,1.003)
box('J hairline',pivots[key],(.017,1.934,.018),'Signal',.002,key)
for yy in [-.268,1.674]:ring('Shoe',(-3.524,yy,.953),.041,.101,'Iron','x',g=key)
key='moveYvolts'
pivots[key]=(-2.357,-.232,1.006)
box('E hairline',pivots[key],(2.424,.016,.026),'Signal',.002,key)
for xx in [-3.579,-1.135]:barrel('Y shoe',xx,-.281,-.185,.043,'Black',.949,key)
box('Knob deck',(X,-1.303,.805),(3.363,1.036,.116),'Iron',.034)
ctrl(X-1.013,-1.313,'wheel',.394,.991)
ctrl(X+1.001,-1.398,'selector',.267,.989)
plate('J',(X,-1.119,.886),.524,.197)
for j in range(5):box('Grille',(X-.188+j*.094,-1.525,.879),(.037,.198,.015),'Ink',.003)
# Independent reference and current connections. The work electrode
# terminal is shared by the sensing and drive circuits.
for j,(xx,tx,z,h,mat,lo) in enumerate([(-.02,-1.235,0,2.231,'Signal',1.615),(1.884,-1.771,0,2.422,'Rubber',1.615),(xr,-2.781,-.457,2.571,'Steel',1.448)]):
 pts=[(xx,lo,0)]
 if z:pts.extend([(xx,1.774,0),(xx,1.774,z)])
 pts.extend([(xx,h,z),(tx,h,z),(tx,2.049,z)])
 pipe('Reference lead' if j==2 else 'Current lead',pts,.039,mat,radius=.103)
 barrel('Input',tx,2.036,2.138,.077,'Chrome',z)
