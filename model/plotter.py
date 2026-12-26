"""V2 fugacity plotter rig. Run with model/plotter.sh at the project root."""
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
plate('P H I    /    04.04',(-2.51,-2.17,1.18),2.65,.33)
for i in range(49):box('Scale',(.35+i*.07,-2.18,1.18),(.013,.2 if i%4==0 else .09,.01),'Signal' if i%8==0 else 'Ivory',.003)
for side in (-1,1):
 x=side*3.77
 for r,y,h,m in [(.235,-1.76,.26,'Steel'),(.153,.08,3.73,'Chrome'),(.226,1.91,.19,'Iron'),(.16,2.19,.16,'Chrome')]:ring('Post',(x,y,-.22),r,h,m,'y')
box('Bridge',(0,2.055,-.22),(8.15,.22,1.13),'Brushed',.06)
box('Inlay',(0,2.06,.36),(7.22,.09,.045),'Black',.018)
box('Back',(0,0,-.66),(7.38,3.84,.35),'Black',.08)
for x in (-3.42,3.42):
 for y in (-1.68,1.68):screw(x,y,-.48)


group=collection('02 / Chart frame')
box('Chart housing',(-.28,0,-.14),(6.46,3.69,.55),'Iron',.1)
box('Steel bezel',(-.28,0,.15),(6.25,3.52,.16),'Chrome',.052)
box('Graph plate',(-.28,0,.25),(6.06,3.36,.1),'Porcelain',.035)
for j in range(41):
 x=-2.8+j*.13
 box('Vertical grid',(x,.04,.31),(.014 if j%10==0 else .006,2.84,.009),'Ink' if j%10==0 else 'Steel',.001)
 if j%10==0:plate(str(j*10),(x,-1.53,.321),.37,.16)
for j in range(26):
 y=-1.36+.112*j
 box('Horizontal grid',(-.2,y,.31),(5.2,.012 if j%5==0 else .005,.009),'Ink' if j%5==0 else 'Steel',.001)
 if j%5==0:plate(str(j*20),(-3.05,y,.323),.35,.15)
for y in [-1.76,1.76]:
 ring('Travel rail',(-.21,y,.51),.072,5.99,'Chrome','x')
 for x in [-3.17,2.74]:
  ring('Mount',(x,y,.51),.138,.26,'Iron','x',n=6)
  screw(x,y,.655)
for i in range(41):
 box('Ideal trace',(-2.8+i*.13,-1.36+i*.056,.333),(.067,.022,.014),'Signal',.004).rotation_euler.y=-math.atan(.056/.13)
for i in range(40):
 a=-1.36+.056*i*math.exp(-.008*i)
 b=-1.36+.056*(i+1)*math.exp(-.008*(i+1))
 box('Model trace',(-2.735+i*.13,(a+b)/2,.339),(math.hypot(.13,b-a)+.002,.025,.014),'Black',.003,'trace').rotation_euler.y=-math.atan((b-a)/.13)
pivots['trace']=(0,0,0)
group=collection('03 / Orthogonal slides')
pivots['rail']=(-2.8,0,.61)
for y in [-1.76,1.76]:
 ring('Traveller',(-2.8,y,.51),.144,.36,'Brushed','x',g='rail')
 box('Clamp',(-2.8,y,.674),(.27,.21,.17),'Black',.02,'rail')
 screw(-2.8,y,.771,'rail')
for x in [-2.92,-2.68]:ring('Vertical shaft',(x,0,.62),.038,3.48,'Chrome','y',g='rail')
pivots['tip']=(-2.8,-1.36,.78)
box('Carriage',(-2.8,-1.36,.698),(.44,.265,.185),'Iron',.036,'tip')
for x in [-2.98,-2.62]:screw(x,-1.36,.805,'tip',.034)
for r,z,m in [(.172,.805,'Chrome'),(.135,.87,'Black'),(.093,.94,'Signal'),(.038,.998,'Ivory')]:
 ring('Tracking target',(-2.8,-1.36,z),r,.098,m,g='tip')
for y in [-1.43,-.45,.53,1.5]:
 ring('Motor body',(3.15,y,-.03),.365,.87,'Brushed',n=72)
 ring('Rim',(3.15,y,.462),.35,.145,'Black',n=72)
 for k in range(12):
  a=k*pi/6
  ring('Fastener',(3.15+.295*math.cos(a),y+.295*math.sin(a),.545),.024,.032,'Chrome',n=6)
 ring('Rotor',(3.15,y,.57),.24,.14,'Chrome')
ring('Encoder',(3.15,.53,.68),.196,.1,'Iron')
pivots['wheel']=(3.15,.53,.75)
box('Indicator',(3.15,.625,.76),(.05,.18,.048),'Signal',.01,'wheel')
B.context.view_layer.update()
from glb import export
export(s,'plotter',root/'artifacts/plotter.glb',pivots)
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
  if k=='rail':c.location=P(-2.8+5.2*u,0,.61)
  if k=='tip':c.location=P(-2.8+5.2*u,-1.36+2.24*u*math.exp(-.32*u),.78)
  if k=='wheel':c.rotation_euler.y=2*pi*u
  for prop in ['location','rotation_euler']:c.keyframe_insert(prop,frame=f)
for t,label in [(0,'Reference'),(3,'Tangent'),(9,'Half'),(17,'Deviation'),(19,'Rewind')]:s.timeline_markers.new(label,frame=1+t*24)
for f in range(1,578):
 s.frame_set(f)
 x=B.data.objects['Motion tip'].location.x
 u=(x+2.8)/5.2
 assert abs(x-B.data.objects['Motion rail'].location.x)<.0001
 assert abs(B.data.objects['Motion tip'].location.z+1.36-2.24*u*math.exp(-.32*u))<.0001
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
s.render.filepath='//frames/plotter-'
B.ops.file.pack_all()
B.ops.wm.save_as_mainfile(filepath=str(root/'model/plotter.blend'),compress=True)
s.render.filepath=str(root/'artifacts/bench/plotter.png')
B.ops.render.render(write_still=True)
