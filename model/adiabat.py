"""V2 one-step unload / gas and regulated back pressure. Run with model/adiabat.sh at the project root."""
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
s.unit_settings.scale_length=(.01/(math.pi*1.45))**(1/3)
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
group=collection('01 • Bench / volume datum')
def screw(x,y,z,g='frame',r=.055):
 ring('Socket',(x,y,z),r,.038,'Brushed',g=g,n=18,edge=.005)
 ring('Hex recess',(x,y,z+.019),r*.49,.002,'Ink',g=g,n=6,edge=0)
def lathe(name,x0,x1,R,mat,ri=0,g='frame',edge=.008,n=80,y=0,z=0):
 return ring(name,((x0+x1)/2,y,z),R,x1-x0,mat,'x',ri,g,n,edge)

# Open truss, rigid datum rail and twin insulated cylinder cradles.
for x in (-3.39,1.84,5.21):
 for z in (-.88,.88):
  ring('Leveller',(x,-1.938,z),.209,.171,'Rubber','y')
 box('Foot',(x,-1.771,0),(.702,.237,2.59),'Steel',.057)
for z in (-.965,.965):
 box('Beam',(.86,-1.543,z),(9.92,.413,.485),'Iron',.043)
 for x in (-3.48,-2.75,2.219,5.22):
  box('Clamp',(x,-1.381,z),(.391,.598,.526),'Brushed',.032)
  screw(x,-1.432,z+.285)
for x in (-2.834,2.237):
 box('Cradle',(x,-1.131,0),(.298,.539,2.161),'Iron',.035)
box('Scale',(-.176,-1.485,1.249),(4.74,.41,.064),'Porcelain',.023)
for i in range(61):
 x=-2.5+.073*i
 major=i%10==0
 box('Litre', (x,-1.321-(.06 if major else .033),1.285),(.016 if major else .009,.11 if major else .06,.008),'Ink',0)
 if major:text(str(i),(x,-1.532,1.285),.14,'Black')
text('L',(1.969,-1.531,1.285),.14,'Black')

group=collection('02 • Guarded end / ram guide')
lathe('Porous plug',-3.719,-2.50,1.025,'Ivory')
lathe('Lagging',-3.79,-2.598,1.139,'Iron',1.02)
for i in range(10):
 lathe('Ceramic lamina',-3.74+i*.108,-3.661+i*.108,1.217,'Ceramic',1.127)
for x in [-3.939,-2.69]:
 lathe('Guard',x,x+.184,1.29,'Steel',edge=.028,n=12)
lathe('Cold cap',-4.013,-3.938,.87,'Brushed')
lathe('Seal face',-4.046,-4.012,.61,'Black')
lathe('Rod guide',2.096,2.318,1.294,'Steel',.229,n=12)
lathe('Wiper',2.318,2.445,.453,'Black',.222)
lathe('Gland',2.445,2.535,.394,'Bronze',.22,n=8)
for i in range(12):
 a=pi*(i+.5)/6
 for x in [-4.001,2.318]:lathe('Stud',x,x+.063,.084,'Chrome',n=6,y=1.11*cos(a),z=1.11*sin(a))
group=collection('03 • Split insulating jacket / liner')
for front in [False,True]:
 g='jacket' if front else 'frame'
 def shell(x0,x1,ri,ro,name,m,part=g):
  ob=ring(name,((x0+x1)/2,0,0),ro,x1-x0,m,'x',ri,part,72,.006,pi)
  if not front:ob.rotation_euler.x=pi
 shell(-2.499,2.095,1,1.053,'Honed liner','Liner','liner' if front else 'frame')
 shell(-2.499,2.095,1.056,1.164,'Thermal break','Ceramic')
 shell(-2.499,2.095,1.164,1.202,'Enamel cowl','Iron')
 for x in (-2.385,1.98):
  shell(x-.103,x+.103,1.202,1.233,'Clamp','Brushed')
  shell(x-.018,x+.018,1.233,1.239,'Clamp inlay','Bronze')
 if front:
  for x in (-2.385,1.98):screw(x,0,1.246,g)
  plate('ADIABATIC  /  Q = 0',(-.202,0,1.213),2.24,.416,g)
  for x in (-1.53,-1.41,-1.29):
   box('Witness',(x,0,1.204),(.063,.323,.023),'Signal',.004,g)
group=collection('04 • Adiabatic piston / rod')
def ram(name,a,b,R,m,ri=0,n=88):
 lathe(name,-1.05+a,-1.05+b,R,m,ri,'piston',.008,n)
ram('Ceramic face',0,.066,.995,'Ceramic')
ram('Witness',.066,.118,.994,'Signal')
ram('Land',.118,.169,.989,'Brushed')
ram('Seal',.169,.217,.998,'Rubber')
ram('Piston band',.217,.343,.985,'Bronze')
ram('Seal',.343,.391,.998,'Rubber')
ram('Crown',.391,.466,.981,'Brushed')
ram('Conical seat',.466,.532,.643,'Steel')
ram('Rod retainer',.532,.586,.376,'Bronze')

# The second ram has the same face area. Pressure is imposed by an external regulator.
ram('Ram shaft',.586,3.231,.213,'Chrome')
ram('Adapter',3.231,3.319,.451,'Steel')
ram('Load piston',3.319,3.584,.994,'Brushed')
ram('Pressure marker',3.467,3.552,.999,'Signal',.992)
ram('Load seal',3.368,3.425,.999,'Rubber',.99)
for j in (-1,1):
 lathe('Tie rod',2.317,5.611,.061,'Steel',y=1.12*j)
 lathe('Retainer',5.598,5.725,.121,'Chrome',n=6,y=1.12*j)
for r,inner,m in [(1.049,1,'Glass'),(1.148,1.051,'Steel')]:
 if m=='Glass':lathe('Sight glass',2.765,5.35,r,m,inner)
 else:ring('Pressure casing',(4.056,0,0),r,2.584,m,'x',inner,n=68,span=pi).rotation_euler.x=pi
for x,ri in [(2.678,.774),(5.359,0)]:lathe('Pneumatic head',x,x+.248,1.213,'Iron',ri,edge=.021)
lathe('Inlet',5.606,5.864,.272,'Chrome',n=6)
for j in range(9):
 x=3.04+.249*j
 box('Travel scale',(x,-.827,.671),(.016,.073,.022),'Black')
plate('P ext    /    kPa',(3.99,-1.532,1.221),1.866,.245)
plate('Q = 0',(-3.17,-1.52,1.26),.948,.272)
group=collection('05 • Pressure regulator / integrated work')
pipe('Pneumatic line',[(5.853,0,0),(6.067,0,0),(6.067,2.217,0),(4.433,2.217,0)],.082,'Bronze')
for x in [2.7,4.521]:
 box('Support',(x,1.551,-.492),(.197,1.87,.235),'Iron',.038)
box('Recorder',(3.513,2.165,-.167),(3.913,1.903,.621),'Steel',.091)
pivots={}
code='ec';LL='P ext / kPa';RR='W out / J'
ranges={'ec':((0,250),(0,2000))}
lib=(root/'model/heat_rigs.py').read_text()
exec(lib[lib.index('def dial('):lib.index('def ctrl(')])
dial(0,2.603,2.17,.829,'round',.579)
dial(1,4.432,2.17,.829,'square',.579)
ring('Regulator',(5.732,2.219,0),.249,.477,'Black')
pivots['valve']=(5.732,2.219,.296)
ring('Knurled stem',(5.732,2.219,.296),.189,.162,'Brushed',g='valve',n=12)
box('Valve arm',(5.732,2.416,.391),(.092,.672,.122),'Signal',.022,'valve')
group=collection('06 • Rig / inspection camera')
B.context.view_layer.update()
from glb import export
pivots={**pivots,'piston':(-1.05,0,0),'jacket':(-.202,0,0),'liner':(-.202,0,0)}
export(s,'adiabat',root/'artifacts/adiabat.glb',pivots)
ctrl={}
for key,pivot in pivots.items():
 c=ctrl[key]=place('Motion • '+key,None)
 c.location=P(*pivot)
 c.empty_display_size=.11
 for ob in list(s.objects):
  if ob.get('part')==key:
   ob.parent=c
   ob.matrix_parent_inverse=Matrix.Translation(-c.location)
def ease(x,a,b):
 u=min(1,max(0,(x-a)/(b-a)))
 return u**3*(10-15*u+6*u*u)
def state(t):
 v=33.256+(2*8.314*400*3.25/3.5/150-33.256)*ease(t,6,16)
 u=t
 moves={'piston':(.073*v-1.45,0,0),
  'jacket':(0,10*ease(u,1.91,3.45),2.67*ease(u,1,1.91)),
  'liner':(0,-10*ease(u,2.97,4),1.69*ease(u,2.06,2.97))}
 return v,moves
for f in range(1,578):
 v,moves=state((f-1)/24)
 for k,p in moves.items():
  ctrl[k].location=P(*pivots[k])+P(*p)
  ctrl[k].keyframe_insert('location',frame=f)

 p=200 if f<145 else 150
 for k,b in [('left',(.5-p/250)*pi/.75),('right',(.5-p*(v-33.256)/2000)*pi/.75),('valve',(200-p)*pi/140)]:
  ctrl[k].rotation_euler.y=-b
  ctrl[k].keyframe_insert('rotation_euler',frame=f)
for k in ['left','valve']:
 for layer in ctrl[k].animation_data.action.layers:
  for strip in layer.strips:
   for bag in strip.channelbags:
    for fc in bag.fcurves:
     for pt in fc.keyframe_points:pt.interpolation='CONSTANT'
for t,name in [(0,'Assembly'),(1,'Insulation'),(4,'Cutaway'),(6,'Release'),(16,'Equilibrium')]:
 s.timeline_markers.new(name,frame=int(t*24)+1)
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
hero.location=P(6.55,4.78,20.32)
hero.rotation_euler=(P(.96,.51,0)-hero.location).to_track_quat('-Z','Y').to_euler()
cam.lens=55
s.camera=hero
# Native tracer spheres, in the visible half-cylinder. Their count is fixed.
group=collection('07 • Tracers / section')
def seed(i):
 i=((i^0x6c8e9cf5)*0x1b873593)&0xffffffff
 i=((i^(i>>13))*0x85ebca6b)&0xffffffff
 return ((i^(i>>16))&0xffffffff)/4294967296
def bounce(x):
 return 1-abs(1-2*(x%1))
for i in range(106):
 geom=bmesh.new()
 bmesh.ops.create_icosphere(geom,subdivisions=2,radius=.022+.011*seed(i+99))
 data=B.data.meshes.new('Tracer')
 geom.to_mesh(data)
 geom.free()
 for poly in data.polygons:poly.use_smooth=True
 ob=place('Sample %03d'%i,data,'Signal' if i%8==0 else 'Porcelain','tracers')
 r=.897*sqrt(seed(i*4+1))
 for f in range(1,578):
  t=(f-1)/24
  v,_=state(t)
  angle=pi*bounce(seed(i*4+2)+t*(.062+.145*seed(i+72)))
  u=bounce(seed(i*4+3)+t*(.082+.21*seed(i*4+4)))
  ob.location=P(-2.45+(.073*v-.1)*u,r*cos(angle),-.042-r*sin(angle))
  ob.keyframe_insert('location',frame=f)
s.frame_set(24*15+1)
B.context.view_layer.update()
s.render.filepath='//frames/adiabat-'
B.ops.file.pack_all()
B.ops.wm.save_as_mainfile(filepath=str(root/'model/adiabat.blend'),compress=True)
s.render.filepath=str(root/'artifacts/bench/adiabat.png')
B.ops.render.render(write_still=True)
