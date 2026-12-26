"""V2 Isothermal dimer dissociation cell. Run with model/dissociator.sh at the project root."""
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

plate('DISSOCIATION    /    05.03',(-2.42,-2.17,1.18),2.79,.33)
plate('298.15 K',(2.88,-2.17,1.18),1.52,.33)
for i in range(35):box('Base index',(-.78+i*.077,-2.18,1.18),(.014,.2 if i%5==0 else .095,.01),'Signal' if i%10==0 else 'Ivory',.003)
X,Y=-3.47,.46
group=collection('02 • Isothermal cell and pressure ram')
for x in (-3.633,1.19,2.88):
 box('Yoke',(x,-.91,-.25),(.36,1.96,1.02),'Steel',.075)
 box('Foot',(x,-1.82,-.25),(.63,.145,1.32),'Brushed',.038)
 for y in (-1.14,-1.47):screw(x,y,.26)
ring('Jacket',(X+2.31,Y,0),.968,4.62,'Glass','x',.919,n=96)
for d,x in [(-1,X),(1,X+4.62)]:
 for ofs,R,h,m in [(.041,1.075,.082,'Chrome'),(.154,1.019,.152,'Steel'),(.257,.89,.058,'Brushed'),(.312,.294,.127,'Iron')]:
  ring('Flange',(x+d*ofs,Y,0),R,h,m,'x',n=80)
 for j in range(12):
  a=j*pi/6
  ring('Bolt',(x+d*.258,Y+.947*cos(a),.947*sin(a)),.058,.073,'Chrome','x',n=6)
 for j in range(4):
  ring('Collar',(x+d*(.4+.035*j),Y,0),.18,.019,'Brushed','x')
for d in (-1,1):
 for z in (-.61,.61):
  ring('Tie bar',(-1.16,Y+d*.863,z),.036,5.14,'Chrome','x')
pipe('Capillary',[(-4.02,Y,0),(-4.07,Y,0),(-4.07,1.89,0),(-4.07,1.89,-.48),(2.78,1.89,-.48),(2.78,1.23,-.48)],.052,'Bronze')
for x in (-3.34,-1.16,.85):
 ring('Sleeve',(x,1.89,-.48),.087,.17,'Brushed','x',n=8)
 box('Retainer',(x,1.7,-.48),(.116,.31,.115),'Steel')
box('Contrast screen',(-1.16,Y,-1.04),(4.61,1.71,.058),'Ivory',.023)
pivots['gas']=(X,Y,0)
gas=ring('NO2 absorption',(X+.5,Y,0),.911,1,'Glass','x',g='gas',n=96,edge=0)
pivots['ram']=(X,Y,0)
for ofs,R,h,m in [(.037,.892,.074,'Chrome'),(.095,.913,.042,'Rubber'),(.161,.902,.09,'Brushed'),(.229,.913,.046,'Rubber'),(.292,.897,.08,'Iron'),(.362,.59,.06,'Brushed'),(.426,.33,.086,'Black')]:
 ring('Sealed head',(X+ofs,Y,0),R,h,m,'x',g='ram',n=80)
pivots['shaft']=(1.15,Y,0)
ring('Ram stem',(.65,Y,0),.169,1,'Chrome','x',g='shaft',n=64,edge=0)
group=collection('03 • Volume reference')
box('Ruler',(-1.16,-.912,.68),(4.9,.522,.22),'Iron',.038)
box('Ivory scale',(-1.16,-.912,.814),(4.776,.434,.049),'Porcelain',.015)
for i in range(71):
 x=X+.065*i
 h=.192 if not i%10 else .133 if not i%5 else .083
 box('Volume tick',(x,-.704-h/2,.849),(.021 if not i%5 else .01,h,.012),'Ink',.001)
 if not i%10:text(str(i),(x,-1.003,.85),.147,'Ink')
ring('Guide',(-1.16,-.607,.95),.038,4.99,'Chrome','x')
box('Cursor',(X,-.608,.96),(.263,.143,.13),'Black',.018,'ram')
box('Piston indicator',(X,-.528,1.038),(.042,.652,.052),'Signal',.008,'ram')
screw(X,-.605,1.079,'ram',.048)
plate('V  /  L',(-2.922,-1.388,.68),1.226,.297)
plate('N2O4    /    2 NO2',(-.44,-1.388,.68),2.701,.297)
group=collection('04 • Partial pressure')
box('Transducer',(2.76,-1.15,.184),(2.5,1.267,1.035),'Black',.086)
box('Bezel',(2.76,-1.15,.727),(2.395,1.129,.091),'Brushed',.041)
box('Readout',(2.76,-1.24,.804),(2.237,.693,.059),'Ivory',.016)
plate('NO2    /    kPa',(2.76,-.733,.794),1.598,.264)
for i in range(41):
 x=1.8+.048*i
 h=.179 if not i%5 else .088
 box('Partial tick',(x,-1.174+h/2,.843),(.015,h,.01),'Ink',.001)
 if i%5==0:text(str(i),(x,-1.284,.847),.134,'Ink')
ring('Guide',(2.76,-1.496,.911),.037,2.076,'Chrome','x')
pivots['index']=(1.8,-1.496,.911)
box('Cursor',(1.8,-1.496,.915),(.18,.121,.116),'Black',.017,'index')
box('Index',(1.8,-1.267,.94),(.032,.444,.035),'Signal',.007,'index')
screw(1.8,-1.496,.98,'index',.038)
Y=.716
for x,k,lab in [(2.76,'needle','P  /  kPa')]:
 group=collection('02 / '+k)
 for r,z,h,m in [(1.286,-.13,.72,'Steel'),(1.35,.29,.2,'Iron'),(1.286,.43,.12,'Chrome'),(1.234,.53,.12,'Black'),(1.137,.609,.04,'Porcelain')]:
  ring('Machined case',(x,Y,z),r,h,m,n=128)
 for j in range(12):
  a=j*pi/6
  screw(x+1.181*sin(a),Y+1.181*cos(a),.594,r=.034)
 for j in range(121):
  a=(j-60)*pi/90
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


B.context.view_layer.update()
from glb import export
export(s,'dissociator',root/'artifacts/dissociator.glb',pivots)
amber=material('Absorption',['984514',0,.55,None,0])
gas.data.materials[0]=amber
alpha=amber.node_tree.nodes.get('Principled BSDF').inputs['Alpha']
def state(t):
 def ease(a,b):
  x=max(0,min(1,(t-a)/(b-a)))
  return x*x*x*(10-15*x+6*x*x)
 p=100-25*(ease(4,9)+ease(9,12)-2*ease(17,22))
 a=sqrt(.1456/(.1456+.04*p))
 v=(1+a)*8.314462618*298.15/p
 l=.065*v
 pb=2*p*a/(1+a)
 return dict(ram=l,needle=(p-60)*pi/90,shaft=4.62-l-.428,gas=l,index=.048*pb),1-math.exp(-.021*pb)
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
  elif k in ('shaft','gas'):
   c.scale.x=v;c.keyframe_insert('scale',frame=f)
   if k=='gas':
    alpha.default_value=atten;alpha.keyframe_insert('default_value',frame=f)
  else:
   c.location.x=pivot[0]+v;c.keyframe_insert('location',frame=f)
for t,label in [(0,'Initial'),(3,'Read'),(4,'Expand'),(9,'75 kPa'),(12,'50 kPa'),(17,'Absorption'),(19,'Compress')]:s.timeline_markers.new(label,frame=1+t*24)
for f in range(577,0,-1):
 s.frame_set(f)
 part=lambda k:B.data.objects['Motion '+k]
 p=60+part('needle').rotation_euler.y*90/pi
 v=(part('ram').location.x-X)/.065
 a=p*v/(8.314462618*298.15)-1
 pb=(part('index').location.x-1.8)/.048
 assert abs(pb**2/(100*(p-pb))-.1456)<1e-5 and abs(pb*(1+a)-2*p*a)<.0001
 assert abs(part('shaft').scale.x+part('gas').scale.x-4.192)<1e-5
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
cam.lens=61
s.camera=hero
s.frame_set(24*8+1)
B.context.view_layer.update()
s.render.filepath='//frames/dissociator-'
B.ops.file.pack_all()
B.ops.wm.save_as_mainfile(filepath=str(root/'model/dissociator.blend'),compress=True)
s.render.filepath=str(root/'artifacts/bench/dissociator.png')
B.ops.render.render(write_still=True)
