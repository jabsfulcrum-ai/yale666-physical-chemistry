"""V2 binary mixture rig. Run with model/mixer.sh at the project root."""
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
plate('M I X    /    04.01',(-2.51,-2.17,1.18),2.65,.33)
for i in range(49):box('Scale',(.35+i*.07,-2.18,1.18),(.013,.2 if i%4==0 else .09,.01),'Signal' if i%8==0 else 'Ivory',.003)
for side in (-1,1):
 x=side*3.77
 for r,y,h,m in [(.235,-1.76,.26,'Steel'),(.153,.08,3.73,'Chrome'),(.226,1.91,.19,'Iron'),(.16,2.19,.16,'Chrome')]:ring('Post',(x,y,-.22),r,h,m,'y')
box('Bridge',(0,2.055,-.22),(8.15,.22,1.13),'Brushed',.06)
box('Inlay',(0,2.06,.36),(7.22,.09,.045),'Black',.018)
box('Back',(0,0,-.66),(7.38,3.84,.35),'Black',.08)
for x in (-3.42,3.42):
 for y in (-1.68,1.68):screw(x,y,-.48)
for i,x in enumerate([-2.46,0,2.46]):
 k=['water','mix','alcohol'][i]
 group=collection('02 / '+k)
 mid=i==1
 r=.88 if mid else .62
 h=2.4
 for y,q,t,m in [(-1.78,r+.13,.225,'Iron'),(-1.57,r+.053,.18,'Brushed'),(-1.46,r,.08,'Chrome'),(-.065,r,2.72,'Steel'),(1.33,r+.03,.12,'Chrome'),(1.47,r+.09,.18,'Brushed'),(1.63,r,.16,'Iron'),(1.775,.19,.16,'Chrome')]:
  ring('Sleeve',(x,y,.32),q,t,m,'y',n=96)
 for j in range(10):
  a=j*pi/5
  ring('Hex crown',(x+(r-.04)*cos(a),1.705,.32+(r-.04)*sin(a)),.056,.174,'Chrome','y',n=6)
 for sign in [-1,1]:
  ring('Tie rod',(x+sign*(r-.04),-.06,.635),.045,2.96,'Chrome','y')
  for y in [-1.45,1.32]:ring('Ferrule',(x+sign*(r-.04),y,.635),.089,.18,'Iron','y',n=6)
 z=.32+r
 box('Window surround',(x,-.045,z),(.87,2.73,.112),'Black',.04)
 box('Ivory gauge',(x,-.045,z+.066),(.774,2.62,.045),'Porcelain',.022)
 box('Sight tube',(x,-.05,z+.102),(.258,2.49,.04),'Ink',.009)
 for j in range(51):
  y=-1.25+h*j/50
  for side in [-1,1]:
   box('Tick',(x+side*.246,y,z+.113),(.198 if j%5==0 else .086,.013,.026),'Signal' if j==50 else 'Ink',.002)
 for y in [-1.3,1.2]:
  for side in [-1,1]:screw(x+.34*side,y,z+.112,r=.032)
 plate(['B  /  50','V  /  100','C  /  50'][i],(x,1.545,z+.098),1.02,.29)
 y0=-1.25 if mid else 1.15
 pivots[k]=(x,y0,z+.18)
 box('Float',(x,y0,z+.177),(.574,.065,.072),'Signal',.016,k)
 ring('Eye',(x,y0,z+.236),.056,.057,'Chrome',g=k)
 if mid:
  for y in [-1.25+2.4*.97,-1.25+2.4]:
   box('Witness',(x+.48,y,z+.115),(.18,.024,.03),'Signal',.004)
for sign in [-1,1]:
 x=sign*1.32
 pipe('Transfer line',[(sign*2.46,-1.555,.6),(sign*2.46,-1.555,1.06),(x,-1.555,1.06),(x,.78,1.06),(sign*.7,.78,1.06),(sign*.7,.78,.51)],.064,'Chrome',radius=.14)
 for y in [-1.33,.55]:
  ring('Union',(x,y,1.06),.123,.18,'Iron','y',n=6)
 ring('Regulator',(x,-.44,1.06),.19,.28,'Brushed')
 k='left' if sign<0 else 'right'
 pivots[k]=(x,-.44,1.25)
 ring('Knob',(x,-.44,1.25),.184,.16,'Iron',g=k)
 box('Valve flag',(x,-.44,1.35),(.07,.38,.06),'Signal',.02,k)
B.context.view_layer.update()
from glb import export
export(s,'mixer',root/'artifacts/mixer.glb',pivots)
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
  if k in ['water','alcohol','mix']:c.location=P(pivot[0],pivot[1]+2.4*u*(.97 if k=='mix' else -1),pivot[2])
  else:c.rotation_euler.y=-pi/2*ease(3,4)*(1-ease(17,18))
  for prop in ['location','rotation_euler']:c.keyframe_insert(prop,frame=f)
for t,label in [(0,'Dose'),(3,'Open'),(9,'Half'),(17,'Read'),(19,'Rewind')]:s.timeline_markers.new(label,frame=1+t*24)
for f in range(1,578):
 s.frame_set(f)
 a,b,c=[B.data.objects['Motion '+k].location.z for k in ('water','alcohol','mix')]
 assert abs(a-b)<.0001 and abs((1.15-a)*.97-(c+1.25))<.001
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
s.render.filepath='//frames/mixer-'
B.ops.file.pack_all()
B.ops.wm.save_as_mainfile(filepath=str(root/'model/mixer.blend'),compress=True)
s.render.filepath=str(root/'artifacts/bench/mixer.png')
B.ops.render.render(write_still=True)
