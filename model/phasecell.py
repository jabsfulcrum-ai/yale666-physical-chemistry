"""V2 Water isobaric cooling cell. Run with model/phasecell.sh at the project root."""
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
group=collection('01b • Flow calorimeter / insulated bed')
X=2.588
for x in (-3.414,3.414):
 for z in (-.814,.814):pad(x,-2.416,z)
box('Tray',(0,-2.06,0),(8.316,.287,2.266),'Black',.071)
box('Air break',(0,-1.853,0),(8.147,.135,2.164),'Brushed',.044)
for x in (-3.402,3.402):
 for j in range(7):box('Vent',(x+.066*(j-3),-2.055,1.136),(.027,.161,.025),'Steel',.004)
plate('H2O   /   06.02',(-1.94,-2.059,1.149),1.872,.207)
plate('101.325 kPa',(1.923,-2.059,1.149),1.803,.207)
group=collection('02 • Rear cooling circuit / finned evaporator')
barrel(X)
for y,w,r,d,m in [(-1.614,.346,1.256,0,'Iron'),(-1.356,.17,1.294,0,'Brushed'),(-1.234,.072,1.139,0,'Steel'),(1.563,.166,1.144,.268,'Steel'),(1.678,.064,1.244,.268,'Chrome'),(1.803,.186,.64,.266,'Black')]:
 ring('Insulated end',(X,y,0),r,w,m,'y',d,n=80,edge=.016)
for i in range(4):
 ring('Convector',(X,1.732+.046*i,0),.933-.04*i,.022,'Brushed','y',.638,n=80)
for j in range(8):
 a=pi*j/4
 ring('Lock',(X+1.053*sin(a),1.76,1.053*cos(a)),.065,.117,'Steel','y',n=6)
for j in range(7):
 y=-.985+.344*j
 pts=[(X+1.131*cos(a*pi/24),y,-1.131*sin(a*pi/24)) for a in range(25)]
 pipe('Thermal loop',pts,.048,'Bronze',radius=.042)
for side in (-1,1):
 x=X+side*1.131
 ring('Return header',(x,.053,0),.083,2.391,'Bronze','y')
 for y in (-1.077,1.186):
  ring('Union',(x,y,0),.111,.116,'Steel','y',n=6)
 for j in range(7):ring('Tee',(x,-.985+.344*j,0),.093,.131,'Chrome','y',n=20)
for i in range(13):
 box('Aluminium fin',(.754,-1.453+i*.218,0),(.756,.071,1.376),'Brushed',.018)
for x in (.532,.987):
 ring('Heat exchanger core',(x,-.117,0),.155,3.238,'Bronze','y')
 for y in (-1.685,1.423):ring('Compression seal',(x,y,0),.206,.18,'Black','y',n=6)
box('Chiller',(.752,-1.711,0),(.866,.153,1.566),'Steel')
pipe('Out',[(.987,1.417,0),(.987,1.955,0),(1.457,1.955,0),(1.457,1.209,0)],.077,'Bronze',radius=.186)
pipe('Return',[(3.719,-1.079,0),(3.948,-1.079,0),(3.948,-1.525,-1.417),(.532,-1.525,-1.417),(.532,-1.525,0)],.074,'Bronze',radius=.166)
pipe('Control feed',[(.532,1.413,0),(.532,1.761,0),(.07,1.761,0)],.092,'Steel',radius=.147)
plate('COOLING    /    H2O',(X,-1.529,1.265),1.825,.23)
group=collection('03 • Calibrated platinum thermometer and liquid meter')
box('Control cabinet',(-2.053,.202,-.096),(4.113,3.979,1.34),'Iron',.161)
box('Nickel trim',(-2.057,.201,.57),(3.947,3.832,.154),'Steel',.057)
for x in (-3.885,-.229):
 for y in (-1.551,1.943):screw(x,y,.658,r=.055)
box('Backing',(-3.327,.105,.692),(.986,3.38,.109),'Black',.019)
box('Thermometer',(-3.327,.105,.76),(.866,3.272,.038),'Porcelain',.016)
box('Capillary',(-3.585,.105,.801),(.088,3.067,.042),'Ink',.009)
for i in range(66):
 y=.105+2.88*(i/65-.5)
 box('Temperature etch',(-3.437,y,.789),(.168 if i%5==0 else .079,.013,.012),'Ink',.002)
 if i%5==0:text(str(i*2-10),(-3.122,y,.789),.169,'Ink')
pivots['thermometer']=(-3.585,.105,.879)
box('Reading',(-3.585,.105,.879),(.139,.139,.091),'Black',.011,'thermometer')
box('Reference stripe',(-3.51,.105,.944),(.278,.04,.043),'Signal',.006,'thermometer')
pick_up(-2.534,1.753,.701,'thermal')
plate('T   /   °C',(-3.319,1.935,.673),.898,.195)
bezel(-1.412,.797,1.109,'water','L   /   %',r=1.093)
group=collection('04 • Heat removal and phase indicator')
crank(-2.151,-.977,.86,.523,4)
sw(-.86,-1.097,.756,('G','L','S'),.276)
plate('PHASE',(-.86,-1.521,.672),.719,.171)
B.context.view_layer.update()
from glb import export
export(s,'phasecell',root/'artifacts/bench/phasecell.glb',pivots)
def state(t):
 def e(a,b):
  x=max(0,min(1,(t-a)/(b-a)))
  return x**3*(10-15*x+6*x*x)

 u=.125*e(1,3)+.25*(e(3,7)+e(7,11)+e(12,16))+.125*e(16,19)-e(20,24)
 ramp=lambda a,b:max(0,min(1,(u-a)/(b-a)))
 cond=ramp(.125,.375);ice=ramp(.625,.875);water=cond-ice
 temp=120-20*ramp(0,.125)-99.9975*ramp(.375,.625)-10.0025*ramp(.875,1)
 return dict(thermometer=(temp-55)*2.88/130,thermal=(temp-55)*pi/97.5,water=(100*water-50)*pi/75,piston=.2-.42*cond+.12*ice,selector=(ice+cond-1)*pi/2,wheel=u*1.5*pi,ice=ice,gas=1-cond)
for k,pivot in pivots.items():
 c=place('Motion '+k,None);c.location=P(*pivot);c.empty_display_size=.1
 for o in list(s.objects):
  if o.get('part')==k:o.parent=c;o.matrix_parent_inverse=Matrix.Translation(-c.location)
 for f in range(1,578):
  v=state((f-1)/24)[k]
  prop='location'

  if k not in ('piston','thermometer'):c.rotation_euler.y=v;prop='rotation_euler'
  else:c.location.z=pivot[1]+v
  c.keyframe_insert(prop,frame=f)
for t,label in [(0,'Steam'),(3,'Condensation'),(5,'Vapour + water'),(9,'Liquid'),(12,'Freezing'),(14,'Ice + water'),(19,'Ice')]:s.timeline_markers.new(label,frame=1+t*24)
# Evaluated hardware clearance, measured from the geometry rather than the control signal.
stop=max((o for o in s.objects if o.name.startswith('Piston / Steel')),key=lambda o:o.location.z)
gland=B.data.objects['Cell / Signal']
min_clearance=float('inf')
for f in range(577,0,-1):
 s.frame_set(f)
 part=lambda k:B.data.objects['Motion '+k]
 z=state((f-1)/24)
 for k in pivots:
  val=part(k).location.z-pivots[k][1] if k in ('piston','thermometer') else part(k).rotation_euler.y
  assert abs(z[k]-val)<1e-6
 gap=min((stop.matrix_world @ Vector(q)).z for q in stop.bound_box)-max((gland.matrix_world @ Vector(q)).z for q in gland.bound_box)
 min_clearance=min(min_clearance,gap)
 assert gap>.025,(f,gap)
print('Verified 577 native frames, minimum stop clearance',min_clearance)
group=collection('06 • Phase tracers / illustrative lattice')
tracks=[]
for i in range(64):
 geo=bmesh.new();bmesh.ops.create_icosphere(geo,subdivisions=2,radius=.073)
 data=B.data.meshes.new('H2O');geo.to_mesh(data);geo.free()
 data.materials.append(M['Ink' if i%4 else 'Signal'])
 for poly in data.polygons:poly.use_smooth=True
 o=place('Tracer '+str(i),data)
 for f in range(1,578):
  t=(f-1)/24;z=state(t)
  h=max(0,min(1,64*z['ice']-i));g=max(0,min(1,64*z['gas']-63+i))
  a=.065*(1-h)+.03*g;dx=.34+.025*h
  o.location=P(X+(i%4-1.5)*dx+a*sin(5.36*i+1.37*t),-1.13+(i//16+.5)*(1.89+z['piston'])/4+a*cos(4.3*i+1.8*t),(i//4%4-1.5)*dx+a*sin(2.87*i+1.95*t))
  o.keyframe_insert('location',frame=f)
for f in range(1,578):
 s.frame_set(f)
 mechanics=[part(k).location.z-pivots[k][1] if k in ('piston','thermometer') else part(k).rotation_euler.y for k in pivots]
 tracers=[]
 for i in range(64):
  x,y,z=B.data.objects['Tracer '+str(i)].location
  tracers.append([x,z,-y])
 tracks.append([dict(zip(pivots.keys(),mechanics)),tracers])
(root/'artifacts/bench/phasecell-native.json').write_text(json.dumps(tracks,separators=(',',':')))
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
s.frame_set(24*5+1)
B.context.view_layer.update()
s.render.filepath='//frames/phasecell-'
B.ops.file.pack_all()
B.ops.wm.save_as_mainfile(filepath=str(root/'model/phasecell.blend'),compress=True)
s.render.filepath=str(root/'artifacts/bench/phasecell.png')
B.ops.render.render(write_still=True)
