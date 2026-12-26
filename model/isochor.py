"""V2 constant-volume gas rig. Run with model/isochor.sh at the project root."""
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

# Rigid cell with bath temperature cursor and calibrated 0-500 kPa dial.
pivots={'pointer':(-1.73,.18,.31),'cursor':(3.09,-1.4,.82)}
for x in (-3.25,3.25):
 for z in (-.72,.72):
  ring('Foot',(x,-2.55,z),.235,.18,'Rubber','y')
  ring('Seat',(x,-2.41,z),.21,.16,'Chrome','y',n=6)
box('Plinth',(0,-2.17,0),(8.4,.42,2.35),'Iron',.12)
box('Lip',(0,-1.94,0),(8.24,.1,2.27),'Brushed',.035)
plate('P V T    /    03.07',(-2.51,-2.17,1.18),2.65,.33)
for i in range(49):box('Scale',(.35+i*.07,-2.18,1.18),(.013,.2 if i%4==0 else .09,.01),'Signal' if i%8==0 else 'Ivory',.003)
for side in (-1,1):
 x=side*3.77
 for r,y,h,m in [(.235,-1.76,.26,'Steel'),(.153,.08,3.73,'Chrome'),(.226,1.91,.19,'Iron'),(.16,2.19,.16,'Chrome')]:ring('Post',(x,y,-.22),r,h,m,'y')
box('Bridge',(0,2.055,-.22),(8.15,.22,1.13),'Brushed',.06)
box('Inlay',(0,2.06,.36),(7.22,.09,.045),'Black',.018)
box('Back',(0,0,-.66),(7.38,3.84,.35),'Black',.08)
for x in (-3.42,3.42):
 for y in (-1.68,1.68):screw(x,y,-.48)
group=collection('02 • Absolute pressure')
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
plate('0    /    kPa    /   500',(-1.73,-.56,.201),1.52,.29)
for r,z,h,m in [(.23,.25,.108,'Black'),(.135,.35,.19,'Chrome'),(.079,.472,.087,'Signal')]:ring('Centre',(-1.73,.18,z),r,h,m,g='pointer')
box('Needle',(-1.24,.18,.33),(1.62,.055,.048),'Signal',.014,'pointer')
ring('Balance',(-2.01,.18,.33),.097,.107,'Steel',g='pointer')
group=collection('03 • Isochoric cell')
for r,y,h,m in [(.97,-1.83,.19,'Iron'),(.84,-1.69,.14,'Chrome'),(.77,-.35,2.58,'Steel'),(.85,.96,.13,'Brushed'),(.91,1.1,.14,'Iron'),(.84,1.21,.11,'Chrome'),(.65,1.33,.15,'Steel'),(.218,1.49,.22,'Brushed'),(.176,1.66,.18,'Black')]:
 ring('Vessel',(1.42,y,.34),r,h,m,'y',n=96)
for i in range(12):
 a=i*pi/6
 for y in (1.24,.956):
  ring('Bolt',(1.42+.765*cos(a),y,.34+.765*sin(a)),.067,.176,'Chrome','y',n=6)
for y in (-1.45,.78):
 ring('Clamp',(1.42,y,.34),.806,.135,'Iron','y',n=96)
for i in range(17):
 ring('Jacket fin',(1.42,-1.32+.12*i,.34),.814,.046,'Brushed' if i%4 else 'Chrome','y',n=96,edge=.012)
plate('V   =   C O N S T',(1.42,-.357,1.165),1.25,.36)
for x in (.89,1.95):screw(x,-.35,1.18,r=.037)
pipe('Gauge capillary',[(1.42,1.62,.34),(1.42,1.77,.34),(.125,1.77,.34),(.125,.18,.34),(.125,.18,-.17),(-.3,.18,-.17)],.067,'Chrome',radius=.205)
for y in (.57,1.34):ring('Nut',(.125,y,.34),.133,.2,'Steel','y',n=6)
for i in range(2):
 y=-1.37+i*1.22
 pipe('Fluid loop',[(2.121,y,.34),(2.54,y,.34),(2.54,y,-.57)],.08,'Chrome')
 ring('Port',(2.32,y,.34),.135,.137,'Iron','x',n=6)
box('Bath thermometer',(3.09,.01,.05),(.69,3.68,1.05),'Iron',.064)
box('Face',(3.09,.01,.603),(.592,3.54,.065),'Porcelain',.03)
box('Channel',(3.09,.0,.65),(.085,3.08,.037),'Black',.008)
for i in range(51):
 for j in [-1,1]:
  box('Kelvin',(3.09+j*.176,-1.4+i*.056,.652),(.18 if i%5==0 else .091,.014,.016),'Ink',.002)
for y in (-1.63,1.63):screw(3.09,y,.66)
box('Cursor',(3.09,-1.4,.722),(.605,.059,.106),'Signal',.018,'cursor')
ring('Cursor pin',(3.09,-1.4,.803),.065,.089,'Chrome',g='cursor')
B.context.view_layer.update()
# The runtime follows a quintic curve. Bake the same law at each native frame.
B.context.preferences.edit.keyframe_new_interpolation_type='LINEAR'
def ease(t,start,stop):
 x=max(0,min(1,(t-start)/(stop-start)))
 return x*x*x*(10-15*x+6*x*x)
from glb import export
export(s,'isochor',root/'artifacts/isochor.glb',pivots)
for k,pivot in pivots.items():
 c=place('Motion '+k,None);c.location=P(*pivot);c.empty_display_size=.1
 for o in list(s.objects):
  if o.get('part')==k:o.parent=c;o.matrix_parent_inverse=Matrix.Translation(-c.location)
 for f in range(1,578):
  t=(f-1)/24
  u=.5*(ease(t,4,9)+ease(t,12,17))*(1-ease(t,19,23))
  if k=='pointer':c.rotation_euler.y=-pi*(1.23-1.46*(8.314*(250+200*u)/10/500))
  if k=='cursor':c.location=P(3.09,-1.4+2.8*u,.82)
  for prop in ['location','rotation_euler','scale']:c.keyframe_insert(prop,frame=f)
for t,label in [(0,'Zero'),(4,'Heat'),(9,'Half'),(17,'Maximum'),(19,'Reset')]:s.timeline_markers.new(label,frame=1+t*24)
for f in range(1,578):
 s.frame_set(f)
 u=(B.data.objects['Motion cursor'].location.z+1.4)/2.8
 a=B.data.objects['Motion pointer'].rotation_euler.y
 assert -.0001<=u<=1.0001 and abs((1.23+a/pi)/1.46*500-8.314*(250+200*u)/10)<.001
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
s.render.filepath='//frames/isochor-'
B.ops.file.pack_all()
B.ops.wm.save_as_mainfile(filepath=str(root/'model/isochor.blend'),compress=True)
s.render.filepath=str(root/'artifacts/bench/isochor.png')
B.ops.render.render(write_still=True)
