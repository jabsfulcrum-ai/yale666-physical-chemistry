"""V2 Isothermal pressure quotient comparator. Run with model/quotient.sh at the project root."""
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
plate('I S O T H E R M    /    05.02',(-2.51,-2.17,1.18),2.65,.33)
for i in range(49):box('Scale',(.35+i*.07,-2.18,1.18),(.013,.2 if i%4==0 else .09,.01),'Signal' if i%8==0 else 'Ivory',.003)
for side in (-1,1):
 x=side*3.77
 for r,y,h,m in [(.235,-1.76,.26,'Steel'),(.153,.08,3.73,'Chrome'),(.226,1.91,.19,'Iron'),(.16,2.19,.16,'Chrome')]:ring('Post',(x,y,-.22),r,h,m,'y')
box('Bridge',(0,2.055,-.22),(8.15,.22,1.13),'Brushed',.06)
box('Inlay',(0,2.06,.36),(7.22,.09,.045),'Black',.018)
box('Back',(0,0,-.66),(7.38,3.84,.35),'Black',.08)
for x in (-3.42,3.42):
 for y in (-1.68,1.68):screw(x,y,-.48)



from math import log
Y=.525
# Two complementary signals at 100 kPa; one division equals 1 kPa.
for x,k,lab in [(-2.12,'needleA','A  /  kPa'),(2.12,'needleB','B  /  kPa')]:
 group=collection('02 / '+k)
 for r,z,h,m in [(1.286,-.13,.72,'Steel'),(1.35,.29,.2,'Iron'),(1.286,.43,.12,'Chrome'),(1.234,.53,.12,'Black'),(1.137,.609,.04,'Porcelain')]:
  ring('Machined case',(x,Y,z),r,h,m,n=128)
 for j in range(12):
  a=j*pi/6
  screw(x+1.181*sin(a),Y+1.181*cos(a),.594,r=.034)
 for j in range(101):
  a=(j-50)*pi/75
  h=.16 if j%10==0 else .114 if j%5==0 else .069
  rr=1.05-.5*h
  o=box('Graduation',(x+rr*sin(a),Y+rr*cos(a),.64),(.014 if j%5 else .028,h,.012),'Ink',.002)
  o.rotation_euler.y=a
  if j%10==0:text(str(j),(x+.755*sin(a),Y+.755*cos(a),.64),.161,'Ink')
 plate(lab,(x,Y-.697,.65),1.184,.281)
 ring('Bearing',(x,Y,.69),.172,.084,'Iron')
 pivots[k]=(x,Y,.767)
 box('Needle',(x,Y+.356,.767),(.047,1.27,.042),'Signal',.009,k)
 box('Counterweight',(x,Y-.21,.767),(.118,.155,.068),'Black',.02,k)
 ring('Boss',(x,Y,.816),.13,.105,'Chrome',g=k)
 screw(x,Y,.87,k,.068)

group=collection('03 / zero-centred logarithmic difference')
box('Comparator block',(0,Y,-.08),(1.401,2.69,.775),'Iron',.065)
box('Surround',(0,Y,.332),(1.325,2.59,.095),'Brushed',.027)
box('Scale',(0,Y,.392),(1.191,2.47,.052),'Porcelain',.022)
plate('ln (J / K)',(0,Y+1.087,.44),1.035,.221)
for j in range(-22,23):
 y=Y+.044*j
 h=.26 if j%5==0 else .118
 box('Scale tick',(-.161+h/2,y,.426),(h,.017 if j%5==0 else .011,.011),'Ink',.001)
 if j%10==0:text(str(j) if not j else '%+d'%(j//10),(-.361,y,.428),.173,'Ink')
text('REV',(.23,Y+.768,.43),.116,'Ink')
text('FWD',(.23,Y-.768,.43),.116,'Ink')
for x in [.39,.492]:
 ring('Rod',(x,Y,.51),.029,2.093,'Chrome','y')
 for d in [-1,1]:ring('Clamp',(x,Y+d*1.008,.51),.044,.066,'Steel','y')
pivots['drive']=(.441,Y,.51)
box('Slide',(.441,Y,.51),(.218,.154,.134),'Black',.025,'drive')
box('Index',(.135,Y,.524),(.66,.042,.052),'Signal',.009,'drive')
screw(.441,Y,.582,'drive',.044)
# Linked log rulers: upper orange pointer measures J; lower black pointer stores K.
group=collection('04 / logarithmic comparison slide')
yc=-1.361
box('Track casting',(0,yc,-.057),(7.039,.94,.85),'Steel',.061)
box('Lens seat',(0,yc,.405),(6.948,.86,.112),'Brushed',.037)
box('Log index',(0,yc,.478),(6.84,.54,.066),'Porcelain',.022)
for j in range(-32,33):
 x=2.6*j/32
 h=.113 if not j%4 else .054
 for d in [-1,1]:
  box('Tick',(x,yc+d*(.25-h*.5),.519),(.017 if not j%4 else .01,h,.013),'Ink',.001)
 if not j%16:text('%g'%(2**(j/16)),(x,yc,.52),.176,'Ink')
for d in (-1,1):
 y=yc+d*.324
 ring('Travel shaft',(0,y,.611),.036,5.842,'Chrome','x')
 for side in (-1,1):
  x=side*2.969
  box('Bearing housing',(x,y,.526),(.159,.179,.27),'Iron',.026)
  screw(x,y,.663,r=.046)
 k='sample' if d==1 else 'target'
 m='Signal' if d==1 else 'Black'
 plate('Jp' if d==1 else 'K',(-3.164,d*.117+yc,.54),.445,.22)
 pivots[k]=(0,y,.611)
 box('Rider',(0,y,.611),(.27,.152,.156),m,.021,k)
 box('Index tooth',(0,y-d*.141,.617),(.04,.174,.051),m,.008,k)
 screw(0,y,.695,k,.042)
 screw(3.226,yc+d*.129,.519,r=.057)

B.context.view_layer.update()
from glb import export
export(s,'quotient',root/'artifacts/quotient.glb',pivots)
def state(t):
 def ease(a,b):
  x=max(0,min(1,(t-a)/(b-a)))
  return x*x*x*(10-15*x+6*x*x)
 u=.5*(ease(4,9)+ease(10,12)-ease(12,17)-ease(19,23))
 j=4**(2*u-1)
 pa=100/(1+j)
 return {'needleA':(pa-50)*pi/75,'needleB':(50-pa)*pi/75,'sample':5.2*(u-.5),'target':0,'drive':.44*log(j)}
for k,pivot in pivots.items():
 c=place('Motion '+k,None);c.location=P(*pivot);c.empty_display_size=.1
 for o in list(s.objects):
  if o.get('part')==k:o.parent=c;o.matrix_parent_inverse=Matrix.Translation(-c.location)
 for f in range(1,578):
  v=state((f-1)/24)[k]
  if k.startswith('needle'):
   c.rotation_euler.y=v
   c.keyframe_insert('rotation_euler',frame=f)
  else:
   c.location=P(pivot[0]+(0 if k=='drive' else v),pivot[1]+(v if k=='drive' else 0),pivot[2])
   c.keyframe_insert('location',frame=f)
for t,label in [(0,'Initial'),(3,'Compare'),(4,'Forward'),(9,'Equilibrium'),(12,'New sample'),(17,'Rejoin'),(19,'Review')]:s.timeline_markers.new(label,frame=1+t*24)
for f in range(1,578):
 s.frame_set(f)
 part=lambda k:B.data.objects['Motion '+k]
 pa,pb=[50+part(k).rotation_euler.y*75/pi for k in ('needleA','needleB')]
 assert abs(pa+pb-100)<1e-5
 assert abs((part('drive').location.z-Y)/.44-log(pb/pa))<1e-5
 assert abs(2**((part('sample').location.x-part('target').location.x)/1.3)-pb/pa)<1e-5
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
s.render.filepath='//frames/quotient-'
B.ops.file.pack_all()
B.ops.wm.save_as_mainfile(filepath=str(root/'model/quotient.blend'),compress=True)
s.render.filepath=str(root/'artifacts/bench/quotient.png')
B.ops.render.render(write_still=True)
