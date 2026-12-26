"""V2 Two-reaction sealed-cell equilibrium comparator. Run with model/coupler.sh at the project root."""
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
for x in (-3.35,3.35):
 for z in (-.71,.71):
  ring('Foot',(x,-2.47,z),.237,.18,'Rubber','y')
  ring('Seat',(x,-2.34,z),.225,.15,'Chrome','y',n=6)
box('Plinth',(0,-2.075,0),(8.66,.46,2.28),'Iron',.096)
box('Rail',(0,-1.81,0),(8.55,.12,2.2),'Brushed',.04)
plate('COUPLED   /   05.06',(-3.01,-2.066,1.15),2.25,.32)
plate('675.65 K',(3.29,-2.066,1.15),1.43,.32)
plate('NH4I     /     NH3   +   HI',(.32,-2.066,1.15),3.65,.32)
for x in (-1.65,2.13):
 for j in range(6):box('Vent',(x+.055*j,-2.07,1.15),(.023,.16,.025),'Black',.004)

group=collection('02 • Fixed volume quartz cell / thermowell')
X=-2.227
ring('Fused silica',(X,.054,0),1.086,2.86,'Glass','y',1.039,n=120)
box('Diffuser',(X,.068,-1.098),(2.19,2.78,.067),'Ivory',.015)
for h,r,w,m in [(-1.59,1.25,.31,'Iron'),(-1.433,1.22,.106,'Chrome'),(-1.35,1.16,.072,'Black'),(1.444,1.134,.089,'Black'),(1.53,1.231,.139,'Brushed'),(1.661,1.21,.123,'Steel'),(1.743,1.003,.052,'Chrome')]:
 ring('Compression head',(X,h,0),r,w,m,'y',n=88,edge=.018)
for h in [-1.177,1.25]:
 ring('Heater jacket',(X,h,0),1.135,.231,'Steel','y',1.089,n=88)
 ring('Insulator',(X,h,0),1.144,.075,'Signal','y',1.134,n=88)
for j in range(12):
 a=2*pi*(j+.5)/12
 for h in (-1.368,1.752):
  ring('Flange bolt',(X+1.117*sin(a),h,1.117*cos(a)),.064,.097,'Chrome','y',n=6)
for side in (-1,1):
 x=X+1.26*side
 for z in (-.342,.342):
  ring('Guide',(x,.084,z),.056,3.514,'Chrome','y')
  for h in (-1.51,1.541):
   box('Lug',(x-.115*side,h,z),(.501,.206,.245),'Brushed',.046)
   ring('Nut',(x,h+.157,z),.116,.108,'Steel','y',n=6)
ring('Thermowell',(X-.407,.823,0),.042,1.453,'Steel','y')
ring('Sensor',(X-.407,.089,0),.066,.202,'Bronze','y')
for xp in [X-.407,X+.407]:
 for h,r,w,m in [(1.829,.201,.171,'Black'),(1.93,.183,.116,'Steel'),(2.053,.119,.145,'Bronze')]:
  ring('Feedthrough',(xp,h,0),r,w,m,'y',n=8)
pipe('RTD sheath',[(X-.407,2.114,0),(X-.407,2.24,0),(X-.407,2.24,-.57),(X-.407,1.77,-.57)],.048,'Iron')
pipe('Manometer line',[(X+.407,2.114,0),(X+.407,2.24,0),(X+.407,2.24,-.949),(-.528,2.24,-.949),(-.528,.891,-.949),(3.038,.891,-.949)],.056,'Bronze',radius=.16)
for h in (.544,1.636):ring('Compression fitting',(-.528,h,-.949),.112,.176,'Steel','y',n=6)
for h in [-.68,-.36,-.04,.28,.6,.92]:
 for j in range(4):
  a=-.91
  o=box('Window graduation',(X+1.097*sin(a),h-.08*j,1.097*cos(a)),(.178 if not j else .08,.018,.013),'Ink',.002)
  o.rotation_euler.y=a
group=collection('03 • Excess solid ammonium iodide')
ring('Crucible',(X,-1.21,0),.988,.265,'Porcelain','y',n=80)
ring('Lip',(X,-1.049,0),.987,.09,'Iron','y',.898,n=80)
for j in range(119):
 a=j*2.399963
 r=.864*sqrt(j/119)
 h=.29-.18*(r/.864)**2+.11*abs(sin(7*a))
 o=box('Salt',(X+r*cos(a),-1.018+h*.41,r*sin(a)),(.144,h,.14),'Ivory' if j%3 else 'Porcelain',.01)
 o.rotation_euler=(.51*cos(a),.47*sin(a),a)
plate('NH4I    /    SOLID',(X,-1.532,1.25),1.681,.234)
plate('FIXED   VOLUME',(X,1.546,1.241),1.71,.226)
group=collection('04 • Independent pressure gauges')
box('Manifold',(1.983,-.078,-.363),(4.277,3.319,.448),'Iron',.12)
for x in (.293,3.67):
 box('Cast foot',(x,-1.688,-.313),(.71,.128,.974),'Black')
D=.839
for x,k,label,step in [(.921,'total','P  /  kPa',12),(3.038,'partial','HI  /  kPa',6)]:
 ring('Gauge stem',(x,.891,-.708),.127,.662,'Chrome')
 for r,z,w,m in [(.956,.115,.697,'Steel'),(1.022,.472,.17,'Chrome'),(.973,.598,.119,'Iron'),(.887,.673,.032,'Porcelain')]:
  ring('Instrument case',(x,D,z),r,w,m,n=96)
 for j in range(8):screw(x+.935*sin(j*pi/4),D+.935*cos(j*pi/4),.667,r=.029)
 for j in range(51):
  a=(j-25)*pi/37.5
  h=.14 if j%5==0 else .071
  r=.826-h*.5
  o=box('Tick',(x+r*sin(a),D+r*cos(a),.7),(.02 if j%5==0 else .011,h,.012),'Ink',.002)
  o.rotation_euler.y=a
  if j%5==0:text(str(j//5*step),(x+.581*sin(a),D+.581*cos(a),.705),.126,'Ink')
 plate(label,(x,D-.566,.701),.922,.208)
 pivots[k]=(x,D,.755)
 box('Needle',(x,D+.295,.755),(.041,1.017,.041),'Signal',.006,k)
 box('Balance',(x,D-.133,.755),(.098,.178,.052),'Ink',.009,k)
 ring('Hub',(x,D,.785),.117,.094,'Brushed',g=k)
 screw(x,D,.847,k,.055)
group=collection('05 • Trial selector / HI consumption')
box('Panel',(1.976,-.971,.231),(4.298,1.487,.977),'Black',.066)
box('Panel lip',(1.976,-.975,.721),(4.202,1.392,.064),'Steel',.035)
for x in (-.007,3.957):
 for y in (-1.539,-.404):screw(x,y,.759,r=.043)
A=.663
for j,l in enumerate(('XY','Y','X')):
 a=(j-1)*pi/3
 plate(l,(A+.561*sin(a),-1.118+.561*cos(a),.78),.306,.216)
pivots['valve']=(A,-1.118,.866)
ring('Knob',(A,-1.118,.866),.383,.208,'Chrome',g='valve')
ring('Knob face',(A,-1.118,.981),.334,.085,'Black',g='valve')
for j in range(16):
 a=j*pi/8
 ring('Knurl',(A+.377*cos(a),-1.118+.377*sin(a),.898),.019,.144,'Steel',g='valve',n=8)
box('Mode key',(A,-.924,1.056),(.062,.284,.059),'Signal',.014,'valve')
screw(A,-1.118,1.069,'valve')
plate('HI   /   y    kPa',(2.65,-.528,.784),2.278,.246)
box('Scale',(2.636,-1.024,.789),(2.417,.529,.046),'Porcelain')
for j in range(41):
 x=1.55+j*.054
 box('Etch',(x,-.852,.82),(.017 if j%10==0 else .01,.155 if j%10==0 else .083,.012),'Ink',.002)
 if j%10==0:text(str(3*j//10),(x,-1.122,.825),.144,'Ink')
ring('Slide',(2.63,-1.434,.815),.038,2.482,'Chrome','x')
pivots['cursor']=(1.55,-1.434,.815)
box('Follower',(1.55,-1.434,.832),(.184,.136,.072),'Black',.014,'cursor')
box('Reading',(1.55,-1.132,.877),(.031,.586,.04),'Signal',.005,'cursor')
screw(1.55,-1.434,.892,'cursor',.038)
B.context.view_layer.update()
from glb import export
export(s,'coupler',root/'artifacts/coupler.glb',pivots)
def state(t):
 def e(a,b):
  x=max(0,min(1,(t-a)/(b-a)))
  return x**3*(10-15*x+6*x*x)
 m=e(5,7)+e(13,15)-2*e(21,24)
 a=100*sqrt(.22086*(1+2*.13694))
 b=a*2*.13694/(1+2*.13694)
 x=a*(e(1,3)-e(20,22))-(a-b)*(e(12,14)-e(16,17))
 y=b*(e(1,3)-e(4,6)+e(7,9)-e(20,22))
 return dict(total=(2*x-60)*pi/90,partial=(x-y-30)*pi/45,cursor=.18*y,valve=(m-1)*pi/3)
for k,pivot in pivots.items():
 c=place('Motion '+k,None);c.location=P(*pivot);c.empty_display_size=.1
 for o in list(s.objects):
  if o.get('part')==k:o.parent=c;o.matrix_parent_inverse=Matrix.Translation(-c.location)
 for f in range(1,578):
  v=state((f-1)/24)[k]
  prop='location'
  if k in ('valve','total','partial'):c.rotation_euler.y=v;prop='rotation_euler'
  else:c.location.x=pivot[0]+v
  c.keyframe_insert(prop,frame=f)
for t,label in [(0,'Evacuated cell'),(3,'Common solution'),(4,'Pressure'),(9,'Vary y'),(12,'HI ledger'),(17,'Vary x'),(19,'Verify both')]:s.timeline_markers.new(label,frame=1+t*24)
for f in range(577,0,-1):
 s.frame_set(f)
 part=lambda k:B.data.objects['Motion '+k]
 x=(60+part('total').rotation_euler.y*90/pi)/2
 h=30+part('partial').rotation_euler.y*45/pi
 y=(part('cursor').location.x-1.55)/.18
 assert abs(x-y-h)<.00001 and h>-.00001 and y>-.00001
 if f in [73,97,217,289,409,457]:
  assert abs(x*h/10000-.22086)<1e-6 and abs(y/(2*h)-.13694)<1e-6
print('Verified 577 native frames')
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
hero.location=P(4.7,3.4,18.9)
hero.rotation_euler=(P(.06,-.18,0)-hero.location).to_track_quat('-Z','Y').to_euler()
cam.lens=61
s.camera=hero
s.frame_set(24*9+1)
B.context.view_layer.update()
s.render.filepath='//frames/coupler-'
B.ops.file.pack_all()
B.ops.wm.save_as_mainfile(filepath=str(root/'model/coupler.blend'),compress=True)
s.render.filepath=str(root/'artifacts/bench/coupler.png')
B.ops.render.render(write_still=True)
