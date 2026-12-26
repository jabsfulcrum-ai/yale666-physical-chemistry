"""V2 reversible air cylinder. Run with model/carnot.sh at the project root."""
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
# Two-piece bed and levelling feet.
for x in (-4.89,3.65):
 for z in (-.81,.81):
  ring('Elastomer foot',(x,-1.89,z),.225,.118,'Rubber','y',n=36,edge=.018)
  ring('Level nut',(x,-1.802,z),.186,.065,'Brushed','y',n=6)
box('Bed casting',(-.605,-1.648,0),(9.92,.264,2.39),'Iron',.085)
box('Ground rail',(-.605,-1.487,0),(9.86,.058,2.31),'Brushed',.016)
box('Datum strip',(-.605,-1.66,1.196),(9.5,.029,.012),'Steel',.004)
for x in (-5.23,-2.62,2.23,4):
 screw(x,-1.657,1.201)
for x in (-2.642,2.225):
 box('Pedestal',(x,-1.372,0),(.258,.172,1.995),'Steel',.032)
 box('Saddle',(x,-1.237,0),(.25,.24,.854),'Iron',.03)
 for z in (-.79,.79):
  ring('Mount stud',(x,-1.248,z),.088,.076,'Brushed','y',n=6)
box('Graduated scale',(-.246,-1.473,1.178),(4.66,.316,.06),'Ivory',.014)
for i in range(31):
 x=-2.5+.145*i
 major=i%5==0
 box('Litre', (x,-1.321-(.06 if major else .033),1.211),(.016 if major else .009,.11 if major else .06,.008),'Ink',0)
 if major:text(str(i),(x,-1.532,1.212),.14,'Black')
text('L',(1.969,-1.531,1.212),.14,'Black')
plate('CARNOT   /   03.2',(-3.98,-1.602,1.207),2.09,.287)
group=collection('02 • Fixed head / through gland')
# The full copper end wall terminates at x=-2.5. Only the thermal shoes touch its left face.
lathe('Heat spreader',-2.78,-2.5,1.017,'Bronze',edge=.012,n=112)
lathe('Insulated rim',-2.777,-2.5,1.276,'Steel',1.017,edge=.02,n=112)
lathe('Head stripe',-2.71,-2.673,1.282,'Signal',1.272)
lathe('Rod cap',2.096,2.359,1.276,'Brushed',.23,edge=.017,n=112)
lathe('Cap seam',2.149,2.196,1.281,'Steel',1.273)
lathe('Gland seat',2.359,2.453,.677,'Steel',.23)
lathe('Gland boss',2.453,2.58,.461,'Brushed',.23)
lathe('Wiper',2.58,2.644,.337,'Rubber',.217)
lathe('Wiper ring',2.644,2.673,.315,'Bronze',.217)
for i in range(16):
 a=2*pi*(i+.5)/16
 for x,sg in [(-2.777,-1),(2.359,1)]:
  y,z=1.15*cos(a),1.15*sin(a)
  for label,lo,hi,r,m,n in [('Seat',0,.022,.091,'Black',24),('Cap screw',.022,.108,.078,'Chrome',6),('Drive',.108,.11,.038,'Ink',6)]:
   lo,hi=sorted([x+lo*sg,x+hi*sg])
   lathe(label,lo,hi,r,m,n=n,y=y,z=z,edge=.003)
 if i%2:
  lathe('Packing bolt',2.453,2.51,.055,'Bronze',n=6,y=.562*cos(a),z=.562*sin(a))
group=collection('03 • Split insulating jacket / liner')
for front in [False,True]:
 g='jacket' if front else 'frame'
 def shell(x0,x1,ri,ro,name,m,part=g):
  ob=ring(name,((x0+x1)/2,0,0),ro,x1-x0,m,'x',ri,part,72,.006,pi)
  if not front:ob.rotation_euler.x=pi
 shell(-2.499,2.095,1,1.053,'Honed liner','Liner','liner' if front else 'frame')
 shell(-2.499,2.095,1.056,1.164,'Thermal break','Ceramic')
 shell(-2.499,2.095,1.164,1.202,'Enamel cowl','Ivory')
 for x in (-2.385,1.98):
  shell(x-.103,x+.103,1.202,1.233,'Clamp','Steel')
  shell(x-.018,x+.018,1.233,1.239,'Clamp inlay','Bronze')
 if front:
  for x in (-2.385,1.98):screw(x,0,1.246,g)
  plate('CARNOT   /   V2',(-.202,0,1.213),2.24,.416,g)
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
ram('Hard chrome',.586,3.876,.213,'Chrome')
ram('Load collar',3.876,3.938,.323,'Steel')
ram('Load pad',3.938,4.088,.452,'Brushed')
ram('Load pad trim',3.978,4.03,.459,'Signal',.45)
ram('Anvil',4.088,4.144,.345,'Black')
for i in range(8):
 a=2*pi*i/8
 lathe('Piston screw',-.584,-.531,.067,'Steel',g='piston',n=6,y=.796*cos(a),z=.796*sin(a))
group=collection('05 • Constant temperature shoes')
# An offset guide frame supports two independent sliders. Guide rods are behind the shoes.
box('Slide upright',(-5.307,-.088,-.88),(.296,2.733,.39),'Steel',.048)
box('Guide beam',(-4.173,0,-.974),(2.235,2.15,.152),'Iron',.065)
for sg,g,m,accent,label in [(1,'hot','Bronze','Signal','450 K'),(-1,'cold','Brushed','Ivory','300 K')]:
 y=.565*sg
 for d in [-1,1]:
  lathe('Linear rail',-5.193,-3.012,.071,'Chrome',n=32,y=y+.282*d,z=-.813)
 box('Rail stop',(-3.054,y,-.839),(.124,.835,.114),'Steel',.022)
 box('Sliding yoke',(-4.356,y,-.68),(1.19,.816,.124),'Steel',.038,g)
 box('Bath core',(-4.356,y,0),(1.315,.831,1.235),m,.06,g)
 for i in range(11):
  x=-4.954+.12*i
  box('Fin',(x,y,0),(.063,.97,1.427),m,.022,g)
 for x in [-5.07,-3.64]:
  box('End cheek',(x,y,0),(.109,1.014,1.483),'Steel',.034,g)
  box('Edge band',(x,y,.743),(.066,.824,.017),accent,.005,g)
 box('Indicator',(-4.356,y,.725),(1.203,.463,.047),accent,.023,g)
 plate(label,(-4.356,y,.765),1.063,.363,g)
 lathe('Transfer boss',-3.587,-3.414,.363,m,g=g,y=y)
 lathe('Insulating collar',-3.51,-3.46,.369,'Black',.36,g,y=y)
 lathe('Contact pad',-3.414,-3.35,.393,'Bronze',g=g,y=y)
 lathe('Jacket trim',-3.409,-3.378,.397,accent,.392,g,y=y)
 # Small front inspection plugs.
 for d in [-1,1]:screw(-5.07,y+d*.386,.753,g,.04)
group=collection('06 • Rig / inspection camera')
B.context.view_layer.update()
from glb import export
pivots={'piston':(-1.05,0,0),'hot':(-3.35,.565,0),'cold':(-3.35,-.565,0),'jacket':(-.202,0,0),'liner':(-.202,0,0)}
export(s,'carnot',root/'artifacts/carnot.glb',pivots)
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
vol=[10,15,15*1.5**1.5,10*1.5**1.5,10]
def state(t):
 phase=sum(max(0,min(1,(t-a)/3.5)) for a in [5,9.5,14,18.5])
 idx=min(3,int(phase))
 v=vol[idx]*(vol[idx+1]/vol[idx])**(phase-idx)
 hot=ease(t,4,5)-ease(t,8.5,9.5)
 cold=ease(t,13,14)-ease(t,17.5,18.5)
 u=min(t,1+(24-t)*1.5)
 moves={'piston':(.145*(v-10),0,0),'hot':(.57*hot,0,0),'cold':(.57*cold,0,0),
  'jacket':(0,10*ease(u,1.91,3.45),2.67*ease(u,1,1.91)),
  'liner':(0,-10*ease(u,2.97,4),1.69*ease(u,2.06,2.97))}
 return v,moves
for f in range(1,578):
 v,moves=state((f-1)/24)
 for k,p in moves.items():
  ctrl[k].location=P(*pivots[k])+P(*p)
  ctrl[k].keyframe_insert('location',frame=f)
for t,name in [(0,'Assembly'),(1,'Insulation'),(4,'Hot shoe'),(5,'A • 450 K'),(8.5,'B • release'),(9.5,'B • adiabatic'),(13,'C • cold shoe'),(14,'C • 300 K'),(17.5,'D • release'),(18.5,'D • adiabatic'),(22,'A • return')]:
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
hero.location=P(6.28,4.72,18.92)
hero.rotation_euler=(P(.06,-.36,0)-hero.location).to_track_quat('-Z','Y').to_euler()
cam.lens=59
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
 for f in range(1,578,2):
  t=(f-1)/24
  v,_=state(t)
  angle=pi*bounce(seed(i*4+2)+t*(.062+.145*seed(i+72)))
  u=bounce(seed(i*4+3)+t*(.082+.21*seed(i*4+4)))
  ob.location=P(-2.45+(.145*v-.1)*u,r*cos(angle),-.042-r*sin(angle))
  ob.keyframe_insert('location',frame=f)
s.frame_set(24*15+1)
B.context.view_layer.update()
s.render.filepath='//frames/carnot-'
B.ops.file.pack_all()
B.ops.wm.save_as_mainfile(filepath=str(root/'model/carnot.blend'),compress=True)
s.render.filepath=str(root/'artifacts/bench/carnot.png')
B.ops.render.render(write_still=True)
