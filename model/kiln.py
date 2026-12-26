"""V2 Limestone decomposition furnace. Run with model/kiln.sh at the project root."""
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

plate('EQUILIBRIUM    /    05.04',(-2.55,-2.17,1.18),2.79,.33)
plate('CaCO3    /    CaO   +   CO2',(2.43,-2.17,1.18),2.93,.33)
for i in range(23):box('Base index',(-.875+i*.077,-2.18,1.18),(.014,.2 if i%5==0 else .095,.01),'Signal' if i%10==0 else 'Ivory',.003)
X,Y=-1.41,.69
group=collection('02 • Quartz reactor / alumina saddles')
box('Cabinet',(0,-1.282,0),(8.05,1.21,2.02),'Black',.075)
box('Thermal shield',(X,Y,-.74),(5.16,2.55,.48),'Steel',.132)
box('Backplate',(X,Y,-.482),(4.81,2.39,.032),'Ink',.013)
for i in range(28):box('Cooling fin',(X-2.24+i*.166,1.996,-.68),(.077,.136,.52),'Black',.021)
for d in (-1,1):
 x=X+d*2.046
 box('Mount',(x,-.284,0),(.59,.825,1.63),'Iron',.066)
 for i in (-1,1):screw(x+.17*i,-.494,.82)
 for b,r,h,m in [(0,1.205,.513,'Iron'),(.327,1.127,.1,'Brushed'),(-.303,1.116,.088,'Chrome'),(-.39,1.05,.091,'Ceramic'),(.416,.799,.083,'Liner'),(.51,.31,.119,'Steel')]:
  ring('End collar',(x+d*b,Y,0),r,h,m,'x',n=80)
 for j in range(12):
  a=j*pi/6
  ring('Stud',(x+d*.418,Y+.958*cos(a),.958*sin(a)),.075,.082,'Steel','x',n=6)
 for i in (-1,1):
  for j in range(3):
   box('Slot',(x,Y+i*(.28+.17*j),1.17),(.309,.055,.032),'Ink',.01)
 screw(x,Y,1.204)
ring('Quartz reaction tube',(X,Y,0),.877,3.35,'Glass','x',.84,n=96,edge=0)
for d in (-1,1):
 ring('Window rail',(X,Y+d*1.105,.59),.058,3.697,'Brushed','x')
 ring('Rail collar',(X,Y+d*1.105,.59),.085,.188,'Steel','x',n=8)
# Ceramic boat with visible crystalline grains, nested inside the quartz tube.
box('Boat floor',(X,Y-.53,0),(2.2,.103,.772),'Ceramic',.046)
for d in (-1,1):
 box('Boat lip',(X,Y-.377,d*.362),(2.214,.248,.091),'Ceramic',.034)
 box('End wall',(X+d*1.046,Y-.377,0),(.108,.25,.708),'Ceramic',.029)
for d in (-1,1):ring('Support',(X,Y-.635,d*.207),.071,3.41,'Ceramic','x',n=16)
from random import Random
rand=Random(425)
for j in range(3):
 for i in range(10):
  for n in range(2 if i not in [0,9] else 1):
   x=X+(i-4.5)*.191+rand.uniform(-.029,.029)
   y=Y-.349+.18*n+rand.uniform(-.036,.057)
   z=.21*(j-1)+rand.uniform(-.027,.027)
   geom=bmesh.new()
   bmesh.ops.create_icosphere(geom,subdivisions=1,radius=rand.uniform(.108,.167))
   v=[u.co.copy() for u in geom.verts]
   geom.verts.index_update()
   f=[tuple(u.index for u in face.verts) for face in geom.faces]
   o=mesh('Limestone',v,f,'Ivory' if j!=1 or i%2 else 'Porcelain',(x,y,z),.006,'frame')
   o.rotation_euler=(rand.random(),rand.random(),rand.random())
   geom.free()
group=collection('03 • Heating elements / remote pyrometer')
# Top and bottom ceramic radiant strips, with helical resistance wire.
for d in (-1,1):
 yy=Y+d*.933
 ring('Element support',(X,yy,.056),.102,3.35,'Bore','x')
 curve=B.data.curves.new('Heating coil','CURVE')
 curve.dimensions='3D';curve.bevel_depth=.031;curve.bevel_resolution=2;curve.use_fill_caps=True
 spl=curve.splines.new('POLY');spl.points.add(22*16)
 for j,q in enumerate(spl.points):
  a=j*pi/8
  q.co=(*P(X-1.59+3.18*j/352,yy+.125*cos(a),.056+.125*sin(a)),1)
 place('Resistance wire',curve,'Signal','heat')
 for i in (-1,1):
  ring('Insulator',(X+i*1.595,yy,.056),.168,.081,'Ceramic','x')
for j in range(2):
 z=-.20+.17*j
 pipe('Thermocouple lead',[(-4.022,Y,z),(-4.13,Y,z),(-4.13,2.242,z),(2.631,2.242,z),(2.631,1.63,z)],.039,'Bronze' if j else 'Chrome')
for x in (-3.412,-.033,1.69):
 ring('Harness sleeve',(x,2.242,-.108),.148,.164,'Iron','x',n=8)
 if x<1:box('Cable support',(x,2.06,-.263),(.127,.399,.326),'Steel')
box('Dial pedestal',(2.631,-.216,-.325),(.834,.916,.656),'Iron',.05)
Y=.721
for x,k,lab in [(2.631,'needle','T  /  K')]:
 group=collection('02 / '+k)
 for r,z,h,m in [(1.286,-.13,.72,'Steel'),(1.35,.29,.2,'Iron'),(1.286,.43,.12,'Chrome'),(1.234,.53,.12,'Black'),(1.137,.609,.04,'Porcelain')]:
  ring('Machined case',(x,Y,z),r,h,m,n=128)
 for j in range(12):
  a=j*pi/6
  screw(x+1.181*sin(a),Y+1.181*cos(a),.594,r=.034)
 for j in range(61):
  a=(j-30)*pi/45
  h=.16 if j%10==0 else .114 if j%5==0 else .069
  rr=1.05-.5*h
  o=box('Graduation',(x+rr*sin(a),Y+rr*cos(a),.64),(.014 if j%5 else .028,h,.012),'Ink',.002)
  o.rotation_euler.y=a
  if j%10==0:text(str(900+5*j),(x+.755*sin(a),Y+.755*cos(a),.64),.161,'Ink')
 plate(lab,(x,Y-.697,.65),1.184,.281)
 ring('Bearing',(x,Y,.69),.172,.084,'Iron')
 pivots[k]=(x,Y,.767)
 box('Needle',(x,Y+.356,.767),(.047,1.27,.042),'Signal',.009,k)
 box('Counterweight',(x,Y-.21,.767),(.118,.155,.068),'Black',.02,k)
 ring('Boss',(x,Y,.816),.13,.105,'Chrome',g=k)
 screw(x,Y,.87,k,.068)


group=collection('05 • Logarithmic pressure comparator')
box('Trim',(0,-1.278,1.022),(7.958,1.11,.063),'Brushed',.023)
box('Pressure scale',(0,-1.278,1.076),(7.734,.975,.074),'Porcelain',.022)
for i in range(3):
 for j in range(1,10):
  x=-3.55+2.365*(i+math.log10(j))
  h=.217 if j==1 else .16 if j in (2,5) else .089
  for d in (-1,1):box('Log graduation',(x,-1.283+d*(.334-h*.5),1.122),(.018 if j==1 else .011,h,.014),'Ink',.002)
  if j in (1,2,5):text(str(j*10**i),(x,-1.283,1.122),.16,'Ink')
for d in (-1,1):box('Limit',(3.545,-1.283+d*.219,1.122),(.019,.22,.014),'Ink',.002)
text('1000',(3.545,-1.283,1.122),.16,'Ink')
for d,key in [(1,'index'),(-1,'load')]:
 y=-1.283+d*.413
 ring('Slide',(0,y,1.172),.038,7.524,'Chrome','x')
 pivots[key]=(-3.55,y,1.18)
 box('Carriage',(-3.55,y,1.18),(.278,.125,.126),'Iron',.024,key)
 box('Cursor',(-3.55,y-d*.144,1.19),(.043,.237,.061),'Signal' if d==1 else 'Ink',.008,key)
 screw(-3.55,y,1.252,key,.041)
plate('CO2  EQ    /   kPa',(-1.42,-.538,1.018),2.22,.257)
plate('EXT    /   kPa',(2.631,-.541,1.01),1.722,.247)
B.context.view_layer.update()
from glb import export
export(s,'kiln',root/'artifacts/kiln.glb',pivots)
ember=material('Incandescent',['A9320B',.09,.31,None,.1])
for ob in s.objects:
 if ob.get('part')=='heat':ob.data.materials[0]=ember
bsdf=ember.node_tree.nodes.get('Principled BSDF')
bsdf.inputs['Emission Color'].default_value=(1,.099,.012,1)
power=bsdf.inputs['Emission Strength']
def state(t):
 def ease(a,b):
  x=max(0,min(1,(t-a)/(b-a)))
  return x*x*x*(10-15*x+6*x*x)
 T=900+210*ease(4,9)+90*ease(9,12)-300*ease(17,22)
 lnK=-130400/(8.314*298.15)+178320/8.314*(1/298.15-1/T)
 return dict(needle=(T-1050)*pi/225,index=2.365*(2+lnK/math.log(10)),load=2.365*math.log10(101.325)),.12+3.58*((T-900)/300)**2
for k,pivot in pivots.items():
 c=place('Motion '+k,None);c.location=P(*pivot);c.empty_display_size=.1
 for o in list(s.objects):
  if o.get('part')==k:o.parent=c;o.matrix_parent_inverse=Matrix.Translation(-c.location)
 for f in range(1,578):
  z,atten=state((f-1)/24)
  v=z[k]
  if k=='needle':
   c.rotation_euler.y=v
   c.keyframe_insert('rotation_euler',frame=f)
   power.default_value=atten;power.keyframe_insert('default_value',frame=f)
  else:
   c.location.x=pivot[0]+v;c.keyframe_insert('location',frame=f)
for t,label in [(0,'Initial'),(3,'Temperature'),(4,'Heating'),(9,'1110 K'),(12,'1200 K'),(17,'Compare'),(19,'Cooling')]:s.timeline_markers.new(label,frame=1+t*24)
for f in range(577,0,-1):
 s.frame_set(f)
 part=lambda k:B.data.objects['Motion '+k]
 T=1050+part('needle').rotation_euler.y*225/pi
 p=10**((part('index').location.x+3.55)/2.365)
 assert abs(8.314*math.log(p/100)+130400/298.15-178320*(1/298.15-1/T))<.0001
 assert abs(10**((part('load').location.x+3.55)/2.365)-101.325)<.0001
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
hero.location=P(5.5,3.6,19.6)
hero.rotation_euler=(P(.02,-.07,0)-hero.location).to_track_quat('-Z','Y').to_euler()
cam.lens=61
s.camera=hero
s.frame_set(24*10+1)
B.context.view_layer.update()
s.render.filepath='//frames/kiln-'
B.ops.file.pack_all()
B.ops.wm.save_as_mainfile(filepath=str(root/'model/kiln.blend'),compress=True)
s.render.filepath=str(root/'artifacts/bench/kiln.png')
B.ops.render.render(write_still=True)
