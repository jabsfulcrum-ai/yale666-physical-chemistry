"""V2 High-pressure synthesis equilibrium cell. Run with model/fugacitycell.sh at the project root."""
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
for x in (-3.35,3.35):
 for z in (-.71,.71):
  ring('Foot',(x,-2.47,z),.237,.18,'Rubber','y')
  ring('Seat',(x,-2.34,z),.225,.15,'Chrome','y',n=6)
box('Plinth',(0,-2.075,0),(8.66,.46,2.28),'Iron',.096)
box('Rail',(0,-1.81,0),(8.55,.12,2.2),'Brushed',.04)
plate('PRESSURE   /   05.07',(-3.01,-2.066,1.15),2.25,.32)
plate('773.15 K',(3.29,-2.066,1.15),1.43,.32)
plate('N2   +   3 H2     /     2 NH3',(.32,-2.066,1.15),3.65,.32)
for x in (-1.65,2.13):
 for j in range(6):box('Vent',(x+.055*j,-2.07,1.15),(.023,.16,.025),'Black',.004)

group=collection('02 • Pressure vessel / sapphire port')
X=-2.198
H=.035
for side in (-1,1):
 x=X+side*.884
 box('Saddle',(x,-1.38,-.075),(.349,.685,1.442),'Steel',.082)
 box('Anchor',(x,-1.678,-.075),(.762,.14,1.86),'Black',.03)
 for z in (-.716,.706):
  ring('Anchor bolt',(x,-1.56,z),.125,.114,'Chrome','y',n=6)
# Annular pressure envelope with machined seats and bolted optical face.
for z,r,w,ri,m in [(-.978,1.484,.172,0,'Iron'),(-.845,1.617,.17,0,'Brushed'),(-.704,1.48,.102,0,'Ivory'),(.026,1.465,1.4,1.123,'Steel'),(-.38,1.505,.13,1.452,'Chrome'),(-.339,1.513,.046,1.5,'Signal'),(.541,1.537,.156,1.423,'Chrome'),(.695,1.632,.177,1.126,'Black'),(.84,1.649,.165,1.115,'Brushed'),(.957,1.601,.083,1.104,'Iron'),(1.016,1.182,.073,1.069,'Chrome'),(1.034,1.098,.059,1.064,'Signal'),(.941,1.114,.09,0,'Glass')]:
 ring('Vessel / '+m,(X,H,z),r,w,m,'z',ri,n=112,edge=.015)
for j in range(16):
 a=2*pi*(j+.5)/16
 x=X+1.389*sin(a);h=H+1.389*cos(a)
 ring('Tie rod',(x,h,.027),.069,1.865,'Chrome',n=16)
 for z in (-.982,1.014):
  ring('Washer',(x,h,z),.132,.043,'Steel',n=28)
  ring('Cap screw',(x,h,z+.061*math.copysign(1,z)),.106,.083,'Chrome',n=6)
 ring('Hex socket',(x,h,1.119),.051,.005,'Ink',n=6)
for j in range(48):
 a=j*pi/24
 o=box('Alignment mark',(X+1.222*sin(a),H+1.222*cos(a),1.002),(.012,.088 if j%4==0 else .037,.01),'Porcelain',.002)
 o.rotation_euler.y=a
group=collection('03 • Stoichiometric manifold / transducer')
for j,dx in enumerate((-.635,.635)):
 x=X+dx
 for h,r,w,m in [(1.405,.225,.344,'Brushed'),(1.664,.179,.19,'Black'),(1.802,.139,.128,'Bronze'),(1.929,.126,.135,'Steel')]:
  ring('Twin feed',(x,h,-.143),r,w,m,'y',n=8)
 pipe('Capillary',[(x,1.95,-.143),(x,2.19,-.143),(x,2.19,-.975),(x,-1.693,-.975)],.071,'Bronze',radius=.172)
 plate(('N2   /   1','H2   /   3')[j],(x,1.831,.177),.902,.229)
pipe('Pressure sample',[(X,.84,-.38),(-.389,.84,-.38),(-.389,1.982,-.38),(.921,1.982,-.38),(.921,.891,-.38),(.921,.891,-.975),(3.038,.891,-.975)],.061,'Bronze',radius=.154)
for x in (-.168,.699):
 ring('Union',(x,1.982,-.38),.112,.167,'Steel','x',n=6)
plate('1    :    3    /    FEED',(X,-1.566,1.112),1.357,.218)
group=collection('04 • Independent pressure gauges')
box('Manifold',(1.983,-.078,-.363),(4.277,3.319,.448),'Iron',.12)
for x in (.293,3.67):
 box('Cast foot',(x,-1.688,-.313),(.71,.128,.974),'Black')
D=.839
for x,k,label,step in [(.921,'pressure','P  /  MPa',4),(3.038,'ammonia','NH3  /  %',3)]:
 ring('Gauge stem',(x,.891,-.708),.127,.662,'Chrome')
 for r,z,w,m in [(.956,.115,.697,'Steel'),(1.022,.472,.17,'Chrome'),(.973,.598,.119,'Iron'),(.887,.673,.032,'Porcelain')]:
  ring('Instrument case',(x,D,z),r,w,m,n=96)
 for j in range(8):screw(x+.935*sin(j*pi/4),D+.935*cos(j*pi/4),.667,r=.029)
 for j in range(51):
  a=(j-25)*pi/37.5
  h=.14 if j%5==0 else .071
  r=.826-h*.5
  o=box('Tick',(x+r*sin(a),D+r*cos(a),.7),(.02 if j%5==0 else .011,h,.012),'Ink',.002)
  o.rotation_euler.y=a
  if j%5==0:text(str(j//5*step),(x+.581*sin(a),D+.581*cos(a),.705),.126,'Ink')
 plate(label,(x,D-.566,.701),.922,.208)
 pivots[k]=(x,D,.755)
 box('Needle',(x,D+.295,.755),(.041,1.017,.041),'Signal',.006,k)
 box('Balance',(x,D-.133,.755),(.098,.178,.052),'Ink',.009,k)
 ring('Hub',(x,D,.785),.117,.094,'Brushed',g=k)
 screw(x,D,.847,k,.055)
group=collection('05 • Pressure regulator / fugacity correction')
box('Panel',(1.976,-.971,.231),(4.298,1.487,.977),'Black',.066)
box('Panel lip',(1.976,-.975,.721),(4.202,1.392,.064),'Steel',.035)
for x in (-.007,3.957):
 for y in (-1.539,-.404):screw(x,y,.759,r=.043)
A=.663
for j,l in enumerate(('0','16','32')):
 a=(j-1)*pi/2
 plate(l,(A+.561*sin(a),-1.118+.561*cos(a),.78),.306,.216)
pivots['valve']=(A,-1.118,.866)
ring('Knob',(A,-1.118,.866),.383,.208,'Chrome',g='valve')
ring('Knob face',(A,-1.118,.981),.334,.085,'Black',g='valve')
for j in range(16):
 a=j*pi/8
 ring('Knurl',(A+.377*cos(a),-1.118+.377*sin(a),.898),.019,.144,'Steel',g='valve',n=8)
box('Mode key',(A,-.924,1.056),(.062,.284,.059),'Signal',.014,'valve')
screw(A,-1.118,1.069,'valve')
plate('K  ( PHI )',(2.65,-.528,.784),2.278,.246)
box('Scale',(2.636,-1.024,.789),(2.417,.529,.046),'Porcelain')
for j in range(51):
 x=1.55+j*.0432
 box('Etch',(x,-.852,.82),(.017 if j%10==0 else .01,.155 if j%10==0 else .083,.012),'Ink',.002)
 if j%10==0:text(format(.75+j/200,'.3f').rstrip('0').rstrip('.'),(x,-1.122,.825),.144,'Ink')
ring('Slide',(2.63,-1.434,.815),.038,2.482,'Chrome','x')
pivots['cursor']=(1.55,-1.434,.815)
box('Follower',(1.55,-1.434,.832),(.184,.136,.072),'Black',.014,'cursor')
box('Reading',(1.55,-1.132,.877),(.031,.586,.04),'Signal',.005,'cursor')
screw(1.55,-1.434,.892,'cursor',.038)
B.context.view_layer.update()
from glb import export
export(s,'fugacitycell',root/'artifacts/bench/fugacitycell.glb',pivots)
def state(t):
 def e(a,b):
  x=max(0,min(1,(t-a)/(b-a)))
  return x**3*(10-15*x+6*x*x)
 p=1.01+29.39*(e(1,3)-e(4,6)+e(7,9)-e(20,22))
 table=[(1.01,.994),(3.04,.985),(5.07,.978),(10.13,.953),(30.4,.773)]
 fac=.773
 for (a,b),(c,d) in zip(table,table[1:]):
  if p<=c:
   fac=b+(d-b)*(p-a)/(c-a)
   break
 phi=1+(fac-1)*(1-e(6,7)+e(13,17))
 alpha=1-1/sqrt(1+sqrt(27)/4*.00375/phi*(p/.1))
 y=alpha/(2-alpha)
 return dict(pressure=(p-20)*pi/30,ammonia=(100*y-15)*pi/22.5,cursor=8.64*(phi-.75),valve=(p-16)*pi/32)
for k,pivot in pivots.items():
 c=place('Motion '+k,None);c.location=P(*pivot);c.empty_display_size=.1
 for o in list(s.objects):
  if o.get('part')==k:o.parent=c;o.matrix_parent_inverse=Matrix.Translation(-c.location)
 for f in range(1,578):
  v=state((f-1)/24)[k]
  prop='location'
  if k in ('valve','pressure','ammonia'):c.rotation_euler.y=v;prop='rotation_euler'
  else:c.location.x=pivot[0]+v
  c.keyframe_insert(prop,frame=f)
for t,label in [(0,'Feed'),(3,'High pressure'),(4,'Readout'),(9,'Ideal gas'),(12,'Unit factor'),(17,'Correction'),(19,'Compare')]:s.timeline_markers.new(label,frame=1+t*24)
for f in range(577,0,-1):
 s.frame_set(f)
 part=lambda k:B.data.objects['Motion '+k]
 p=20+part('pressure').rotation_euler.y*30/pi
 y=(15+part('ammonia').rotation_euler.y*22.5/pi)/100
 phi=.75+(part('cursor').location.x-1.55)/8.64
 assert abs(16+part('valve').rotation_euler.y*32/pi-p)<.00001
 assert abs(phi*y/(((1-y)/4)**.5*(3*(1-y)/4)**1.5)*.1/p-.00375)<1e-7
print('Verified 577 native frames')
# Blender-only schematic markers. WebGL draws the same populations using GPU sprites.
group=collection('06 • Gas populations / schematic')
dotMesh={}
for kind,limit,tag,radius in [(0,17,'Signal',.051),(1,60,'Porcelain',.033),(2,20,'Ink',.043)]:
 geo=bmesh.new();bmesh.ops.create_icosphere(geo,subdivisions=2,radius=radius)
 data=B.data.meshes.new('Gas '+tag);geo.to_mesh(data);geo.free()
 data.materials.append(M[tag])
 for poly in data.polygons:poly.use_smooth=True
 for j in range(limit):
  i=j+kind*100
  o=place(['NH3','H2','N2'][kind],data)
  r=.952*sqrt(((i+.36)*.61803398875)%1)
  for f in range(1,578,8):
   t=(f-1)/24
   a=i*2.39996+t*(1 if i%2 else -1)*(.44+.048*(i%9))
   o.location=P(X+r*cos(a),H+r*sin(a),.166+.47*sin(i*3.7+t*.76))
   y=(15+state(t)['ammonia']*22.5/pi)/100
   alpha=2*y/(1+y)
   count=[40*alpha,60*(1-alpha),20*(1-alpha)][kind]
   o.scale=(max(0,min(1,count-j))**.333333,)*3
   o.keyframe_insert('location',frame=f)
   o.keyframe_insert('scale',frame=f)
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
cam.lens=61
s.camera=hero
s.frame_set(24*19+1)
B.context.view_layer.update()
s.render.filepath='//frames/fugacitycell-'
B.ops.file.pack_all()
B.ops.wm.save_as_mainfile(filepath=str(root/'model/fugacitycell.blend'),compress=True)
s.render.filepath=str(root/'artifacts/bench/fugacitycell.png')
B.ops.render.render(write_still=True)
