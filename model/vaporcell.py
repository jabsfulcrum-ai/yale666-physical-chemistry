"""V2 Isothermal flash equilibrium cell. Run with model/vaporcell.sh at the project root."""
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
group=collection('01b • Lever-rule comparator')
X=-1.337
for x in (-3.736,3.759):
 for z in (-.773,.773):pad(x,-2.529,z)
box('Beam',(0,-1.91,0),(8.77,.847,2.537),'Iron',.119)
box('Rolled edge',(0,-1.471,0),(8.602,.07,2.449),'Chrome',.017)
box('Measure',(0,-1.919,1.279),(8.596,.77,.077),'Steel',.028)
box('Etched beam',(0,-1.914,1.333),(7.104,.319,.039),'Porcelain',.008)
for j in range(51):
 x=(j/50-.5)*6.66
 box('Fraction mark',(x,-1.835,1.365),(.014,.107 if j%5==0 else .062,.018),'Ink',.002)
 if j%5==0:text(str(2*j),(x,-1.984,1.363),.132,'Ink')
for y in (-1.658,-2.172):
 box('Runner',(0,y,1.335),(7.18,.089,.049),'Black',.012)
for x,l in [(-3.921,'A'),(3.921,'B')]:
 plate(l,(x,-1.908,1.344),.446,.249)
 for y in (-1.631,-2.191):screw(x,y,1.347)
for k,l,side in [('liquidMark','x',1),('vaporMark','y',1),('feedMark','z',-1)]:
 y=-1.915+side*.256
 pivots[k]=(0,y,1.41)
 box('Rider',(0,y,1.41),(.251,.189,.086),'Black',.014,k)
 box('Sighting line',(0,y-side*.107,1.459),(.033,.131,.026),'Signal',.005,k)
 text(l,(0,y+side*.019,1.466),.148,'Porcelain',k)
group=collection('02 • Flash vessel / hydraulic hood')
barrel(X,False)
for y,w,r,d,m in [(-1.379,.113,1.219,0,'Brushed'),(-1.261,.122,1.109,0,'Black'),(1.551,.142,1.099,.272,'Black'),(1.685,.126,1.153,.266,'Chrome'),(1.818,.14,.703,.265,'Iron')]:
 ring('End cap',(X,y,0),r,w,m,'y',d,n=96,edge=.017)
for side in (-1,1):
 for z in (-.624,.624):
  rod(X+side*.999,z,-1.406,1.89,.055)
  ring('Flange',(X+side*.999,1.706,z),.109,.163,'Brushed','y',n=6)
pivots['stem']=(X,2.079,0)
ring('Telescopic spindle',(X,1.579,0),.198,1,'Chrome','y',g='stem',n=64,edge=0)
ring('Regulator plate',(X,2.117,0),.342,.076,'Black','y',n=64)
pivots['liquid']=(X,-1.2,0)
ring('Liquid column',(X,-.7,0),.924,1,'Glass','y',g='liquid',n=80,edge=0)
pivots['surface']=(X,-1.2,0)
ring('Meniscus',(X,-1.2,0),.918,.018,'Signal','y',.854,g='surface',n=96)
ring('Meniscus inside',(X,-1.2,0),.854,.014,'Glass','y',g='surface',n=96)
plate('FLASH   /   06.03',(X,1.622,1.165),1.87,.248)
group=collection('03 • Thermostatic immersion bath / open return')
for y,h,r,m in [(-1.311,.246,.706,'Black'),(-1.126,.124,.677,'Chrome'),(.236,2.612,.517,'Iron'),(1.609,.135,.672,'Brushed'),(1.77,.19,.444,'Black')]:
 ring('Bath pump',(-3.545,y,0),r,h,m,'y',n=72)
for i in range(12):
 ring('Heat sink',(-3.545,-.968+i*.215,0),.641,.063,'Steel','y',.509,n=72,edge=.012)
for i in range(6):
 a=i*pi/3
 ring('Lock',(-3.545+.565*sin(a),1.715,.565*cos(a)),.056,.076,'Steel','y',n=6)
pipe('Thermostat feed',[(-3.545,1.728,0),(-3.545,2.245,0),(X-.718,2.245,0),(X-.718,1.713,0)],.083,'Bronze',radius=.177)
pipe('Bath return',[(-3.545,-1.173,0),(-3.545,-1.173,-1.154),(X,-1.173,-1.154),(X,-1.173,-.989)],.082,'Bronze',radius=.103)
for x in (-3.189,-2.394):ring('Union',(x,2.245,0),.136,.21,'Chrome','x',n=6)
plate('373.15 K',(-3.545,.296,.669),1.108,.209)
group=collection('04 • Pressure regulator and vapor fraction meter')
for x,title,k,value in [(1.042,'P  /  kPa','pressure',20),(3.205,'G  /  %','fraction',10)]:
 ring('Mount',(x,-1.339,0),.84,.191,'Iron','y',n=72)
 ring('Pedestal',(x,-.488,0),.323,1.625,'Brushed','y',n=64)
 ring('Union',(x,-.133,0),.445,.202,'Steel','y',n=6)
 bezel(x,.969,.413,k,title,step=value,r=1.001)
 box('Meter stand',(x,-.746,.146),(1.889,1.246,1.124),'Iron',.171)
 box('Trim',(x,-.744,.711),(1.751,1.133,.079),'Brushed',.089)
 for a in (-1,1):
  for y in (-1.191,-.297):screw(x+a*.755,y,.752,r=.046)
pipe('Pressure line',[(X+.687,1.698,-.294),(X+.687,2.246,-.294),(1.042,2.246,-.294),(1.042,.969,-.294),(1.042,.969,.054)],.062,'Steel',radius=.155)
crank(1.042,-.743,.946,.482,3)
sw(3.205,-.943,.862,('.30','.50','.70'),.274)
plate('z   /   BENZENE',(3.205,-.326,.768),1.256,.173)
B.context.view_layer.update()
from glb import export
export(s,'vaporcell',root/'artifacts/bench/vaporcell.glb',pivots)
def state(t):
 def e(a,b):
  x=max(0,min(1,(t-a)/(b-a)))
  return x**3*(10-15*x+6*x*x)


 u=.15*e(1,3)+.35*e(4,9)+.35*e(10,15)+.15*e(16,18)-.5*e(18,20)-.5*e(21,24)
 z=.5
 b=(74.17+180.1)/2;d=2/(1/74.17+1/180.1)
 p=b+8*(1-u/.15) if u<.15 else d-8*(u-.85)/.15 if u>.85 else b-(b-d)*(u-.15)/.7
 x=(p-74.17)/(180.1-74.17);y=180.1*x/p
 q=0 if p>=b-1e-9 else 1 if p<=d+1e-9 else (z-x)/(y-x)
 l=.86*(1-q);v=168*q/p
 return dict(liquidMark=(max((d-74.17)/105.93,min(x,z))-.5)*6.66,vaporMark=(min(180.1*z/b,max(y,z))-.5)*6.66,feedMark=0,hasX=p>=d-1e-9,hasY=p<=b+1e-9,pressure=(p-100)*pi/150,fraction=(100*q-50)*pi/75,piston=l+v-2,selector=0,wheel=u*1.5*pi,stem=2.079-(-1.2+l+v+.425),liquid=l,surface=l,v=v,q=q,x=min(x,z),y=max(y,z))
for k,pivot in pivots.items():
 c=place('Motion '+k,None);c.location=P(*pivot);c.empty_display_size=.1
 for o in list(s.objects):
  if o.get('part')==k:o.parent=c;o.matrix_parent_inverse=Matrix.Translation(-c.location)
 for f in range(1,578):
  z=state((f-1)/24);v=z[k]
  if k.endswith('Mark'):
   c.location.x=pivot[0]+v;prop='location'
   c.scale=(float(k=='feedMark' or z['hasX' if k=='liquidMark' else 'hasY']),)*3
   c.keyframe_insert('scale',frame=f)
  elif k in ('stem','liquid'):c.scale.z=v;prop='scale'
  elif k in ('piston','surface'):
   c.location.z=pivot[1]+v;prop='location'
   if k=='surface':
    level=min(1,z['liquid']/.025,z['v']/.025)
    c.scale=(1,1,level) if level else (0,0,0)
    c.keyframe_insert('scale',frame=f)
  else:c.rotation_euler.y=v;prop='rotation_euler'
  c.keyframe_insert(prop,frame=f)
for t,label in [(0,'Liquid'),(3,'Bubble point'),(5,'First vapour'),(9,'Tie line'),(15,'Dew point'),(18,'Vapour'),(20,'Condensation')]:s.timeline_markers.new(label,frame=1+t*24)
for f in range(577,0,-1):
 s.frame_set(f)
 part=lambda k:B.data.objects['Motion '+k]
 p=100+part('pressure').rotation_euler.y*150/pi
 q=.5+part('fraction').rotation_euler.y*.75/pi
 h=part('piston').location.z
 assert abs(h+.425+part('stem').scale.z-2.079)<1e-6 and h+.434<1.475
 assert abs(part('surface').location.z+1.2-.86*(1-q))<1e-6
 assert abs(h-part('surface').location.z-168*q/p)<1e-6
 if 1e-6<q<1-1e-6:
  x=(p-74.17)/105.93
  assert abs((1-q)*x+q*180.1*x/p-.5)<1e-6
print('Verified 577 native frames: spindle, phase inventory and vapour fraction')
group=collection('06 • Binary liquid and vapour')
for kind,tag in enumerate(('Signal','Ink')):
 geo=bmesh.new();bmesh.ops.create_icosphere(geo,subdivisions=2,radius=.052)
 data=B.data.meshes.new('Marker '+tag);geo.to_mesh(data);geo.free()
 data.materials.append(M[tag])
 for poly in data.polygons:poly.use_smooth=True
 for gas in [0,1]:
  for j in range(40):
   i=j+60*kind+120*gas
   o=place(('Vapour ' if gas else 'Liquid ')+('A' if kind else 'B'),data)
   r=.831*sqrt(((i+.36)*.61803398875)%1)
   for f in range(1,578):
    t=(f-1)/24;z=state(t)
    a=i*2.39996+(.42 if gas else .09)*sin(i*3.7+t*(1.65 if gas else .69))
    h=.17+.66*((i*37%79+.5)/79)
    h+=.045*sin(i*7.39+t*1.65) if gas else 0
    thick=z['v'] if gas else z['liquid']
    y=-1.2+(z['liquid'] if gas else 0)+h*thick
    o.location=P(X+r*cos(a),y,r*sin(a))
    frac=z['y'] if gas else z['x']
    count=80*(z['q'] if gas else 1-z['q'])*(1-frac if kind else frac)
    o.scale=(max(0,min(1,count-j))**.5*min(1,thick/.5),)*3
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
s.frame_set(24*9+1)
B.context.view_layer.update()
s.render.filepath='//frames/vaporcell-'
B.ops.file.pack_all()
B.ops.wm.save_as_mainfile(filepath=str(root/'model/vaporcell.blend'),compress=True)
s.render.filepath=str(root/'artifacts/bench/vaporcell.png')
B.ops.render.render(write_still=True)
