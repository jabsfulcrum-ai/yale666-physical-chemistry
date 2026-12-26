"""V2 isothermal compressor rig. Run with model/gasbench.sh at the project root."""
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
plate('G A S    /    04.03',(-2.51,-2.17,1.18),2.65,.33)
for i in range(49):box('Scale',(.35+i*.07,-2.18,1.18),(.013,.2 if i%4==0 else .09,.01),'Signal' if i%8==0 else 'Ivory',.003)
for side in (-1,1):
 x=side*3.77
 for r,y,h,m in [(.235,-1.76,.26,'Steel'),(.153,.08,3.73,'Chrome'),(.226,1.91,.19,'Iron'),(.16,2.19,.16,'Chrome')]:ring('Post',(x,y,-.22),r,h,m,'y')
box('Bridge',(0,2.055,-.22),(8.15,.22,1.13),'Brushed',.06)
box('Inlay',(0,2.06,.36),(7.22,.09,.045),'Black',.018)
box('Back',(0,0,-.66),(7.38,3.84,.35),'Black',.08)
for x in (-3.42,3.42):
 for y in (-1.68,1.68):screw(x,y,-.48)

for x,k,lab in [(-2.24,'total','P    /    kPa'),(2.24,'partial','P B    /    kPa')]:
 group=collection('02 / '+k)
 for r,z,h,m in [(1.45,-.13,.72,'Steel'),(1.5,.29,.2,'Iron'),(1.42,.43,.12,'Chrome'),(1.36,.53,.12,'Black'),(1.27,.60,.04,'Porcelain')]:
  ring('Machined case',(x,.12,z),r,h,m,n=128)
 for j in range(12):
  a=j*pi/6
  screw(x+1.318*sin(a),.12+1.318*cos(a),.592,r=.037)
 for j in range(81):
  a=(j-40)*pi/60
  r=1.094 if j%10 else 1.04
  o=box('Graduation',(x+r*sin(a),.12+r*cos(a),.635),(.018 if j%5 else .034,.095 if j%5 else .17,.017),'Signal' if j==20 else 'Ink',.003)
  o.rotation_euler.y=a
 for j in range(-2,3):
  a=j*pi/3
  plate(str(100*(j+2)),(x+.78*sin(a),.12+.78*cos(a),.64),.45,.19)
 plate(lab,(x,-.66,.65),1.1,.25)
 ring('Bearing',(x,.12,.69),.208,.084,'Iron')
 pivots[k]=(x,.12,.78)
 box('Needle',(x,.51,.78),(.05,1.37,.05),'Signal',.012,k)
 box('Counterweight',(x,-.18,.78),(.152,.24,.08),'Black',.03,k)
 ring('Boss',(x,.12,.83),.14,.13,'Chrome',g=k)
 screw(x,.12,.906,k,.071)
 pipe('Signal lead',[(x,-1.28,.18),(x,-1.61,.18),(x*.18,-1.61,.18),(x*.18,-1.61,-.46)],.064,'Chrome',radius=.14)

group=collection('03 / Compression chamber')
for x in [-.53,.53]:
 ring('Guide',(x,.06,.37),.066,3.29,'Chrome','y')
 for y in [-1.48,1.56]:
  ring('Guide nut',(x,y,.37),.115,.23,'Iron','y',n=6)
box('Bore',(0,-.24,.25),(.92,2.55,.53),'Steel',.075)
box('Cutaway',(0,-.24,.54),(.69,2.36,.054),'Black',.018)
for j in range(41):
 for sign in [-1,1]:
  box('Volume',(sign*.288,-1.32+j*.053,.584),(.1 if j%5==0 else .052,.013,.022),'Signal' if j in [10,20,40] else 'Ivory',.002)
for y in [-1.47,1.28,1.53]:
 box('Flange',(0,y,.45),(1.36,.16,.73),'Brushed',.035)
 for x in [-.49,.49]:screw(x,y,.82)
pivots['head']=(0,.8,.65)
for y,m,h in [(.86,'Chrome',.12),(.935,'Iron',.03),(.99,'Brushed',.08)]:
 box('Piston',(0,y,.694),(.665,h,.194),m,.01,'head')
box('Index',(0,.82,.805),(.663,.04,.03),'Signal',.006,'head')
ring('Stem',(0,1.49,.69),.105,.94,'Chrome','y',g='head')
ring('Thrust shoe',(0,1.9,.69),.245,.14,'Iron','y',g='head')
plate('V / V0',(0,-1.77,.62),1.02,.21)
B.context.view_layer.update()
from glb import export
export(s,'gasbench',root/'artifacts/gasbench.glb',pivots)
for k,pivot in pivots.items():
 c=place('Motion '+k,None);c.location=P(*pivot);c.empty_display_size=.1
 for o in list(s.objects):
  if o.get('part')==k:o.parent=c;o.matrix_parent_inverse=Matrix.Translation(-c.location)
 for f in range(1,578):
  t=(f-1)/24
  def ease(a,b):
   x=max(0,min(1,(t-a)/(b-a)))
   return x*x*x*(10-15*x+6*x*x)
  u=.5*(ease(4,9)+ease(12,17))*(1-ease(19,23))
  pressure=100+300*u
  if k=='head':c.location=P(0,-1.32+212/pressure,.65)
  else:c.rotation_euler.y=(pressure*(.5 if k=='partial' else 1)/100-2)*pi/3
  for prop in ['location','rotation_euler']:c.keyframe_insert(prop,frame=f)
for t,label in [(0,'Isothermal'),(3,'Composition'),(9,'Half'),(17,'Compressed'),(19,'Rewind')]:s.timeline_markers.new(label,frame=1+t*24)
for f in range(1,578):
 s.frame_set(f)
 p=(B.data.objects['Motion total'].rotation_euler.y*3/pi+2)*100
 assert abs(p*(B.data.objects['Motion head'].location.z+1.32)-212)<.001
 assert abs(p*.5-(B.data.objects['Motion partial'].rotation_euler.y*3/pi+2)*100)<.001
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
s.frame_set(24*9+1)
B.context.view_layer.update()
s.render.filepath='//frames/gasbench-'
B.ops.file.pack_all()
B.ops.wm.save_as_mainfile(filepath=str(root/'model/gasbench.blend'),compress=True)
s.render.filepath=str(root/'artifacts/bench/gasbench.png')
B.ops.render.render(write_still=True)
