"""V2 work rig. Run with model/winch.sh at the project root."""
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

# Radius 0.5, positive CCW rotation raises tangent at right.
pivots={'drum':(1.15,1.04,.44),'load':(1.65,-1.36,.44),'wire':(1.65,1.04,.44),'pointer':(-1.73,.18,.31)}
for x in (-3.25,3.25):
 for z in (-.72,.72):
  ring('Foot',(x,-2.55,z),.235,.18,'Rubber','y')
  ring('Seat',(x,-2.41,z),.21,.16,'Chrome','y',n=6)
box('Plinth',(0,-2.17,0),(8.4,.42,2.35),'Iron',.12)
box('Lip',(0,-1.94,0),(8.24,.1,2.27),'Brushed',.035)
plate('W O R K    /    03.06',(-2.51,-2.17,1.18),2.65,.33)
for i in range(49):box('Scale',(.35+i*.07,-2.18,1.18),(.013,.2 if i%4==0 else .09,.01),'Signal' if i%8==0 else 'Ivory',.003)
for side in (-1,1):
 x=side*3.77
 for r,y,h,m in [(.235,-1.76,.26,'Steel'),(.153,.08,3.73,'Chrome'),(.226,1.91,.19,'Iron'),(.16,2.19,.16,'Chrome')]:ring('Post',(x,y,-.22),r,h,m,'y')
box('Bridge',(0,2.055,-.22),(8.15,.22,1.13),'Brushed',.06)
box('Inlay',(0,2.06,.36),(7.22,.09,.045),'Black',.018)
box('Back',(0,0,-.66),(7.38,3.84,.35),'Black',.08)
for x in (-3.42,3.42):
 for y in (-1.68,1.68):screw(x,y,-.48)
group=collection('02 • Work integrator')
for r,z,h,m in [(1.62,-.25,.52,'Iron'),(1.56,.04,.12,'Brushed'),(1.49,.112,.05,'Chrome'),(1.438,.16,.059,'Porcelain')]:
 ring('Dial',(-1.73,.18,z),r,h,m,n=128)
for i in range(101):
 a=pi*(1.23-1.46*i/100)
 x=-1.73+1.288*cos(a);y=.18+1.288*sin(a)
 o=box('Graduation',(x,y,.199),(.18 if i%10==0 else .078,.026 if i%5==0 else .011,.013),'Signal' if i>=90 else 'Black',.003)
 o.rotation_euler.y=-a
for i in range(11):
 a=pi*(1.23-1.46*i/10)
 ring('Stud',(-1.73+1.054*cos(a),.18+1.054*sin(a),.21),.038,.029,'Steel',n=20)
plate('0     /     J     /    10',(-1.73,-.56,.201),1.52,.29)
for r,z,h,m in [(.23,.25,.108,'Black'),(.135,.35,.19,'Chrome'),(.079,.472,.087,'Signal')]:ring('Centre',(-1.73,.18,z),r,h,m,g='pointer')
box('Needle',(-1.24,.18,.33),(1.62,.055,.048),'Signal',.014,'pointer')
ring('Balance',(-2.01,.18,.33),.097,.107,'Steel',g='pointer')
group=collection('03 • Electric winch')
for r,z,h,m in [(.54,-.18,.65,'Steel'),(.73,.17,.12,'Iron'),(.66,.264,.07,'Brushed'),(.48,.44,.32,'Black'),(.702,.668,.123,'Chrome'),(.625,.764,.087,'Iron'),(.254,.855,.15,'Brushed'),(.173,.975,.1,'Black')]:
 ring('Winch',(1.15,1.04,z),r,h,m,g='drum',n=80)
for i in range(32):
 a=i*pi/16
 ring('Flange bolt',(1.15+.53*cos(a),1.04+.53*sin(a),.822),.048 if i%4==0 else .022,.04,'Signal' if i==0 else 'Chrome',g='drum',n=12)
for i in range(6):
 a=i*pi/3
 ring('Opening',(1.15+.38*cos(a),1.04+.38*sin(a),.81),.097,.025,'Black',g='drum')
for z in (.36,.4,.44,.48,.52):ring('Winding',(1.15,1.04,z),.501,.035,'Brushed',g='drum',n=80)
ring('Cable',(1.65,.04,.44),.022,2,'Steel','y',g='wire',edge=0)
for r,y,h,m in [(.094,-1.04,.16,'Chrome'),(.26,-1.155,.115,'Steel'),(.418,-1.39,.36,'Brushed'),(.426,-1.39,.075,'Signal'),(.385,-1.61,.086,'Black')]:
 ring('Weight',(1.65,y,.44),r,h,m,'y',g='load')
box('Ruler',(2.93,.02,-.32),(.65,3.55,.39),'Brushed',.045)
for i in range(65):
 box('Height',(2.866,-1.58+.05*i,-.11),(.386 if i%8==0 else .15,.019,.032),'Signal' if i%16==0 else 'Ink',.004)
for y in (-1.65,1.69):screw(3.165,y,-.09)
for j in range(20):box('Cooling fins',(.34+j*.046,-.94,-.35),(.018,1.32,.26),'Steel',.008)
B.context.view_layer.update()
# The runtime follows a quintic curve. Bake the same law at each native frame.
B.context.preferences.edit.keyframe_new_interpolation_type='LINEAR'
def ease(t,start,stop):
 x=max(0,min(1,(t-start)/(stop-start)))
 return x*x*x*(10-15*x+6*x*x)
from glb import export
export(s,'winch',root/'artifacts/winch.glb',pivots)
for k,pivot in pivots.items():
 c=place('Motion '+k,None);c.location=P(*pivot);c.empty_display_size=.1
 for o in list(s.objects):
  if o.get('part')==k:o.parent=c;o.matrix_parent_inverse=Matrix.Translation(-c.location)
 for f in range(1,578):
  t=(f-1)/24
  u=.5*(ease(t,4,9)+ease(t,12,17))*(1-ease(t,19,23))
  h=1.6*u
  if k=='load':c.location=P(1.65,-1.36+h,.44)
  if k=='drum':c.rotation_euler.y=-2*h
  if k=='pointer':c.rotation_euler.y=-pi*(1.23-1.46*u)
  if k=='wire':c.scale.z=1-h/2
  for prop in ['location','rotation_euler','scale']:c.keyframe_insert(prop,frame=f)
for t,label in [(0,'Zero'),(4,'Lift'),(9,'Half'),(17,'Maximum'),(19,'Reset')]:s.timeline_markers.new(label,frame=1+t*24)
for f in range(1,578):
 s.frame_set(f)
 h=B.data.objects['Motion load'].location.z+1.36
 assert abs(2*B.data.objects['Motion wire'].scale.z+h-2)<1e-5 and abs(B.data.objects['Motion drum'].rotation_euler.y+2*h)<1e-5
 assert -.001<h<1.601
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
s.render.filepath='//frames/winch-'
B.ops.file.pack_all()
B.ops.wm.save_as_mainfile(filepath=str(root/'model/winch.blend'),compress=True)
s.render.filepath=str(root/'artifacts/bench/winch.png')
B.ops.render.render(write_still=True)
