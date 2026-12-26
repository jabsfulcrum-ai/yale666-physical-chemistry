"""Shared materials, lathed gauges, threaded ferrules and linkages. Executed inside each rig build."""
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
def plinth(width,top,depth,stamp,feet):
 for x in [-feet,feet]:
  for z in [-depth*.34,depth*.34]:
   ring('Isolation foot',(x,top-.52,z),.216,.154,'Rubber','y')
   ring('Levelling jack',(x,top-.427,z),.168,.112,'Chrome','y',n=6)
 box('Bed',(0,top-.23,0),(width,.397,depth),'Iron',.094)
 box('Top rail',(0,top,0),(width-.141,.072,depth-.1),'Brushed',.025)
 plate(stamp,(0,top-.218,depth*.5+.001),3.28,.291)
 for t in [-1,1]:
  for i in range(5):
   box('Milled vent',(t*(width*.5-.427-i*.159),top-.217,depth*.5+.002),(.05,.208,.012),'Rubber',.004)
  screw(t*1.83,top-.22,depth*.5)
def union(x,y,z,r=.16):
 ring('Coupling',(x,y,z),r,.209,'Brushed','y',n=6)
 for j in (-1,1):ring('O-ring',(x,y+.095*j,z),r*.86,.039,'Black','y')
def dial(x,y,z,r,label,step,dual=False):
 for rr,mid,thick,m,inner in [(1,-.26,.45,'Steel',0),(.994,.004,.102,'Black',0),(.979,.064,.14,'Chrome',.867),(.911,.12,.074,'Iron',.84),(.846,.08,.043,'Porcelain',0)]:
  ring('Pressure capsule',(x,y,z+r*mid),rr*r,thick*r,m,inner=inner*r,n=112,edge=.012)
 for j in range(12):
  a=j*pi/6
  screw(x+r*.944*sin(a),y+r*.944*cos(a),z+r*.138,r=.026*r)
 for j in range(81):
  a=(j-40)*pi/60
  rr=.744 if j%10 else .709
  o=box('Scale',(x+rr*r*sin(a),y+rr*r*cos(a),z+.114*r),((.011 if j%5 else .018)*r,(.071 if j%5 else .129)*r,.009*r),'Ink',.002)
  o.rotation_euler.y=a
 for j in range(-2,3):
  a=j*pi/3
  text(str(step*(j+2)),(x+r*.53*sin(a),y+r*.53*cos(a),z+.115*r),.132*r,'Ink')
 plate(label,(x,y-.536*r,z+.113*r),.816*r,.186*r)
 ring('Bearing',(x,y,z+.15*r),.112*r,.095*r,'Iron')
 if dual:
  pivots['reference']=(x,y,z+.181*r)
  box('Ideal needle',(x,y+.367*r,z+.181*r),(.034*r,.73*r,.018*r),'Ink',.005,'reference')
  box('Scope tip',(x,y+.682*r,z+.181*r),(.068*r,.085*r,.024*r),'Ink',.007,'reference')
 pivots['total']=(x,y,z+.223*r)
 box('Live needle',(x,y+.272*r,z+.223*r),(.029*r,.89*r,.017*r),'Signal',.005,'total')
 box('Tail',(x,y-.155*r,z+.223*r),(.079*r,.171*r,.028*r),'Iron',.008,'total')
 ring('Hardened boss',(x,y,z+.232*r),.085*r,.085*r,'Chrome',g='total')
 screw(x,y,z+.278*r,'total',.041*r)
def native():
 B.context.view_layer.update()
 from glb import export
 export(s,kind,root/('artifacts/'+kind+'.glb'),pivots)
 for k,pivot in pivots.items():
  c=place('Motion '+k,None);c.location=P(*pivot);c.empty_display_size=.1
  for o in list(s.objects):
   if o.get('part')==k:o.parent=c;o.matrix_parent_inverse=Matrix.Translation(-c.location)
  for f in range(1,578):
   t=(f-1)/24
   x,y,p=law(t)
   if k=='reference':c.rotation_euler.y=(46.3*x/15-2)*pi/3
   elif k=='total':c.rotation_euler.y=(p/(15 if kind=='actimeter' else 25)-2)*pi/3
   elif k in ('leadX','leadA'):c.rotation_euler.x=(x if k=='leadX' else y)*pi*8
   else:
    delta=(x if k=='liquid' else y)
    c.location=P(*pivot)+P(*(delta*j for j in travel))
   for prop in ['location','rotation_euler']:c.keyframe_insert(prop,frame=f)
 for t,label in zip((0,3,4,9,12,17,19),labels):s.timeline_markers.new(label,frame=1+t*24)
def progress(t):
 def ease(a,b):
  x=max(0,min(1,(t-a)/(b-a)))
  return x*x*x*(10-15*x+6*x*x)
 h=.6 if kind=='actimeter' else .5
 return (h*ease(4,9)+(1-h)*ease(12,17))*(1-ease(19,23))
def markers(count,fn):
 geo=bmesh.new();bmesh.ops.create_icosphere(geo,subdivisions=2,radius=.047)
 data=B.data.meshes.new('Tracer');geo.to_mesh(data);geo.free();data.materials.append(M['Ink'])
 for poly in data.polygons:poly.use_smooth=True
 for i in range(count):
  ob=place('Tracer',data);ob.material_slots[0].link='OBJECT'
  mat=M['Signal'].copy();ob.material_slots[0].material=mat
  tint=mat.node_tree.nodes.get('Principled BSDF').inputs['Base Color']
  last=None
  for f in range(1,578):
   t=(f-1)/24
   a,b,_=law(t)
   xyz,tag=fn(i,t,a,b)
   ob.location=P(*xyz);ob.keyframe_insert('location',frame=f)
   if last!=tag:
    if last:tint.keyframe_insert('default_value',frame=f-1)
    tint.default_value=M[tag].node_tree.nodes.get('Principled BSDF').inputs['Base Color'].default_value
    tint.keyframe_insert('default_value',frame=f)
   last=tag
def verify():
 for f in range(1,578):
  s.frame_set(f)
  x,y,p=law((f-1)/24)
  for k,pivot in pivots.items():
   c=B.data.objects['Motion '+k]
   if k=='reference':assert abs((c.rotation_euler.y*3/pi+2)*15-46.3*x)<.0001
   elif k=='total':assert abs((c.rotation_euler.y*3/pi+2)*(15 if kind=='actimeter' else 25)-p)<.0001
   elif k in ('leadX','leadA'):assert abs(c.rotation_euler.x-(x if k=='leadX' else y)*pi*8)<.0001
   else:assert (c.location-P(*pivot)-P(*travel)*(x if k=='liquid' else y)).length<.00001
 print('Verified 577 native frames',kind)
def render(camera,aim,lens):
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
 hero.location=P(*camera)
 hero.rotation_euler=(P(0,aim,0)-hero.location).to_track_quat('-Z','Y').to_euler()
 cam.lens=lens
 s.camera=hero
 s.frame_set(24*9+1)
 B.context.view_layer.update()
 s.render.filepath='//frames/'+kind+'-'
 B.ops.file.pack_all()
 B.ops.wm.save_as_mainfile(filepath=str(root/('model/'+kind+'.blend')),compress=True)
 s.render.filepath=str(root/('artifacts/bench/'+kind+'.png'))
 B.ops.render.render(write_still=True)
