"""V2 thermodynamic instruments. Rebuild with sh model/series.sh ia (or another key in series.json)."""
import ast, sys, math, json, bmesh, bpy as B
from math import pi, cos, sin, sqrt
from pathlib import Path
from mathutils import Vector, Matrix
root=Path(__file__).resolve().parents[1]
sys.path.insert(0,str(root/'model'))
B.ops.wm.read_factory_settings(use_empty=True)
s=B.context.scene
B.context.preferences.filepaths.save_version=0
B.context.preferences.edit.keyframe_new_interpolation_type='LINEAR'
s.render.engine='CYCLES'
s.cycles.samples=32
s.cycles.use_denoising=True
s.cycles.max_bounces=6
s.render.film_transparent=True
s.view_settings.view_transform='AgX'
s.view_settings.look='AgX - Medium High Contrast'
s.view_settings.exposure=-.28
s.render.image_settings.file_format='PNG'
s.render.image_settings.color_mode='RGBA'
s.render.resolution_percentage=100
s.render.resolution_x=1920
s.render.resolution_y=1024
s.render.fps=24
s.frame_end=577
s.unit_settings.system='METRIC'
s.unit_settings.scale_length=.05
maps=root/'assets'/'maps'
M={}
P=lambda x,y,z:Vector((x,-z,y))
# Reuse the V2 primitive constructors without executing build.py's CLI and scene mutations.
helpers={'lin','material','place','mesh','box','ring','pipe','text','plate','soft'}
source=root/'model/build.py'
tree=ast.parse(source.read_text())
tree.body=[n for n in tree.body if isinstance(n,ast.FunctionDef) and n.name in helpers]
assert len(tree.body)==len(helpers)
exec(compile(tree,str(source),'exec'))
for name,data in json.loads((maps/'alloys.json').read_text()).items():
 M[name]=material(name,data)
def collection(name):
 g=B.data.collections.new(name)
 s.collection.children.link(g)
 return g
group=collection('01 • Bench / base')
def screw(x,y,z,g='frame',r=.055):
 ring('Socket',(x,y,z),r,.038,'Brushed',g=g,n=18,edge=.005)
 ring('Hex recess',(x,y,z+.019),r*.49,.002,'Ink',g=g,n=6,edge=0)

pivots={}
code=sys.argv[-1]
newset={'qg':'linebench','qf':'orbitalpair','qe':'orbital','qd':'massrotor','qc':'springmass','qb':'boxwave','qa':'eigen','em':'discharge','el':'polar','ek':'onsetcell','ej':'rockingcell','ei':'glassprobe','eh':'junction','eg':'thermocell','ef':'potentiometer','ee':'cloud','ed':'bridge','eb':'hittorf','ea':'electro',**dict.fromkeys(['va','vc','vd','xe','vf','vg','xh'],'phase'),**dict.fromkeys(['hd','he','hh','hj'],'thermal'),**dict.fromkeys(['oa','ob','oc'],'intro')}
if (root/'model'/(code+'_instrument.py')).exists():newset[code]='instrument'
if code in newset:
 script=root/'model'/(newset[code]+'_new.py')
 exec(compile(script.read_text(),str(script),'exec'))
elif code in ('ia','ib','ic','id','ie','ha','hb','hc','hf','hg','hi'):
 script=root/'model'/('gas_rigs.py' if code[0]=='i' else 'heat_rigs.py')
 exec(compile(script.read_text(),str(script),'exec'))
else:
 for x in (-3.35,3.35):
  for z in (-.71,.71):
   ring('Foot',(x,-2.47,z),.237,.18,'Rubber','y')
   ring('Seat',(x,-2.34,z),.225,.15,'Chrome','y',n=6)
 box('Plinth',(0,-2.075,0),(8.66,.46,2.28),'Iron',.096)
 box('Rail',(0,-1.81,0),(8.55,.12,2.2),'Brushed',.04)

 code=sys.argv[-1]
 row=next(z for z in json.loads((root/'model/series.json').read_text()) if z[0]==code)
 _,topic,name,title,en,sub,LL,RR,*extra=row
 frames=json.loads((root/('artifacts/bench/'+code+'.json')).read_text())
 vessel=code in ('hf','hg','hh','hi')
 plate('P.C.   /   '+topic,(-3.01,-2.066,1.15),2.25,.32)
 plate('V2',(3.29,-2.066,1.15),1.43,.32)
 plate(en,(.32,-2.066,1.15),3.65,.32)
 for x in (-1.65,2.13):
  for j in range(6):box('Vent',(x+.055*j,-2.07,1.15),(.023,.16,.025),'Black',.004)


 right_cell=code in ('ob','xe','vg','oc')
 group=collection('02 • Sample chamber')
 X=-2.198
 for h,r,w,ri,m in [(-1.635,1.28,.23,0,'Iron'),(-1.424,1.409,.193,0,'Brushed'),(-1.263,1.153,.126,0,'Black'),(.15,1.034,2.7,.946,'Glass'),(1.533,1.161,.105,.283,'Black'),(1.692,1.408,.213,.277,'Brushed'),(1.848,.695,.1,.266,'Iron'),(1.96,.437,.124,.244,'Chrome'),(2.05,.334,.064,.237,'Signal')]:
  ring('Cell / '+m,(X,h,0),r,w,m,'y',ri,n=96,edge=.014)
 for h in (-1.18,1.445):
  ring('Seal',(X,h,0),1.094,.076,'Chrome','y',1.016,n=96)
  ring('Seal lip',(X,h,0),1.102,.025,'Signal','y',1.088,n=96)
 for j in range(6):
  a=j*pi/3+pi/2
  x,z=X+1.235*sin(a),1.235*cos(a)
  ring('Tie rod',(x,.12,z),.067,3.73,'Chrome','y',n=24)
  for y in (-1.29,1.842):
   ring('Washer',(x,y,z),.148,.067,'Steel','y')
   ring('Nut',(x,y+.074,z),.119,.098,'Brushed','y',n=6)
  ring('Socket',(x,1.97,z),.048,.012,'Ink','y',n=6)

 group=collection('03 • '+en+' / working body')
 ranges={'vd':(1600,1),'xe':(100,1),'vf':(800,1),'vg':(1,1),'xh':(400,1),'oa':(100,1),'ob':(600,6),'oc':(150,40)}
 if code in ranges:
  ring('Feed gland',(X,2.13,0),.30,.10,'Steel','y',n=6)
  def loop(y,rad,n,step,tag='Bronze'):
   for i in range(n):ring('Inductor',(X,y+i*step,0),rad,.048,tag,'y',rad-.048,n=96,edge=.008)
  def column(x,r,y,top,material,core='Steel'):
   ring('Column barrel',(x,(top+y)/2,0),r,top-y,material,'y',n=48)
   for h in (y,top):
    ring('End ferrule',(x,h,0),r+.043,.083,core,'y',n=48)
    ring('Key',(x,h+(.071 if h>0 else -.071),0),r*.76,.064,'Brushed','y',n=6)
  def feed(x,h,bottom=-.5):
   pipe('Service pipe',[(X,2.18,0),(X,h,0),(x,h,0),(x,bottom,0),(X-1.03,bottom,0)],.058,'Chrome',radius=.147)
  def sensor():
   ring('Thermowell',(X,1.72,0),.074,.80,'Steel','y')
   ring('Thermocouple',(X,1.254,0),.042,.14,'Bronze','y')
  if code in ('vd','xe','vf','vg'):
   pivots['line']=(X,0,0)
   ring('Phase boundary',(X,0,0),.916,.019,'Signal','y',.818,g='line',n=96,edge=.004)
  if code=='vd':
   sensor()
   loop(-1.079,1.113,5,.092)
   for i in range(3):
    ring('Heat sink',(X,1.08+i*.11,0),1.156,.055,'Brushed','y',1.043,n=96)
   feed(X-1.79,2.48,-.904)
   column(X-1.79,.128,-.58,1.86,'Iron')
   for j in range(11):ring('Heat exchanger',(X-1.79,-.48+.22*j,0),.263,.059,'Steel','y',.129)
  elif code=='xe':
   sensor()
   loop(-1.06,1.105,4,.082)
   loop(.986,1.105,4,.082,'Steel')
   for i in (-1,1):
    z=.432*i
    pipe('Split zone controller',[(X-1.025,1.075,z),(X-1.74,1.075,z),(X-1.74,-.937,z),(X-1.025,-.937,z)],.052,'Bronze',radius=.156)
    for h in (.63,-.47):
     ring('Heater tap',(X-1.74,h,z),.128,.241,'Brushed','y',n=6)
     ring('Indicator',(X-1.74,h,z),.138,.046,'Signal','y',.125)
  elif code=='vf':
   sensor()
   loop(-1.074,1.1,3,.076,'Chrome')
   feed(X-1.69,2.46,-.99)
   column(X-1.69,.172,-.639,.369,'Brushed')
   for j in range(9):ring('Directional cooling',(X-1.69,-.58+j*.11,0),.223,.048,'Bronze','y',.173)
   ring('Hot zone',(X,1.148,0),1.14,.347,'Iron','y',1.044,n=96)
   loop(1.02,1.203,4,.084)
  elif code=='vg':
   # Metered solvent injection and bottom draw
   feed(X-1.785,2.506,-1.064)
   column(X-1.785,.153,.104,1.98,'Glass')
   ring('Pipette',(X-1.785,1.02,0),.073,1.811,'Porcelain','y')
   for i in range(14):box('Dose',(X-1.785,.25+i*.119,.154),(.187 if i%5==0 else .081,.014,.011),'Ink',.002)
   ring('Stopcock',(X-1.785,-.418,0),.145,.365,'Steel')
   box('Tap',(X-1.785,-.418,.234),(.478,.093,.089),'Signal',.022)
   ring('Injector',(X,1.74,0),.059,.816,'Steel','y')
  elif code=='xh':
   sensor()
   for i in (-1,1):
    y=.064+i*.966
    ring('Bobbin',(X,y,0),1.13,.384,'Iron','y',1.04,n=96)
    loop(y-.137,1.183,5,.068)
    for j in (-1,1):ring('Cheek',(X,y+j*.206,0),1.184,.04,'Black','y',1.054,n=96)
   pipe('Pickup return',[(X-1.17,1.03,0),(X-1.688,1.03,0),(X-1.688,-.9,0),(X-1.17,-.9,0)],.05,'Chrome',radius=.12)
   column(X-1.688,.099,-.224,.34,'Black')
  elif code=='oa':
   for h in (-.989,1.166):loop(h,1.105,3,.075,'Steel')
   for z in (-.38,.38):
    pipe('Bath return',[(X-1.021,1.228,z),(X-1.692,1.228,z),(X-1.692,-.92,z),(X-1.021,-.92,z)],.059,'Chrome',radius=.136)
    ring('Bath port',(X-1.692,.162,z),.117,1.185,'Brushed','y')
   ring('Optical probe',(X,1.775,0),.142,.664,'Black','y')
   ring('Probe tip',(X,1.385,0),.108,.143,'Signal','y')
  elif code=='ob':
   sensor()
   loop(-1.096,1.105,6,.081)
   for z in (-.355,.355):
    pipe('Resistance leads',[(X-1.044,-.929,z),(X-1.72,-.929,z),(X-1.72,1.65,z)],.042,'Bronze',radius=.125)
    ring('Insulator',(X-1.72,1.399,z),.132,.459,'Porcelain','y')
    ring('Binding post',(X-1.72,1.729,z),.11,.185,'Signal' if z>0 else 'Iron','y',n=8)
   box('Feed block',(X-1.72,.88,0),(.337,.392,1.081),'Steel',.051)
  else:
   feed(X-1.817,2.524,-.836)
   column(X-1.817,.211,-.598,.939,'Iron')
   ring('Gas inlet',(X-1.817,1.416,0),.139,.34,'Brushed')
   ring('Regulator',(X-1.817,1.416,.224),.207,.076,'Signal','z',.114)
   for h in (-.442,.78):ring('Retainer',(X-1.817,h,0),.235,.056,'Chrome','y',.209)
 elif code in ('va','vb','vc'):

  ring('Roof gland',(X,2.13,0),.30,.10,'Steel','y',n=6)
  if code=='va':
   ring('Equilibrium meniscus',(X,-.1,0),.925,.027,'Signal','y',.805,n=96)
   for j in range(4):
    ring('Heater winding',(X,-.944+j*.082,0),1.079,.041,'Bronze','y',1.039,n=96)
   # Vapour recirculation jacket
   pipe('Chilled loop',[(X,2.17,0),(X,2.51,0),(X-1.72,2.51,0),(X-1.72,-.59,0),(X-1.03,-.59,0)],.064,'Chrome',radius=.19)
   for y,r,h,tag in [(1.6,.19,.1,'Iron'),(.63,.153,1.84,'Steel'),(-.34,.19,.1,'Iron')]:
    ring('Condenser',(X-1.72,y,0),r,h,tag,'y')
   for i in range(10):ring('Cooling fin',(X-1.72,-.18+i*.18,0),.216,.034,'Brushed','y',.148)
  elif code=='vb':
   for j in range(5):
    y=-.9+.489*j
    # Perforated trays with nine passages in the central zone
    ring('Tray rim',(X,y,0),.923,.067,'Steel','y',.84,n=96)
    for side in (-1,1):
     ring('Downcomer',(X+side*.749,y+.038,.1),.102,.182,'Chrome','y',.078,n=28)
    for a in (-1,0,1):
     for b in (-1,0,1):
      ring('Bubble cap',(X+a*.34,y+.032,b*.32),.142,.075,'Brushed','y',.084,n=28)
    for d in (-.48,-.16,.16,.48):
     box('Tray support',(X,y,d),(1.35,.046,.033),'Steel',.005)
    ring('Stage index',(X,y,0),1.054,.026,'Signal' if j==2 else 'Brushed','y',1.037,n=96)
   pipe('Reflux',[(X,2.17,0),(X,2.51,0),(X-1.69,2.51,0),(X-1.69,1.285,0),(X-1.015,1.285,0)],.061,'Bronze')
   for j in range(6):ring('Condenser block',(X-.28-.17*j,2.51,0),.139,.117,'Steel','x')
   pipe('Return',[(X-1.02,-1.051,0),(X-1.68,-1.051,0),(X-1.68,-.20,0),(X-1.014,-.20,0)],.059,'Chrome')
   for j in range(4):ring('Reboiler',(X-1.68,-.824+.14*j,0),.15,.105,'Bronze','y')
  else:
   pivots['line']=(X,0,0)
   ring('Phase boundary',(X,0,0),.928,.022,'Signal','y',.814,g='line',n=96,edge=.004)
   for idx,level in enumerate([.877,-.98]):
    pipe('Sampling arm',[(X-1.015,level,0),(X-1.745,level,0),(X-1.745,level-.32,0)],.068,'Chrome')
    for j,mat in enumerate(['Iron','Signal','Steel']):
     ring('Sampling tap',(X-1.5,level+.09*j,0),.137,.073,mat,'y',n=8)
    ring('Drain',(X-1.745,level-.32,0),.098,.12,'Brushed','y',.043)
   ring('Temperature well',(X,2.286,0),.111,.213,'Signal','y')
 elif not vessel:
  pivots['piston']=(X,.8,0)
  for h,r,w,m in [(.845,.934,.09,'Signal'),(.965,.932,.15,'Steel'),(1.058,.932,.036,'Black'),(1.109,.935,.066,'Chrome'),(1.188,.425,.092,'Iron')]:
   ring('Piston / '+m,(X,h,0),r,w,m,'y',g='piston',n=80)
  ring('Drive ring',(X,.962,0),1.102,.142,'Brushed','y',1.045,g='piston',n=96)
  ring('Drive index',(X,.891,0),1.105,.026,'Signal','y',1.044,g='piston',n=96)
  ring('Port cap',(X,2.117,0),.305,.074,'Steel','y',n=6)
  if code=='ic':
   pivots['line']=(X,0,0)
   ring('Meniscus',(X,0,0),.927,.013,'Signal','y',.80,g='line',n=96,edge=.002)
  if code=='he':
   pivots['core']=(X,0,0)
   ring('Ice layer',(X,0,0),.904,1,'Porcelain','y',g='core',n=96,edge=.014)
   for j in range(24):
    a=j*pi/12
    ring('Ice graduation',(X+.905*sin(a),0,.905*cos(a)),.013,.92,'Brushed','y',g='core',n=12)
 else:
  pivots['rotor']=(X,0,0)
  ring('Spindle',(X,1.57 if code=='hh' else .736,0),.079,1.28 if code=='hh' else 2.98,'Chrome','y',g='rotor')
  ring('Motor',(X,2.25,0),.34,.21,'Iron','y',n=64)
  if code=='hh':
   for y,r,h,mat in [(-.38,.51,1.56,'Steel'),(.40,.56,.15,'Black'),(.53,.55,.11,'Brushed'),(.68,.18,.19,'Chrome')]:
    ring('Bomb vessel',(X,y,0),r,h,mat,'y',n=80)
   ring('Drive crown',(X,.962,0),.805,.072,'Chrome','y',g='rotor',n=96)
   for x in [-.721,.721]:ring('Stir bar',(X+x,-.03,0),.046,1.9,'Signal','y',g='rotor')
  else:
   for j in range({'hf':2,'hg':3,'hi':4}[code]):
    y=-.678+.325*j
    o=box('Impeller',(X,y,0),(1.25,.122,.072),'Brushed',.019,'rotor')
    o.rotation_euler.y=j*pi/3
    ring('Coupling',(X,y,0),.138,.157,'Signal','y',g='rotor',n=36)
   ring('Liquid level',(X,.62,0),.92,.027,'Chrome','y',.845,n=96)
 for side in (-1,1):
  for j in range(21):
   box('Graduation',(X+side*.701,-1.19+.1*j,.863),(.19 if j%5==0 else .083,.014,.01),'Ink',.002)
 for side in ([-1,1] if code in ('ib','id','hc','hi','ie') else [-1]):
  x=X+side*.764
  ring('Valve socket',(x,1.97,0),.161,.34,'Brushed','y',n=6)
  ring('Flow key',(x,2.18,0),.21,.099,'Signal' if side<0 else 'Iron','y',n=32)
  ring('Pin',(x,2.25,0),.048,.071,'Steel','y',n=6)
 if right_cell:
  pipe('Signal line',[(X-.62,1.73,-.755),(X-.62,2.145,-.755),(-6.05,2.145,-.755),(-6.05,1.33,-.755),(-6.05,1.33,-.48)],.056,'Bronze',radius=.103)
  for x in (-4.72,-5.67):ring('Union',(x,2.145,-.755),.106,.18,'Brushed','x',n=6)
 else:
  pipe('Signal line',[(X+.81,1.73,-.422),(X+.81,2.151,-.422),(.921,2.151,-.422),(.921,.891,-.422)],.065,'Bronze',radius=.158)
  for x in (-1.012,.567):ring('Union',(x,2.151,-.422),.115,.181,'Steel','x',n=6)
 plate(en,(X,-1.445,1.411),1.966,.226)
 if code not in ranges and code not in ('ib','hj','hg','id','va','vb'):
  for j in range(3 if code in ('hb','hd','hh') else 2):
   ring('Thermal jacket',(X,-1.157+.071*j,0),1.09,.054,'Bronze' if code!='ic' else 'Steel','y',1.041,n=96,edge=.011)
 if code=='hj':
  for j in range(4):ring('Load disc',(X,2.224+.095*j,0),.55,.078,'Brushed' if j%2 else 'Iron','y',n=64)
 if code in ('vd','vf','xe'):
  # Guard cheeks flank the observation slot. Different furnaces have different zone layouts.
  if code=='vd':
   for side in (-1,1):
    box('Furnace stile',(X+side*1.112,.115,1.122),(.429,2.683,.219),'Iron',.057)
    for j in range(10):
     box('Convector slot',(X+side*1.112,-.867+.21*j,1.239),(.258,.064,.018),'Black',.007)
   box('Bridge',(X,1.51,1.177),(2.737,.294,.196),'Brushed',.04)
   plate('Au   /   Si',(X,1.51,1.297),1.166,.202)
  if code=='xe':
   for side in (-1,1):
    for h in (-.571,.782):
     box('Zone controller',(X+side*1.09,h,1.145),(.33,1.159,.206),'Porcelain',.038)
     for j in (-1,1):screw(X+side*1.09,h+j*.461,1.264)
     box('Ceramic slot',(X+side*1.09,h,1.255),(.109,.704,.016),'Bronze',.006)
  if code=='vf':
   for j in range(4):
    ring('Freeze shoe',(X,-1.169+j*.093,0),1.157,.064,'Steel','y',1.101,n=80)
 elif code=='xh':
  for side in (-1,1):
   box('Magnetic yoke',(X+side*1.048,.047,1.20),(.274,2.76,.363),'Iron',.046)
   for j in range(7):box('Lamination',(X+side*1.048,.047,1.389),(.018,2.64,.017),'Brushed',.003).location.x+=.034*(j-3)
  for h in (-1.066,1.164):
   box('Flux bridge',(X,h,1.389),(2.481,.288,.126),'Steel',.043)
   for side in (-1,1):screw(X+side*1.048,h,1.468)
 elif code=='ob':
  for j in range(4):
   ring('Vacuum jacket',(X,-.944+.12*j,0),1.168,.102,'Porcelain','y',1.105,n=72)
 elif code=='oa':
  for side in (-1,1):
   ring('Optical port',(X+side*1.04,.009,.77),.186,.813,'Black','x')
   ring('Photocell',(X+side*1.268,.009,.77),.217,.192,'Chrome','x')
 if right_cell:
  for obj in list(s.objects):
   if obj.users_collection[0].name.startswith(('02','03')):obj.location.x+=4.49
  if 'line' in pivots:pivots['line']=(X+4.49,0,0)
 group=collection('04 • Calibrated gauges')
 box('Manifold',(1.983,-.078,-.363),(4.277,3.319,.448),'Iron',.12)
 for x in (.293,3.67):
  box('Cast foot',(x,-1.688,-.313),(.71,.128,.974),'Black')
 D=.839
 for x,k,label,step in [(.921,'left',LL,10),(3.038,'right',RR,10)]:
  ring('Gauge stem',(x,.891,-.708),.127,.662,'Chrome')
  square=(code in ('vd','ob') or code in ('oa','xe') and k=='left' or code in ('oc','vf') and k=='right')
  if square:
   box('Meter cassette',(x,D,.219),(2.046,2.017,.80),'Brushed' if code in ('vd','oa','oc') else 'Iron',.098)
   box('Gasket',(x,D,.63),(1.922,1.908,.047),'Black',.023)
   box('Scale face',(x,D,.67),(1.805,1.79,.038),'Porcelain',.024)
   for a in (-1,1):
    for b in (-1,1):screw(x+a*.945,D+b*.936,.636,r=.039)
  else:
   for r,z,w,m in [(.956,.115,.697,'Steel'),(1.022,.472,.17,'Chrome'),(.973,.598,.119,'Iron'),(.887,.673,.032,'Porcelain')]:
    ring('Instrument case',(x,D,z),r,w,m,n=96)
   for j in range(8):screw(x+.935*sin(j*pi/4),D+.935*cos(j*pi/4),.667,r=.029)
  for j in range(51):
   a=(j-25)*pi/37.5
   h=.14 if j%5==0 else .071
   r=.826-h*.5
   o=box('Tick',(x+r*sin(a),D+r*cos(a),.7),(.02 if j%5==0 else .011,h,.012),'Ink',.002)
   o.rotation_euler.y=a
   if j%5==0:text(format(j/50*ranges.get(code,(100,100))[int(k=='right')],'.3g'),(x+.581*sin(a),D+.581*cos(a),.705),.126,'Ink')
  plate(label,(x,D-.566,.701),.922,.208)
  pivots[k]=(x,D,.755)
  box('Needle',(x,D+.295,.755),(.041,1.017,.041),'Signal',.006,k)
  box('Balance',(x,D-.133,.755),(.098,.178,.052),'Ink',.009,k)
  ring('Hub',(x,D,.785),.117,.094,'Brushed',g=k)
  screw(x,D,.847,k,.055)
 group=collection('05 • Three path selector')
 box('Panel',(1.976,-.971,.231),(4.298,1.487,.977),'Black',.066)
 box('Panel lip',(1.976,-.975,.721),(4.202,1.392,.064),'Steel',.035)
 for x in (-.007,3.957):
  for y in (-1.539,-.404):screw(x,y,.759,r=.043)

 A=2.974
 for j,l in enumerate(('I','II','III')):
  a=(j-1)*pi/2
  plate(l,(A+.667*sin(a),-1.153+.499*cos(a),.78),.422,.216)
 plate('MODE',(A,-.399,.785),1.598,.211)
 pivots['selector']=(A,-1.153,.866)
 ring('Knob',(A,-1.153,.866),.383,.208,'Chrome',g='selector')
 ring('Knob face',(A,-1.153,.981),.334,.085,'Black',g='selector')
 for j in range(16):
  a=j*pi/8
  ring('Knurl',(A+.377*cos(a),-1.153+.377*sin(a),.898),.019,.144,'Steel',g='selector',n=8)
 box('Mode key',(A,-.959,1.056),(.062,.284,.059),'Signal',.014,'selector')
 screw(A,-1.153,1.069,'selector')

 A=.921
 pivots['wheel']=(A,-.977,.933)
 ring('Regulator stem',(A,-.977,.855),.244,.208,'Steel')
 ring('Wheel',(A,-.977,1.02),.622,.149,'Black',inner=.466,g='wheel',n=72,edge=.035)
 ring('Rim',(A,-.977,1.098),.58,.019,'Brushed',inner=.541,g='wheel',n=72)
 for j in range(4):
  a=j*pi/2
  o=box('Spoke',(A+.307*sin(a),-.977+.307*cos(a),1.014),(.092,.477,.096),'Brushed',.019,'wheel')
  o.rotation_euler.y=a
 ring('Boss',(A,-.977,1.036),.187,.176,'Chrome',g='wheel',n=6)
 screw(A,-.977,1.137,'wheel',.083)
 ring('Grip',(A,-.44,1.238),.078,.32,'Signal',g='wheel')
 screw(A,-.44,1.402,'wheel',.048)
 if right_cell:
  for obj in list(s.objects):
   if obj.users_collection[0].name.startswith(('04','05')):obj.location.x-=4.058
  for k in ('left','right','selector','wheel'):
   x,y,z=pivots[k];pivots[k]=(x-4.058,y,z)
B.context.view_layer.update()
from glb import export

export(s,name,root/('artifacts/bench/'+name+'.glb'),pivots)
for k,pivot in pivots.items():
 c=place('Motion '+k,None);c.location=P(*pivot);c.empty_display_size=.1
 for o in list(s.objects):
  if o.get('part')==k:o.parent=c;o.matrix_parent_inverse=Matrix.Translation(-c.location)
 for f,(motion,_) in enumerate(frames,1):
  v=motion[k]
  prop='location'
  if k=='core':
   c.location.z,c.scale.z=v
   c.keyframe_insert('scale',frame=f)
  elif k.startswith('planar'):
   c.location=P(*pivot)+P(v[0],v[1],0)
   c.rotation_euler.y=-v[2];c.scale=(v[3],)*3
   c.keyframe_insert('rotation_euler',frame=f);c.keyframe_insert('scale',frame=f)
  elif k.startswith('curve'):
   if len(v)==3:
    c.location=P(*pivot)+P(v[2],0,0);c.keyframe_insert('location',frame=f)
   c.scale=(v[0],1 if v[0] else 0,v[1]);prop='scale'
  elif k.startswith('coat'):c.scale.x=v;prop='scale'
  elif k=='dose':c.scale.z=v;prop='scale'
  elif k.startswith('move'):
   c.location=P(*pivot)+P(*[v if ax==k[4] else 0 for ax in 'XYZ'])
  elif k.startswith('turnX'):c.rotation_euler.x=v;prop='rotation_euler'
  elif k.startswith('turnY'):c.rotation_euler.z=v;prop='rotation_euler'
  elif k in ('catchL','catchR'):c.location.x=pivot[0]+v
  elif k in ('piston','line'):c.location.z=pivot[1]+v
  elif k=='rotor' and code=='hg':c.rotation_euler.x=v;prop='rotation_euler'
  elif k=='rotor':c.rotation_euler.z=v;prop='rotation_euler'
  else:c.rotation_euler.y=-v;prop='rotation_euler'
  c.keyframe_insert(prop,frame=f)
for t,label in [(0,'I'),(3,'End I'),(4,'Readout'),(9,'End II'),(12,'Reset'),(17,'End III'),(19,'Compare')]:s.timeline_markers.new(label,frame=1+t*24)
group=collection('06 • Tracers')
geo=bmesh.new();bmesh.ops.create_icosphere(geo,subdivisions=2,radius=.0365)
data=B.data.meshes.new('Tracer field');geo.to_mesh(data);geo.free()
data.materials.append(M['Ink'])
for poly in data.polygons:poly.use_smooth=True
orange=data.copy();orange.materials[0]=M['Signal']
for i in range(80):
 o=place('Tracer',data)
 o.material_slots[0].link='OBJECT'
 last=None
 colors=[poses[i][3] for _,poses in frames]
 if len(set(colors))>1:
  mat=M['Ink'].copy()
  o.material_slots[0].material=mat
  tint=mat.node_tree.nodes.get('Principled BSDF').inputs['Base Color']
  for f,j in enumerate(colors,1):
   if f==1 or colors[f-2]!=j:
    if f>1:tint.keyframe_insert('default_value',frame=f-1)
    tint.default_value=M['Signal' if j==0 else 'Porcelain' if j==1 else 'Ink'].node_tree.nodes.get('Principled BSDF').inputs['Base Color'].default_value
    tint.keyframe_insert('default_value',frame=f)
  last=1
 for f,(_,particles) in enumerate(frames,1):
  x,y,z,j,size=particles[i]
  if code in newset or code in ranges or code in ('ic','va','vb','vc'):
   o.scale=(size,size,size);o.keyframe_insert('scale',frame=f)
  o.location=P(x,y,z);o.keyframe_insert('location',frame=f)
  if last==None:o.material_slots[0].material=M['Signal' if j==0 else 'Porcelain' if j==1 else 'Ink']
  last=j
for f in range(577,0,-1):
 s.frame_set(f)
 for k,pivot in pivots.items():
  c=B.data.objects['Motion '+k];v=frames[f-1][0][k]
  if k=='core':
   assert abs(c.scale.z-v[1])<1e-5 and abs(c.location.z-v[0])<1e-5
   continue
  if k.startswith('move'):
   assert abs((c.location-P(*pivot)).dot(P(*[1 if ax==k[4] else 0 for ax in 'XYZ']))-v)<1e-5
   continue
  if k.startswith('planar'):
   assert (c.location-P(*pivot)-P(v[0],v[1],0)).length<1e-5 and abs(c.rotation_euler.y+v[2])<1e-5 and abs(c.scale.x-v[3])<1e-5
   continue
  if k.startswith('curve'):
   if len(v)==3:assert abs(c.location.x-pivot[0]-v[2])<1e-5
   assert abs(c.scale.x-v[0])<1e-5 and abs(c.scale.z-v[1])<1e-5
   continue
  actual=c.scale.x if k.startswith('coat') else c.rotation_euler.x if k.startswith('turnX') else c.rotation_euler.z if k.startswith('turnY') else c.scale.z if k=='dose' else c.location.x-pivot[0] if k in ('catchL','catchR') else c.location.z-pivot[1] if k in ('line','piston') else c.rotation_euler.x if k=='rotor' and code=='hg' else c.rotation_euler.z if k=='rotor' else -c.rotation_euler.y
  assert abs(actual-v)<1e-5,(k,f,actual,v)
  if k=='piston':assert -1.195<actual+.8 and actual+1.234<1.48
print('PASS 577 native poses',name)
soft('Large silk',(-3.6,6,5),(0,0,0),840,7.6,4.5)
soft('Bounce',(5,3.2,2.5),(1,0,0),380,4,3)
soft('Rear edge',(1,5,-4),(0,0,0),1090,8,.7)
soft('Strip',(-.3,-3,4),(0,0,0),210,9,.38)
world=B.data.worlds.new('Workshop • split silk')
world.use_nodes=True
s.world=world
env=world.node_tree.nodes.new('ShaderNodeTexEnvironment')
env.image=B.data.images.load(str(maps/'workshop.hdr'))
env.location=(-460,0)
bg=world.node_tree.nodes.get('Background')
world.node_tree.links.new(env.outputs[0],bg.inputs[0])
bg.inputs[1].default_value=.56
cam=B.data.cameras.new('Inspection')
hero=place('Product camera',cam)
hero.location=P(-4.2 if right_cell else 4.7,3.4,18.9)
hero.rotation_euler=(P(.06,-.18,0)-hero.location).to_track_quat('-Z','Y').to_euler()
cam.lens=56 if code in newset or code in ('ia','ib','ic','id','ie','ha','hb','hc','hf','hg','hi') else 61
s.camera=hero
s.frame_set(409 if newset.get(code)=="instrument" else int(24*(16.5 if code=="qg" else 8.75 if code=="qf" else 16.25 if code=="qe" else 15.625 if code=="qd" else 17 if code=='qb' else 15 if code=="qc" else 2))+1)
B.context.view_layer.update()
s.render.filepath='//frames/'+name+'-'
B.ops.file.pack_all()
B.ops.wm.save_as_mainfile(filepath=str(root/('model/'+name+'.blend')),compress=True)
s.render.filepath=str(root/('artifacts/bench/'+name+'.png'))
B.ops.render.render(write_still=True)
