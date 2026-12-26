"""V2 Gibbs tangent comparator. Run with model/tangent.sh at the project root."""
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
for x in (-3.25,3.25):
 for z in (-.72,.72):
  ring('Foot',(x,-2.55,z),.235,.18,'Rubber','y')
  ring('Seat',(x,-2.41,z),.21,.16,'Chrome','y',n=6)
box('Plinth',(0,-2.17,0),(8.4,.42,2.35),'Iron',.12)
box('Lip',(0,-1.94,0),(8.24,.1,2.27),'Brushed',.035)
plate('G I B B S    /    05.01',(-2.51,-2.17,1.18),2.65,.33)
for i in range(49):box('Scale',(.35+i*.07,-2.18,1.18),(.013,.2 if i%4==0 else .09,.01),'Signal' if i%8==0 else 'Ivory',.003)
for side in (-1,1):
 x=side*3.77
 for r,y,h,m in [(.235,-1.76,.26,'Steel'),(.153,.08,3.73,'Chrome'),(.226,1.91,.19,'Iron'),(.16,2.19,.16,'Chrome')]:ring('Post',(x,y,-.22),r,h,m,'y')
box('Bridge',(0,2.055,-.22),(8.15,.22,1.13),'Brushed',.06)
box('Inlay',(0,2.06,.36),(7.22,.09,.045),'Black',.018)
box('Back',(0,0,-.66),(7.38,3.84,.35),'Black',.08)
for x in (-3.42,3.42):
 for y in (-1.68,1.68):screw(x,y,-.48)



from math import log,atan
RT=8.314*300/1000
def state(x,q=.5):
 return RT*(x*log(x/q)+(1-x)*log((1-x)/(1-q))),RT*log(x*(1-q)/(q*(1-x)))
X,Y,SX,SY=-3.005,-.95,3.36,.82
center=X+SX/2
group=collection('02 / calibrated guide plate')
box('Casting',(-1.43,0,-.198),(4.17,3.56,.56),'Iron',.092)
box('Nickel surround',(-1.43,0,.097),(4.063,3.43,.10),'Brushed',.046)
box('Coordinate glass',(-1.43,0,.151),(3.914,3.29,.061),'Porcelain',.029)
for x in (-3.29,.43):
 for y in (-1.54,1.54):screw(x,y,.21,r=.058)
# Coordinate axes and exact equal increments, primary and vernier ticks
for j in range(11):
 x=X+j*.1*SX
 box('Vertical ruling',(x,Y+1.025,.187),(.019 if j==0 else .008,2.05,.007),'Ink' if j==0 else 'Brushed',.001)
 if j%2==0:text(f'{j/10:.1f}',(x,Y-.165,.2),.117,'Ink')
for j in range(51):
 x=X+j*.02*SX
 box('Abscissa',(x,Y-.031,.202),(.012,.096 if not j%5 else .049,.012),'Ink',.003)
for j in range(6):
 y=Y+SY*j/2
 box('Energy ruling',(center,y,.194),(SX,.017 if j==0 else .008,.006),'Ink' if j==0 else 'Brushed',.001)
 text(f'{j/2:.1f}',(X-.166,y,.197),.106,'Ink')
for j in range(26):box('Energy tick',(X-.037,Y+.1*SY*j,.204),(.084 if j%5==0 else .042,.013,.012),'Ink',.002)
plate('G - Gmin   /   kJ',(-2.51,-1.418,.208),1.496,.227)
plate('EXTENT   /   mol',(-.633,-1.418,.208),1.448,.227)
# Tool-steel interchangeable cams; parameter and curvature match the analytic tangent
for j,q in enumerate([.5,.3,.7]):
 key='track'+str(j)
 coords=[(X+x*SX,Y+state(x,q)[0]*SY,.247) for x in [.05+.9*k/120 for k in range(121)]]
 data=B.data.curves.new(key,'CURVE');data.dimensions='3D';data.resolution_u=1
 data.bevel_depth=.039;data.bevel_resolution=3;data.use_fill_caps=True
 spl=data.splines.new('POLY');spl.points.add(len(coords)-1)
 for m,v in zip(spl.points,coords):m.co=(*P(*v),1)
 place('Gibbs guide '+key,data,'Black',key)
 for x,y,z in [coords[0],coords[-1]]:
  ring('End bushing',(x,y,.226),.064,.088,'Steel',g=key)
  ring('End index',(x,y,.27),.034,.016,'Chrome',g=key,n=6)
 ring('Balance datum',(X+q*SX,Y,.231),.083,.057,'Signal',inner=.046,g=key)
# Chrome linear travel with guide collar and follower
group=collection('03 / mechanical tangent follower')
for y in (1.378,1.531):
 ring('Precision shaft',(center,y,.389),.042,3.314,'Chrome','x')
 for d in (-1,1):ring('Shoulder',(center+1.64*d,y,.389),.077,.124,'Steel','x')
for d in (-1,1):
 box('Shaft mount',(center+d*1.645,1.45,.292),(.15,.316,.237),'Iron',.023)
 screw(center+d*1.645,1.45,.427,r=.042)
pivots['trolley']=(center,1.46,.392)
box('Trolley saddle',(center,1.46,.392),(.239,.328,.24),'Black',.03,'trolley')
box('Trolley cap',(center,1.46,.519),(.182,.284,.04),'Brushed',.013,'trolley')
screw(center,1.46,.553,'trolley',.048)
ring('Vertical spindle',(center,.135,.38),.032,2.544,'Chrome','y',g='trolley')
box('Vertical guide cursor',(center,-1.017,.373),(.072,.166,.069),'Signal',.012,'trolley')
pivots['probe']=(center,Y,.435)
ring('Slide bush',(center,Y,.38),.08,.218,'Iron','y',inner=.034,g='probe')
ring('Follower pin',(center,Y,.391),.055,.219,'Chrome',g='probe')
pivots['beam']=(center,Y,.534)
box('Tangent beam',(center,Y,.534),(1.302,.072,.066),'Signal',.014,'beam')
for d in [-1,1]:
 box('Reference end',(center+d*.604,Y,.534),(.064,.112,.076),'Ink',.014,'beam')
 for j in range(1,6):box('Vernier',(center+d*j*.106,Y,.568),(.012,.045,.006),'Ink',.002,'beam')
ring('Tangent hub',(center,Y,.55),.113,.11,'Brushed',g='beam')
ring('Tangent eye',(center,Y,.609),.076,.032,'Ink',g='beam')
ring('Dot',(center,Y,.635),.04,.03,'Signal',g='beam')
ranges={'total':(-10,5)}
for x,k,lab in [(2.11,'total','kJ / mol')]:
 group=collection('02 / '+k)
 for r,z,h,m in [(1.45,-.13,.72,'Steel'),(1.5,.29,.2,'Iron'),(1.42,.43,.12,'Chrome'),(1.36,.53,.12,'Black'),(1.27,.60,.04,'Porcelain')]:
  ring('Machined case',(x,.12,z),r,h,m,n=128)
 for j in range(12):
  a=j*pi/6
  screw(x+1.318*sin(a),.12+1.318*cos(a),.592,r=.037)
 for j in range(81):
  a=(j-40)*pi/60
  r=1.094 if j%10 else 1.04
  o=box('Graduation',(x+r*sin(a),.12+r*cos(a),.635),(.018 if j%5 else .034,.095 if j%5 else .17,.017),'Ink',.003)
  o.rotation_euler.y=a
 for j in range(-2,3):
  a=j*pi/3
  plate(str(ranges[k][0]+ranges[k][1]*(j+2)),(x+.78*sin(a),.12+.78*cos(a),.64),.46,.19)
 plate(lab,(x,-.66,.65),1.1,.25)
 ring('Bearing',(x,.12,.69),.208,.084,'Iron')
 pivots[k]=(x,.12,.78)
 box('Needle',(x,.51,.78),(.05,1.37,.05),'Signal',.012,k)
 box('Counterweight',(x,-.18,.78),(.152,.24,.08),'Black',.03,k)
 ring('Boss',(x,.12,.83),.14,.13,'Chrome',g=k)
 screw(x,.12,.906,k,.071)



plate('SLOPE   /   300 K',(2.09,-1.59,.19),2.35,.292)
B.context.view_layer.update()
from glb import export
export(s,'tangent',root/'artifacts/tangent.glb',pivots)

for o in s.objects:
 if o.get('part') in ('track1','track2'):o.hide_render=True;o.hide_viewport=True
def at(t):
 def ease(a,b):
  x=max(0,min(1,(t-a)/(b-a)))
  return x*x*x*(10-15*x+6*x*x)
 return .05+.90*(.1+.4*(ease(4,9)+ease(10,12)-ease(12,17)-ease(19,23)))
for k,pivot in pivots.items():
 c=place('Motion '+k,None);c.location=P(*pivot);c.empty_display_size=.1
 for o in list(s.objects):
  if o.get('part')==k:o.parent=c;o.matrix_parent_inverse=Matrix.Translation(-c.location)
 for f in range(1,578):

  x=at((f-1)/24)
  G,v=state(x)
  if k=='total':c.rotation_euler.y=v*pi/15
  else:
   c.location=P(pivot[0]+(x-.5)*SX,pivot[1]+(0 if k=='trolley' else G*SY),pivot[2])
   if k=='beam':c.rotation_euler.y=-atan(v*SY/SX)
  for prop in ['location','rotation_euler']:c.keyframe_insert(prop,frame=f)
for t,label in [(0,'Forward'),(3,'Read tangent'),(4,'Descend'),(9,'Minimum'),(12,'Right start'),(17,'Return'),(19,'Review')]:s.timeline_markers.new(label,frame=1+t*24)
for f in range(1,578):
 s.frame_set(f)
 part=lambda k:B.data.objects['Motion '+k]
 x=at((f-1)/24);G,v=state(x)
 for k in ('beam','probe','trolley'):assert abs(part(k).location.x-X-x*SX)<.00001
 assert abs(part('probe').location.z-Y-G*SY)<.00001
 assert abs(part('beam').location.z-Y-G*SY)<.00001
 assert abs(math.tan(-part('beam').rotation_euler.y)*SX/SY-v)<.00001
 assert abs(part('total').rotation_euler.y*15/pi-v)<.00001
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
hero.location=P(5.8,4.2,18.5)
hero.rotation_euler=(P(.06,-.18,0)-hero.location).to_track_quat('-Z','Y').to_euler()
cam.lens=59
s.camera=hero
s.frame_set(24*5+1)
B.context.view_layer.update()
s.render.filepath='//frames/tangent-'
B.ops.file.pack_all()
B.ops.wm.save_as_mainfile(filepath=str(root/'model/tangent.blend'),compress=True)
s.render.filepath=str(root/'artifacts/bench/tangent.png')
B.ops.render.render(write_still=True)
