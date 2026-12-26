"""V2 NO orientation rig. Run with model/crystal.sh at the project root."""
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
# Orientation demonstrator. Local Z is normal to the specimen plane.
pivots={}
for x in [-3.55,3.55]:
 for z in [-.72,.72]:
  ring('Isolation foot',(x,-2.7,z),.24,.15,'Rubber','y')
  ring('Adjuster',(x,-2.56,z),.22,.17,'Chrome','y',n=6)
box('Base',(0,-2.31,0),(8.34,.39,2.13),'Iron',.11)
box('Machined edge',(0,-2.11,0),(8.24,.085,2.04),'Brushed',.034)
plate('N O    /    03.05',(-2.63,-2.31,1.068),2.37,.29)
for j in range(51):
 box('Index',(.34+j*.065,-2.28,1.071),(.013,.19 if j%5==0 else .08,.01),'Signal' if j%10==0 else 'Porcelain',.002)
for j in [-1,1]:
 x=j*3.78
 box('Upright',(x,.06,0),(.39,4.3,.72),'Brushed',.073)
 box('Rail',(x,.06,.37),(.225,3.92,.04),'Iron',.019)
 for y in [-1.8,-1,1,1.8]:screw(x,y,.4)
 for y in [-2,2.1]:ring('Stop',(x,y,0),.33,.16,'Chrome','y')
 for y in [-1.9,1.93]:
  ring('Crossbar',(0,y,-.28),.105,7.32,'Chrome','x')
 for k in range(13):box('Vernier',(x,-.76+k*.13,.403),(.17 if k%3==0 else .095,.018,.012),'Signal' if k==6 else 'Ivory',.002)
box('Back panel',(0,0,-.55),(6.99,3.99,.29),'Iron',.12)
box('Grid face',(0,0,-.38),(6.92,3.88,.08),'Black',.05)
for y in [-1.8,1.8]:
 box('Trim',(0,y,-.29),(6.63,.04,.04),'Brushed',.009)
for x in [-3.32,3.32]:
 box('Trim',(x,0,-.29),(.04,3.64,.04),'Brushed',.01)
 for y in [-1.7,1.7]:screw(x,y,-.23)
group=collection('02 • NO orientation / rotors')
for j in range(12):
 x=(j%4-1.5)*1.6;y=(1-j//4)*1.19
 g='rotor'+str(j);pivots[g]=(x,y,.18)
 for r,d,w,m in [(.551,-.295,.08,'Steel'),(.505,-.232,.06,'Brushed'),(.46,-.208,.06,'Bore'),(.128,-.052,.32,'Chrome')]:
  ring('Hub',(x,y,d),r,w,m,n=64)
 for k in range(24):
  a=k*pi/12
  ring('Index pin',(x+.515*cos(a),y+.515*sin(a),-.18),.027 if k%6==0 else .012,.035,'Signal' if k==0 else 'Ivory',n=10,edge=.002)
 ring('Spindle',(x,y,.18),.067,.66,'Chrome','x',g=g)
 for side,mat in [(-1,'Steel'),(1,'Porcelain')]:
  geom=bmesh.new()
  bmesh.ops.create_uvsphere(geom,u_segments=32,v_segments=20,radius=.235)
  data=B.data.meshes.new('Enamel');geom.to_mesh(data);geom.free()
  for poly in data.polygons:poly.use_smooth=True
  ob=place('O' if side>0 else 'N',data,mat,g)
  ob.location=P(x+.302*side,y,.18)
  ring('End mark',(x+.302*side,y,.413),.04,.012,'Signal' if side>0 else 'Ivory',g=g,n=24,edge=.002)
for x in [-4.13,4.13]:
 ring('Wheel',(x,0,0),.45,.29,'Black','x')
 ring('Edge',(x,0,0),.461,.084,'Signal','x')
 for k in range(40):
  a=k*pi/20
  ring('Grip',(x,.444*cos(a),.444*sin(a)),.026,.27,'Steel','x',n=8,edge=.002)
B.context.view_layer.update()
# The runtime follows a quintic curve. Bake the same law at each native frame.
B.context.preferences.edit.keyframe_new_interpolation_type='LINEAR'
def ease(t,start,stop):
 x=max(0,min(1,(t-start)/(stop-start)))
 return x*x*x*(10-15*x+6*x*x)
from glb import export
export(s,'crystal',root/'artifacts/crystal.glb',pivots)
for j in range(12):
 k='rotor'+str(j)
 c=place('Motion '+k,None);c.location=P(*pivots[k]);c.empty_display_size=.1
 for o in list(s.objects):
  if o.get('part')==k:
   o.parent=c;o.matrix_parent_inverse=Matrix.Translation(-c.location)
 for f in range(1,578):
  t=(f-1)/24
  a=pi*(ease(t,5,8) if j in (1,4,6,11) else ease(t,11,15))*(1-ease(t,18,22))
  c.rotation_euler.y=-a;c.keyframe_insert('rotation_euler',frame=f)
for t,name in [(0,'Crystal'),(5,'Turn'),(8,'Mixed'),(15,'Uniform reversal'),(22,'Restore')]:s.timeline_markers.new(name,frame=t*24+1)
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
hero.rotation_euler=(P(.06,-.36,0)-hero.location).to_track_quat('-Z','Y').to_euler()
cam.lens=59
s.camera=hero
s.frame_set(24*9+1)
B.context.view_layer.update()
s.render.filepath='//frames/crystal-'
B.ops.file.pack_all()
B.ops.wm.save_as_mainfile(filepath=str(root/'model/crystal.blend'),compress=True)
s.render.filepath=str(root/'artifacts/bench/crystal.png')
B.ops.render.render(write_still=True)
