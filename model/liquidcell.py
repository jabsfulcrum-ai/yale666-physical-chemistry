"""V2 Liquid equilibrium cell. Run with model/liquidcell.sh at the project root."""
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
group=collection('01b • Pressure comparator / independent beds')
X=-2.198
for x in (-3.6,-.8,.36,3.67):
 for z in (-.78,.78):pad(x,-2.424,z)
box('Reaction bed',(X,-2.028,0),(3.82,.431,2.65),'Iron',.074)
box('Isolating strip',(X,-1.79,0),(3.67,.063,2.58),'Brushed')
box('Recorder base',(2.015,-2.025,0),(4.206,.438,2.34),'Steel',.063)
box('Pump shaft',(-.182,-2.019,0),(.42,.186,1.158),'Chrome',.025)
plate('HIGH PRESSURE    /    05.08',(X,-2.027,1.343),3.136,.254)
plate('298.15 K     /     B / C     /     1 mol',(2.015,-2.026,1.19),3.435,.263)
group=collection('02 • Open hydraulic press / four pillars')
barrel(X)
box('Anvil',(X,-1.557,0),(3.524,.406,2.254),'Brushed',.077)
ring('Cell foot',(X,-1.277,0),1.079,.154,'Black','y',n=96)
# A crosshead bored through at the piston axis.
for y,h,w,d,m in [(1.681,.399,3.548,2.196,'Iron'),(1.901,.039,3.488,2.155,'Steel')]:
 for side in (-1,1):
  box('Beam',(X+side*(w+.585)*.25,y,0),((w-.585)*.5,h,d),m,.029)
  box('Bridge',(X,y,side*(d+.585)*.25),(.585,h,(d-.585)*.5),m,.018)
for side in (-1,1):
 x=X+1.523*side
 for z in (-.862,.862):
  rod(x,z,-1.699,2.111,.144)
  for h in (-1.28,1.403,1.925):ring('Clamp',(x,h,z),.208,.141,'Steel','y',n=6)
 for h in (-1.562,1.674):screw(x,h,1.126,r=.111)
 for i in range(14):ring('Thread',(x,1.025+.026*i,.862),.153,.011,'Iron','y',n=28)
plate('HYDRAULIC     /     dV',(X,1.681,1.116),2.23,.266)
pipe('Ram feed',[(X+.676,1.811,0),(X+.676,2.312,0),(1.215,2.312,0),(1.215,1.84,0)],.096,'Bronze',radius=.172)
for x in (-.875,.54):ring('Compression fitting',(x,2.312,0),.154,.254,'Brushed','x',n=6)
group=collection('03 • Differential pressure and composition recorder')
box('Recorder',(2.032,.736,-.151),(3.902,2.644,1.02),'Black',.121)
box('Nickel plate',(2.032,.736,.367),(3.774,2.518,.093),'Steel',.045)
for x,title,k,g in [(1.13,'P   /   MPa','pressure','pressIndex'),(2.907,'xC   /   %','composition','moleIndex')]:
 slot(x,.626,.45,g,1.747)
 plate(title,(x,1.785,.436),1.304,.209)
 pick_up(x+.674,-.251,.466,k)
 for j in range(5):box('Louvers',(x+.668,.955+.084*j,.42),(.188,.038,.028),'Black',.008)
for y in (-.331,1.84):
 for x in (.293,3.784):screw(x,y,.425,r=.059)
group=collection('04 • Volume switch and pressure regulator')
box('Console',(2.032,-1.084,.052),(3.982,1.447,1.789),'Iron',.083)
box('Lip',(2.032,-1.086,.968),(3.85,1.307,.088),'Steel',.044)
crank(1.066,-1.073,1.216,.561,3)
sw(2.94,-1.271,1.118,('-20','0','+20'),.321)
plate('dV    /    cm³ mol-1',(2.94,-.57,1.029),1.733,.182)
for x in (.282,3.786):
 for y in (-1.562,-.6):screw(x,y,1.012,r=.051)
B.context.view_layer.update()
from glb import export
export(s,'liquidcell',root/'artifacts/bench/liquidcell.glb',pivots)
def state(t):
 def e(a,b):
  x=max(0,min(1,(t-a)/(b-a)))
  return x**3*(10-15*x+6*x*x)

 u=e(1,3)-e(4,6)+e(7,9)-e(10,12)+e(15,17)-e(20,22)
 a=e(6,7)+e(12,14)-2*e(22,24)-1
 p=.1+99.9*u
 x=1/(1+math.exp(20*a*(p-.1)/(8.314462618*298.15)))
 return dict(pressIndex=(p/100-.5)*1.747,moleIndex=(x-.5)*1.747,pressure=(p-50)*pi/75,composition=(100*x-50)*pi/75,piston=.4*a*x,selector=a*pi/2,wheel=u*1.5*pi)
for k,pivot in pivots.items():
 c=place('Motion '+k,None);c.location=P(*pivot);c.empty_display_size=.1
 for o in list(s.objects):
  if o.get('part')==k:o.parent=c;o.matrix_parent_inverse=Matrix.Translation(-c.location)
 for f in range(1,578):
  v=state((f-1)/24)[k]
  prop='location'

  if k not in ('piston','pressIndex','moleIndex'):c.rotation_euler.y=v;prop='rotation_euler'
  else:c.location.z=pivot[1]+v
  c.keyframe_insert(prop,frame=f)
for t,label in [(0,'Reference'),(3,'Compression'),(4,'Composition'),(9,'Zero volume change'),(12,'Reset'),(17,'Expansion'),(19,'Compare')]:s.timeline_markers.new(label,frame=1+t*24)
# Evaluated hardware clearance, measured from the geometry rather than the control signal.
stop=max((o for o in s.objects if o.name.startswith('Piston / Steel')),key=lambda o:o.location.z)
gland=B.data.objects['Cell / Signal']
min_clearance=float('inf')
for f in range(577,0,-1):
 s.frame_set(f)
 part=lambda k:B.data.objects['Motion '+k]
 p=50+part('pressure').rotation_euler.y*75/pi
 x=(50+part('composition').rotation_euler.y*75/pi)/100
 dv=40*part('selector').rotation_euler.y/pi
 assert abs(.1+99.9*part('wheel').rotation_euler.y/(1.5*pi)-p)<1e-5
 assert abs(part('piston').location.z-.8-.02*dv*x)<1e-6
 assert abs(math.log(x/(1-x))+dv*(p-.1)/(8.314462618*298.15))<1e-6
 gap=min((stop.matrix_world @ Vector(q)).z for q in stop.bound_box)-max((gland.matrix_world @ Vector(q)).z for q in gland.bound_box)
 min_clearance=min(min_clearance,gap)
 assert gap>.025,(f,gap)
print('Verified 577 native frames, minimum stop clearance',min_clearance)
group=collection('06 • Liquid composition / schematic')
for kind,tag in enumerate(('Signal','Ink')):
 geo=bmesh.new();bmesh.ops.create_icosphere(geo,subdivisions=2,radius=.065)
 data=B.data.meshes.new('Liquid '+tag);geo.to_mesh(data);geo.free()
 data.materials.append(M[tag])
 for poly in data.polygons:poly.use_smooth=True
 for j in range(70):
  i=j if kind==0 else 99-j
  o=place(['C','B'][kind],data)
  r=.848*sqrt(((i+.36)*.61803398875)%1)
  for f in range(1,578):
   t=(f-1)/24
   a=i*2.39996+.24*sin(i*3.7+t*.92)
   z=state(t)
   h=((i*37)%100+.5)/100+.018*sin(i*7.39+t*1.35)
   o.location=P(X+r*cos(a),-1.069+h*(1.738+z['piston']),r*sin(a))
   x=50+z['composition']*75/pi
   count=100-x if kind else x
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
cam.lens=56
s.camera=hero
s.frame_set(24*19+1)
B.context.view_layer.update()
s.render.filepath='//frames/liquidcell-'
B.ops.file.pack_all()
B.ops.wm.save_as_mainfile(filepath=str(root/'model/liquidcell.blend'),compress=True)
s.render.filepath=str(root/'artifacts/bench/liquidcell.png')
B.ops.render.render(write_still=True)
