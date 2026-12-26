"""V2 Phase rule ice-water calorimeter. Run with model/phaserule.sh at the project root."""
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

fittings=root/'model/phase_parts.py'
exec(compile(fittings.read_text(),str(fittings),'exec'))
group=collection('01b • Differential ice calorimeter / tripod collars')
X=0.
for x in (-3.117,0,3.117):
 for z in (-.63,.63):pad(x,-2.391,z)
for x in (-2.859,2.859):
 ring('Foot casting',(x,-2.026,0),1.193,.344,'Iron','y',n=80,edge=.06)
 ring('Rolled edge',(x,-1.825,0),1.132,.058,'Chrome','y',n=80)
ring('Cryostat',(X,-1.809,0),1.493,.793,'Ink','y',n=96,edge=.096)
for i in range(5):ring('Heater foil',(X,-2.112+.141*i,0),1.533,.042,'Brushed','y',1.454,n=96)
ring('Guard',(0,-1.329,0),1.26,.172,'Steel','y',n=96)
ring('Level',(0,-1.22,0),1.116,.04,'Black','y',n=96)
plate('ICE    /    H2O     /    06.01',(0,-1.867,1.551),2.396,.312)
group=collection('02 • Constant-load head and heat jacket')
barrel(X)
for y,r,h,ri,m in [(1.564,1.143,.167,.262,'Black'),(1.687,1.231,.081,.262,'Chrome'),(1.799,.824,.143,.262,'Steel'),(1.891,.528,.046,.25,'Black')]:
 ring('Insulated cap',(0,y,0),r,h,m,'y',ri,n=96,edge=.015)
for j in range(12):
 a=j*pi/6
 ring('Clamp nut',(1.017*sin(a),1.772,1.017*cos(a)),.073,.096,'Steel','y',n=6)
for side in (-1,1):
 rod(side*1.362,-.061,-1.454,1.601,.063)
 box('Clasp',(side*1.252,1.555,-.061),(.353,.143,.149),'Steel')
 pipe('Thermal bridge',[(side*1.232,-1.731,0),(side*2.137,-1.731,0),(side*2.137,-.37,0),(side*2.74,-.37,0)],.087,'Bronze',radius=.225)
 ring('Insulator',(side*1.696,-1.731,0),.149,.205,'Brushed','x',n=6)
# Constant load moves with the floating piston; the axial guide remains fixed.
ring('Deadweight',(0,2.392,0),.735,.157,'Iron','y',.293,g='piston',n=80,edge=.031)
ring('Load rim',(0,2.404,0),.738,.026,'Chrome','y',.729,g='piston',n=80)
for j in range(4):ring('Heat exchange band',(0,-1.097+.072*j,0),1.087,.049,'Bronze','y',1.039,n=96,edge=.011)
plate('101.325 kPa',(0,1.586,1.251),1.472,.218)
group=collection('03 • Four laminae forming one, two or four floating cores')
for i in range(4):
 k='ice'+str(i)
 y=.8-.25-.5*i
 pivots[k]=(X,y,0)
 ring('Frost',(X,y,0),.913,.50,'Porcelain','y',g=k,n=80,edge=.015)
 for j in range(16):
  a=j*pi/8
  boxmark=box('Core score',(X+.914*sin(a),y,.914*cos(a)),(.082,.047,.018),'Signal',.004,k)
  boxmark.rotation_euler.y=a
group=collection('04 • Paired mass movements')
for side,k,title in [(-1,'frozen','ICE   /   %'),(1,'melt','H2O(l)   /   %')]:
 x=side*2.859
 for a in (-1,1):rod(x+.451*a,-.157,-1.804,.155,.104)
 ring('Movement support',(x,-.177,0),.25,.556,'Steel','y',n=6)
 box('Riser',(x,-1.025,0),(1.789,1.392,1.082),'Iron',.184)
 box('Inset',(x,-1.019,.552),(1.684,1.291,.101),'Brushed',.097)
 for a in (-1,1):
  for y in (-1.55,-.498):screw(x+a*.709,y,.617,r=.041)
 bezel(x,1.003,.402,k,title,r=1.217)
crank(-2.859,-1.039,.799,.548,5)
sw(2.859,-1.108,.716,('1','2','4'),.319)
plate('ICE  BLOCKS',(2.859,-1.557,.624),1.047,.168)
B.context.view_layer.update()
from glb import export
export(s,'phaserule',root/'artifacts/bench/phaserule.glb',pivots)
def state(t):
 def e(a,b):
  x=max(0,min(1,(t-a)/(b-a)))
  return x**3*(10-15*x+6*x*x)

 u=e(1,3)-e(4,6)+e(7,9)-e(10,12)+e(15,17)-e(20,22)
 a=e(6,7)+e(12,14)-2*e(22,24)-1
 x=.8-.6*u
 piston=.18*x
 z=dict(frozen=(100*x-50)*pi/75,melt=(50-100*x)*pi/75,piston=piston,selector=a*pi/2,wheel=1.5*pi*u)
 for i in range(4):
  gap=.08*((i>=2)*min(1,a+1)+(i//2+i%2)*max(0,a))
  z['ice'+str(i)]=(.8+piston-(i+.5)*.545*x-gap,1.09*x)
 return z
for k,pivot in pivots.items():
 c=place('Motion '+k,None);c.location=P(*pivot);c.empty_display_size=.1
 for o in list(s.objects):
  if o.get('part')==k:o.parent=c;o.matrix_parent_inverse=Matrix.Translation(-c.location)
 for f in range(1,578):
  v=state((f-1)/24)[k]
  prop='location'
  if k.startswith('ice'):
   c.location.z,c.scale.z=v
   c.keyframe_insert('scale',frame=f)
  elif k=='piston':c.location.z=pivot[1]+v
  else:c.rotation_euler.y=v;prop='rotation_euler'
  c.keyframe_insert(prop,frame=f)
for t,label in [(0,'Ice 80 percent'),(3,'Ice 20 percent'),(4,'Gauges'),(9,'Two cores'),(12,'Reset'),(17,'Four cores'),(19,'Compare')]:s.timeline_markers.new(label,frame=1+t*24)
stop=max((o for o in s.objects if o.name.startswith('Piston / Steel')),key=lambda o:o.location.z)
gland=B.data.objects['Cell / Signal']
min_clearance=1.
for f in range(577,0,-1):
 s.frame_set(f)
 part=lambda k:B.data.objects['Motion '+k]
 x=.5+part('frozen').rotation_euler.y*.75/pi
 assert abs(x+(.5+part('melt').rotation_euler.y*.75/pi)-1)<1e-6
 assert abs(.8-.6*part('wheel').rotation_euler.y/(1.5*pi)-x)<1e-6
 assert abs(part('piston').location.z-.8-.18*x)<1e-6
 top=part('piston').location.z
 for j in range(4):
  core=part('ice'+str(j))
  assert abs(core.scale.z-1.09*x)<1e-6 and core.location.z+.25*core.scale.z<=top+1e-6
  top=core.location.z-.25*core.scale.z
 assert top>-1.2
 gap=min((stop.matrix_world @ Vector(q)).z for q in stop.bound_box)-max((gland.matrix_world @ Vector(q)).z for q in gland.bound_box)
 min_clearance=min(min_clearance,gap)
 assert gap>.025,(f,gap)
print('Verified 577 native frames, minimum stop clearance',min_clearance)
group=collection('06 • Liquid tracer field')
geo=bmesh.new();bmesh.ops.create_icosphere(geo,subdivisions=2,radius=.039)
data=B.data.meshes.new('Water');geo.to_mesh(data);geo.free()
data.materials.append(M['Ink'])
for poly in data.polygons:poly.use_smooth=True
for i in range(64):
 o=place('Tracer',data)
 r=.84*sqrt(((i+.36)*.61803398875)%1)
 for f in range(1,578):
  t=(f-1)/24
  a=i*2.39996+.24*sin(i*3.7+t*.92)
  z=state(t)
  h=((i*37)%64+.5)/64+.02*sin(i*7.39+t*1.35)
  o.location=P(X+r*cos(a),-1.141+h*(z['ice3'][0]-.25*z['ice3'][1]+1.08),r*sin(a))
  o.keyframe_insert('location',frame=f)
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
cam.lens=56
s.camera=hero
s.frame_set(24*19+1)
B.context.view_layer.update()
s.render.filepath='//frames/phaserule-'
B.ops.file.pack_all()
B.ops.wm.save_as_mainfile(filepath=str(root/'model/phaserule.blend'),compress=True)
s.render.filepath=str(root/'artifacts/bench/phaserule.png')
B.ops.render.render(write_still=True)
