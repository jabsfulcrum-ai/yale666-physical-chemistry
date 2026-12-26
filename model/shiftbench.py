"""V2 Isothermal equilibrium shift bench. Run with model/shiftbench.sh at the project root."""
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
plate('SHIFT    /    05.05',(-3.01,-2.066,1.15),2.25,.32)
plate('773.15 K',(3.29,-2.066,1.15),1.43,.32)
plate('CH4     /     C   +   2 H2',(.32,-2.066,1.15),3.65,.32)
for x in (-1.65,2.13):
 for j in range(6):box('Vent',(x+.055*j,-2.07,1.15),(.023,.16,.025),'Black',.004)

group=collection('02 • Metered inert gas supply')
G=-3.49
for y,r,w,m in [(-.305,.556,2.756,'Brushed'),(-1.633,.595,.19,'Black'),(-.4,.564,.986,'Black'),(.837,.575,.114,'Signal'),(1.082,.529,.148,'Chrome'),(1.173,.429,.123,'Brushed'),(1.257,.338,.082,'Steel'),(1.347,.215,.143,'Bronze'),(1.49,.196,.164,'Iron'),(1.658,.073,.214,'Chrome'),(1.782,.295,.097,'Signal')]:
 ring('Gas cylinder',(G,y,0),r,w,m,'y',n=72,edge=.015)
for j in range(8):
 a=j*pi/4
 ring('Valve grip',(G+.28*cos(a),1.78,.28*sin(a)),.043,.105,'Signal','y',n=12)
for y in (-1.16,.32):
 ring('Mounting clamp',(G,y,0),.59,.114,'Steel','y',n=64)
 box('Clamp bridge',(G,y,.581),(.39,.17,.081),'Black',.011)
 for x in (-.105,.105):screw(G+x,y,.631,r=.037)
text('Ar',(G,-.277,.576),.351,'Porcelain')
text('INERT',(G,-.643,.577),.121,'Porcelain')
pipe('Feed manifold',[(G,1.49,0),(-2.716,1.49,0),(-2.716,-1.584,0),(-2.28,-1.584,0)],.052,'Bronze')
for y in (1.228,-1.307):ring('Ferrule',(-2.716,y,0),.087,.17,'Chrome','y',n=8)

group=collection('03 • Reaction cell / guided diaphragm')
X,Y=-1.643,-1.58
ring('Borosilicate tube',(X,Y+1.66,0),.825,3.32,'Glass','y',.783,n=96)
for y in (-1.663,1.823):
 ring('Head flange',(X,y,0),.926,.166,'Steel','y',n=80)
 ring('Heater trim',(X,y+.098,0),.882,.038,'Chrome','y',n=80)
 for j in range(12):
  a=j*pi/6
  ring('Socket',(X+.84*sin(a),y+.134,.84*cos(a)),.051,.046,'Chrome','y',n=6)
for x in (-.832,.832):ring('Tie rod',(X+x,.08,.06),.036,3.39,'Chrome','y')
box('Backdrop',(X,.08,-.861),(1.61,3.34,.067),'Ivory')
ring('Seal',(X,1.967,0),.378,.117,'Black','y')
ring('Gland',(X,2.047,0),.291,.073,'Brushed','y',n=8)
pivots['ram']=(X,Y,0)
for h,r,w,m in [(.035,.765,.07,'Chrome'),(.092,.781,.044,'Rubber'),(.153,.773,.078,'Brushed'),(.21,.781,.036,'Rubber'),(.263,.765,.073,'Steel'),(.318,.35,.036,'Chrome')]:
 ring('Piston',(X,Y+h,0),r,w,m,'y',g='ram',n=64,edge=.004)
pivots['stem']=(X,1.74,0)
ring('Piston spindle',(X,1.24,0),.153,1,'Chrome','y',g='stem',n=48,edge=0)
ring('Carbon bed',(X,Y+.024,0),.761,.048,'Black','y',n=72)
for j in range(37):
 a=j*2.399
 r=.68*sqrt(j/37)
 ring('Graphite',(X+r*cos(a),Y+.05,r*sin(a)),.082,.068+.06*abs(sin(j)),'Iron','y',n=6)
box('Scale rail',(X-.696,-.07,.688),(.37,3.137,.119),'Steel',.021)
box('V scale',(X-.696,-.07,.766),(.323,3.103,.046),'Porcelain',.011)
for j in range(39):
 y=Y+j*.08
 box('Tick',(X-.573,y,.797),(.13 if j%4==0 else .069,.013,.012),'Ink',.002)
 if j%4==0:text(str(j*5),(X-.741,y,.797),.104,'Ink')
text('L',(X-.704,1.576,.73),.132,'Ivory')
box('Read edge',(X-.538,Y,.871),(.363,.04,.05),'Signal',.007,'ram')
box('Latch bar',(X+.659,Y+.171,.754),(.293,.122,.125),'Black',.011,'ram')
screw(X+.659,Y+.171,.845,'ram',.044)
lockY=Y+.016*(1+sqrt(.421/(.421+4.053)))*8.314462618*773.15/101.325+.171
pivots['latch']=(-.433,lockY,.758)
box('Lock pin',(-.433,lockY,.758),(.337,.078,.077),'Signal',.009,'latch')
box('Pin guide',(-.337,lockY,.758),(.221,.173,.169),'Steel')
screw(-.337,lockY,.856,r=.038)
group=collection('04 • Independent pressure gauges')
box('Manifold',(1.983,-.078,-.363),(4.277,3.319,.448),'Iron',.12)
for x in (.293,3.67):
 box('Cast foot',(x,-1.688,-.313),(.71,.128,.974),'Black')
pipe('Sample line',[(X,-1.672,-.37),(X,-1.672,-.998),(.955,-1.672,-.998),(.955,.89,-.998),(3.005,.89,-.998),(3.005,.89,-.354)],.053)
D=.839
for x,k,label,step in [(.921,'total','P  /  kPa',20),(3.038,'partial','H2  /  kPa',6)]:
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
group=collection('05 • Mode valve / conversion')
box('Panel',(1.976,-.971,.231),(4.298,1.487,.977),'Black',.066)
box('Panel lip',(1.976,-.975,.721),(4.202,1.392,.064),'Steel',.035)
for x in (-.007,3.957):
 for y in (-1.539,-.404):screw(x,y,.759,r=.043)
A=.663
for j,l in enumerate(('P-','P','V')):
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
plate('CH4   /   CONVERSION   %',(2.65,-.528,.784),2.278,.246)
box('Scale',(2.636,-1.024,.789),(2.417,.529,.046),'Porcelain')
for j in range(41):
 x=1.55+j*.054
 box('Etch',(x,-.852,.82),(.017 if j%10==0 else .01,.155 if j%10==0 else .083,.012),'Ink',.002)
 if j%10==0:text(str(25+j/2).split('.')[0],(x,-1.122,.825),.144,'Ink')
ring('Slide',(2.63,-1.434,.815),.038,2.482,'Chrome','x')
pivots['cursor']=(1.55,-1.434,.815)
box('Follower',(1.55,-1.434,.832),(.184,.136,.072),'Black',.014,'cursor')
box('Reading',(1.55,-1.132,.877),(.031,.586,.04),'Signal',.005,'cursor')
screw(1.55,-1.434,.892,'cursor',.038)
B.context.view_layer.update()
from glb import export
export(s,'shiftbench',root/'artifacts/shiftbench.glb',pivots)
def state(t):
 def e(a,b):
  x=max(0,min(1,(t-a)/(b-a)))
  return x**3*(10-15*x+6*x*x)
 m=e(6,7)+e(14,15)-2*e(22,24)
 x=e(1,3)-e(4,6)
 g=e(7,9)-e(12,14)
 q=e(16,17)-e(19,21)
 k=.421;p=101.325*(1-x*.5)
 a=2*k*(1+g)/(sqrt((k*g)**2+4*(4*p/100+k)*k*(1+g))+k*g)
 p*=1+q/(1+a)
 n=1+a+g+q
 L=.016*n*8.314462618*773.15/p
 return dict(ram=L,stem=2.995-L,total=(p-100)*pi/150,partial=(p*2*a/n-30)*pi/45,cursor=10.8*(a-.25),valve=(m-1)*pi/3,latch=-.242*(e(15,16)-e(21,22)))
for k,pivot in pivots.items():
 c=place('Motion '+k,None);c.location=P(*pivot);c.empty_display_size=.1
 for o in list(s.objects):
  if o.get('part')==k:o.parent=c;o.matrix_parent_inverse=Matrix.Translation(-c.location)
 for f in range(1,578):
  v=state((f-1)/24)[k]
  prop='location'
  if k in ('valve','total','partial'):c.rotation_euler.y=v;prop='rotation_euler'
  elif k=='stem':c.scale.z=v;prop='scale'
  elif k=='ram':c.location.z=pivot[1]+v
  else:c.location.x=pivot[0]+v
  c.keyframe_insert(prop,frame=f)
for t,label in [(0,'Initial'),(3,'Expand'),(4,'Pressure'),(9,'Constant pressure'),(12,'Compare'),(17,'Rigid'),(19,'Total pressure')]:s.timeline_markers.new(label,frame=1+t*24)
for f in range(577,0,-1):
 s.frame_set(f)
 part=lambda k:B.data.objects['Motion '+k]
 p=100+part('total').rotation_euler.y*150/pi
 h=30+part('partial').rotation_euler.y*45/pi
 V=(part('ram').location.z-Y)/.016
 a=(part('cursor').location.x-1.55)/10.8+.25
 assert abs(h*h/(100*.421)*V/(8.314462618*773.15)-(1-a))<.00001
 assert abs(V*.016+part('stem').scale.z-2.995)<.00001 and part('stem').scale.z>0
 assert 50<p<180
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
s.render.filepath='//frames/shiftbench-'
B.ops.file.pack_all()
B.ops.wm.save_as_mainfile(filepath=str(root/'model/shiftbench.blend'),compress=True)
s.render.filepath=str(root/'artifacts/bench/shiftbench.png')
B.ops.render.render(write_still=True)
