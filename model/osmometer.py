"""V2 selective membrane differential pressure rig. Run with model/osmometer.sh at the project root."""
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
plate('O S M    /    04.09',(-2.51,-2.17,1.18),2.65,.33)
for i in range(49):box('Scale',(.35+i*.07,-2.18,1.18),(.013,.2 if i%4==0 else .09,.01),'Signal' if i%8==0 else 'Ivory',.003)
for side in (-1,1):
 x=side*3.77
 for r,y,h,m in [(.235,-1.76,.26,'Steel'),(.153,.08,3.73,'Chrome'),(.226,1.91,.19,'Iron'),(.16,2.19,.16,'Chrome')]:ring('Post',(x,y,-.22),r,h,m,'y')
box('Bridge',(0,2.055,-.22),(8.15,.22,1.13),'Brushed',.06)
box('Inlay',(0,2.06,.36),(7.22,.09,.045),'Black',.018)
box('Back',(0,0,-.66),(7.38,3.84,.35),'Black',.08)
for x in (-3.42,3.42):
 for y in (-1.68,1.68):screw(x,y,-.48)


group=collection('02 / paired cells and selective membrane')
cx=-1.47
box('Instrument bed',(cx,0,-.18),(4.16,3.51,.49),'Iron',.10)
box('Nickel reveal',(cx,.68,.09),(4.05,2.03,.10),'Brushed',.065)
box('Zero scale',(cx,.68,.16),(3.95,1.94,.085),'Porcelain',.041)
for d in (-1,1):
 x=cx+1.085*d
 box('Cell body',(cx+.982*d,-.965,.218),(1.92,1.298,.676),'Brushed',.117)
 box('EPDM seal',(cx+.958*d,-.965,.55),(1.807,1.143,.1),'Rubber',.048)
 box('Cell section',(cx+.958*d,-.965,.60),(1.726,1.061,.085),'Steel',.038)
 box('Sight glass',(cx+.958*d,-.965,.78),(1.728,1.062,.035),'Glass',.021)
 for yy in (-1.414,-.516):
  for dx in (.245,1.707):screw(cx+dx*d,yy,.812,r=.047)
 plate('A' if d<0 else 'A   +   B',(cx+.978*d,-1.41,.814),.939,.187)
 # Both tubes share one length calibration. Zero corresponds to the initial common level.
 ring('Capillary',(x,.666,.463),.147,1.871,'Glass','y',inner=.118,n=56)
 for y,r,h,m in [(-.30,.222,.19,'Black'),(-.221,.188,.083,'Chrome'),(1.555,.182,.096,'Steel'),(1.62,.194,.048,'Chrome')]:
  ring('Ferrule',(x,y,.463),r,h,m,'y',inner=.148)
 key='pure' if d<0 else 'solution'
 pivots[key]=(x,-.24,.463)
 ring('Liquid column',(x,.21,.463),.111,.90,'Iron','y',g=key,n=48)
 pivots[key+'Top']=(x,.66,.463)
 ring('Meniscus',(x,.66,.463),.116,.057,'Signal','y',g=key+'Top',n=48)
 box('Index',(x,.66,.632),(.586,.042,.028),'Signal',.007,key+'Top')
 for j in range(-20,21):
  y=.66+j*.036
  w=.20 if j%5==0 else .084
  box('Etched scale',(x+d*(.209+w/2),y,.217),(w,.018 if j%5==0 else .009,.015),'Ink',.002)
  if j%5==0:text(str(2*j),(x+d*.59,y,.221),.125,'Ink')
 for y in (-.146,1.495):screw(cx+d*1.829,y,.236,r=.048)
plate('z   /   cm',(cx,1.379,.227),1.09,.213)
box('Zero reference',(cx,.66,.219),(1.79,.023,.013),'Ink',.001)
for y in [-.02,.98]:
 for d in (-1,1):
  box('Index dash',(cx+d*.211,y,.217),(.16,.023,.01),'Iron',.002)
plate('298.15  K',(cx,.244,.226),1.039,.198)
box('Membrane cassette',(cx,-.960,.434),(.201,1.376,.86),'Iron',.034)
box('Ceramic disc cutaway',(cx,-.96,.873),(.125,1.016,.035),'Ceramic',.014)
for j in range(9):
 box('Pore section',(cx,-.536-.106*j,.899),(.128,.031,.016),'Steel',.003)
for y in (-.36,-1.55):screw(cx,y,.881,r=.062)
# Right pressure line and fine adjustment dial
pipe('Pressure tap',[(cx+1.085,1.597,.463),(cx+1.085,1.819,.463),(.43,1.819,.463),(.43,.893,.463),(.43,.893,-.09),(1.56,.893,-.09)],.071,'Chrome',radius=.109)
ring('Pressure gland',(-.385,1.664,.463),.131,.127,'Brushed','y',n=6)
ring('Regulator body',(.43,1.539,.516),.223,.292,'Black')
pivots['knob']=(.43,1.539,.763)
ring('Knob',(.43,1.539,.763),.213,.265,'Chrome',g='knob')
for j in range(24):
 a=pi*j/12
 ring('Knurl',(.43+.21*sin(a),1.539+.21*cos(a),.763),.017,.219,'Steel',g='knob',n=8,edge=.002)
ring('Vernier face',(.43,1.539,.909),.179,.036,'Ink',g='knob')
box('Knob index',(.43,1.639,.933),(.033,.135,.021),'Signal',.005,'knob')
ranges={'total':(0,2)}
for x,k,lab in [(2.11,'total','d P  /  kPa')]:
 group=collection('02 / '+k)
 for r,z,h,m in [(1.45,-.13,.72,'Steel'),(1.5,.29,.2,'Iron'),(1.42,.43,.12,'Chrome'),(1.36,.53,.12,'Black'),(1.27,.60,.04,'Porcelain')]:
  ring('Machined case',(x,.12,z),r,h,m,n=128)
 for j in range(12):
  a=j*pi/6
  screw(x+1.318*sin(a),.12+1.318*cos(a),.592,r=.037)
 for j in range(81):
  a=(j-40)*pi/60
  r=1.094 if j%10 else 1.04
  o=box('Graduation',(x+r*sin(a),.12+r*cos(a),.635),(.018 if j%5 else .034,.095 if j%5 else .17,.017),'Ink',.003)
  o.rotation_euler.y=a
 for j in range(-2,3):
  a=j*pi/3
  plate(str(ranges[k][0]+ranges[k][1]*(j+2)),(x+.78*sin(a),.12+.78*cos(a),.64),.45,.19)
 plate(lab,(x,-.66,.65),1.1,.25)
 ring('Bearing',(x,.12,.69),.208,.084,'Iron')
 pivots[k]=(x,.12,.78)
 box('Needle',(x,.51,.78),(.05,1.37,.05),'Signal',.012,k)
 box('Counterweight',(x,-.18,.78),(.152,.24,.08),'Black',.03,k)
 ring('Boss',(x,.12,.83),.14,.13,'Chrome',g=k)
 screw(x,.12,.906,k,.071)


plate('P    /    EXTERNAL',(2.09,-1.59,.19),2.35,.292)
B.context.view_layer.update()
from glb import export
export(s,'osmometer',root/'artifacts/osmometer.glb',pivots)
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
  pi_os=8.314*298.15/1000
  pressure=pi_os*max(0,2*u-1)
  h=(pi_os*min(1,2*u)-pressure)/9.81
  if k=='total':c.rotation_euler.y=(pressure/2-2)*pi/3
  elif k=='knob':c.rotation_euler.y=pressure*pi/4
  elif k.endswith('Top'):c.location=P(pivot[0],pivot[1]+(-.9 if k=='pureTop' else .9)*h,pivot[2])
  else:c.scale.z=1+(-1 if k=='pure' else 1)*h
  for prop in ['location','rotation_euler','scale']:c.keyframe_insert(prop,frame=f)
for t,label in [(0,'Equal levels'),(3,'Membrane'),(4,'Net flow'),(9,'Hydrostatic balance'),(12,'Apply pressure'),(17,'Equal levels under load'),(19,'Rewind')]:s.timeline_markers.new(label,frame=1+t*24)
for f in range(1,578):
 s.frame_set(f)
 part=lambda k:B.data.objects['Motion '+k]
 L,R=[part(k+'Top').location.z for k in ('pure','solution')]
 for k,v in [('pure',L),('solution',R)]:assert abs(part(k).scale.z*.9-.24-v)<.00001 and -.16<v<1.482
 p=(part('total').rotation_euler.y*3/pi+2)*2
 assert abs(L+R-1.32)<.00001 and abs(part('knob').rotation_euler.y*4/pi-p)<.00001
 assert p+9.81*(R-L)/1.8<=pi_os+.00001
 if 217<=f<=457:assert abs(p+9.81*(R-L)/1.8-pi_os)<.00001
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
s.render.filepath='//frames/osmometer-'
B.ops.file.pack_all()
B.ops.wm.save_as_mainfile(filepath=str(root/'model/osmometer.blend'),compress=True)
s.render.filepath=str(root/'artifacts/bench/osmometer.png')
B.ops.render.render(write_still=True)
