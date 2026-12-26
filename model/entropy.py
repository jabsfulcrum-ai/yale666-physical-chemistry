"""V2 twin calorimeter. Run with model/entropy.sh at the project root."""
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
s.render.resolution_y=1080
s.render.fps=24
s.frame_end=505
s.unit_settings.system='METRIC'
s.unit_settings.scale_length=.04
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
group=collection('01 • Bench / volume datum')
def screw(x,y,z,g='frame',r=.055):
 ring('Socket',(x,y,z),r,.038,'Brushed',g=g,n=18,edge=.005)
 ring('Hex recess',(x,y,z+.019),r*.49,.002,'Ink',g=g,n=6,edge=0)
def lathe(name,x0,x1,R,mat,ri=0,g='frame',edge=.008,n=80,y=0,z=0):
 return ring(name,((x0+x1)/2,y,z),R,x1-x0,mat,'x',ri,g,n,edge)
# Twin thermal masses. Origin in the mid-plane; y points up and z at viewer.
for x in (-4.52,4.52):
 for z in (-.96,.96):
  ring('Levelling pad',(x,-1.737,z),.245,.126,'Rubber','y',edge=.024)
  ring('Nut',(x,-1.627,z),.189,.094,'Steel','y',n=6)
box('Insulated bed',(0,-1.415,0),(10.42,.33,2.83),'Iron',.094)
box('Bead blasted rim',(0,-1.225,0),(10.26,.05,2.73),'Brushed',.022)
box('Upper liner',(0,-1.158,0),(10.07,.084,2.62),'Ceramic',.028)
box('Pinstripe',(0,-1.418,1.416),(9.9,.022,.012),'Brushed',0)
plate('03  /  03    +    ENTROPY',(0,-1.398,1.448),2.94,.288)
for x in (-4.83,-3.51,3.51,4.83):screw(x,-1.421,1.424)
pivots={'bridge':(0,.48,0),'shield':(0,0,1.752)}
for sign,name,metal,code in [(-1,'A','Bronze','left'),(1,'B','Brushed','right')]:
 group=collection('02 • Calorimeter '+name)
 def axis(label,u,v,r,mat,ri=0,edge=.009,n=72):
  return lathe(label,*sorted([sign*u,sign*v]),r,mat,ri,edge=edge,n=n,y=-.076)
 for x in (1.56*sign,4.24*sign):
  box('Thermal break',(x,-1.018,0),(.405,.196,1.6),'Black',.045)
  box('Saddle',(x,-.886,0),(.378,.19,1.45),'Steel',.062)
  for zz in (-.666,.666):ring('Stud',(x,-.768,zz),.073,.065,'Brushed','y',n=6)
 axis('Storage cell',1.24,4.42,.839,metal,edge=.039)
 for k in range(21):
  a=1.355+.145*k
  axis('Turned band',a,a+.065,.887,metal,.831,.012,64)
 for x in (1.08,4.38):
  axis('Retaining plate',x,x+.158,.98,'Steel',edge=.024)
  axis('Copper gasket',x+.16,x+.193,.947,'Bronze',edge=.007)
  axis('Registration collar',x+.193,x+.231,.907,'Black',edge=.005)
  axis('Nickel trim',x+.056,x+.091,.986,'Chrome',.976,.005)
  for i in range(10):
   a=2*pi*(i+.5)/10
   ring('Through bolt',(sign*(x+(-.036 if x<2 else .202)),.849*cos(a)-.076,.849*sin(a)),.066,.085,'Brushed','x',n=6,edge=.008)
 axis('End plate',4.538,4.674,.768,'Brushed',edge=.04)
 axis('Seal',4.674,4.69,.525,'Black',edge=.004)
 axis('Thermowell',4.69,4.846,.294,'Steel',n=8)
 axis('Lid screw',4.846,4.904,.15,'Bronze',edge=.015)
 axis('Heat port',.952,1.08,.545,'Bronze')
 box('Copper tongue',(sign*.759,.063,0),(.585,.672,.808),'Bronze',.042)
 box('Datum face '+name,(sign*.74,.4395,0),(.51,.081,.731),'Chrome',.012)
 # Protected capillary thermometer, 240–560 K at 0.8 degrees per K.
 x=sign*2.858;y=.275
 ring('Thermowell gasket',(x,y,.92),.34,.42,'Black')
 ring('Meter body',(x,y,1.181),.828,.433,'Iron',edge=.045,n=90)
 ring('Rolled bezel',(x,y,1.408),.827,.163,'Chrome',inner=.723,edge=.027,n=100)
 ring('Seal ring',(x,y,1.427),.743,.047,'Black',inner=.706,edge=.011,n=96)
 ring('Enamel dial',(x,y,1.416),.719,.039,'Porcelain',edge=.009,n=96)
 for t in range(240,561,5):
  angle=(400-t)*.8*pi/180
  major=t%40==0
  r=.603 if major else .632
  q=box('K scale',(x-r*sin(angle),y+r*cos(angle),1.441),(.021 if major else .011,.14 if major else .072,.006),'Ink',0)
  q.rotation_euler.y=-angle
  if major:text(str(t),(x-.455*sin(angle),y+.455*cos(angle),1.447),.093,'Ink')
 text('K',(x,y-.291,1.448),.167,'Black')
 text('T  /  '+name,(x,y-.517,1.446),.104,'Black')
 pivots[code]=(x,y,1.468)
 box('Pointer '+name,(x,y+.203,1.468),(.034,.752,.021),'Signal',.006,code)
 box('Counterweight',(x,y-.134,1.47),(.079,.124,.024),'Ink',.009,code)
 ring('Jewelled spindle',(x,y,1.49),.084,.041,'Black',n=40)
 ring('Spindle cap',(x,y,1.517),.044,.015,'Brushed',n=32)
 ring('Watch glass',(x,y,1.544),.708,.015,'Glass',n=80,edge=.004)
 plate('CELL   '+name,(x,-.792,1.006),1.51,.29)
 for end in (-1,1):
  xx=sign*(2.86+end*1.247)
  ring('Bulb seat',(xx,.797,0),.163,.19,'Steel','y',n=24)
  ring('Olive',(xx,.93,0),.131,.096,'Bronze','y',n=6)
  pipe('Capillary',[(xx,.969,0),(xx,1.245,0),(x+sign*end*.455,1.245,0),(x+sign*end*.455,1.245,.985),(x+sign*end*.455,.84,1.027)],.04,'Chrome',radius=.149)
group=collection('03 • Contact actuator / moving crosshead')
for sign in (-1,1):
 x=sign*.74
 box('Shoe '+('A' if sign<0 else 'B'),(x,.544,0),(.454,.128,.67),'Bronze',.016,'bridge')
 box('Clamp',(x,.82,0),(.361,.092,.534),'Steel',.01,'bridge')
 for z in (-.16,.16):ring('Locknut',(x,.899,z),.073,.066,'Chrome','y',g='bridge',n=6)
box('Thermal bridge',(0,.691,0),(1.94,.166,.676),'Bronze',.026,'bridge')
box('Conduction path',(0,.69,.341),(1.59,.047,.009),'Signal',.003,'bridge')
ring('Coupling',(0,.864,0),.209,.18,'Black','y',g='bridge')
ring('Sliding pin',(0,1.554,0),.11,1.24,'Chrome','y',g='bridge',n=36)
ring('Hand wheel',(0,2.213,0),.333,.124,'Black','y',g='bridge',edge=.026)
ring('Top inset',(0,2.278,0),.244,.021,'Signal','y',g='bridge')
for j in range(28):
 a=j*pi/14
 ring('Flute',(.326*cos(a),2.217,.326*sin(a)),.012,.089,'Steel','y',n=8,g='bridge',edge=.002)
# Structure is behind the copper contacts. A true annular bearing guides the pin.
for x in (-1.16,1.16):
 ring('Pedestal',(x,-1.006,-1.068),.19,.22,'Steel','y')
 ring('Column',(x,.447,-1.068),.103,2.706,'Chrome','y')
 ring('Top lug',(x,1.747,-1.068),.15,.16,'Steel','y',n=6)
box('Lintel',(0,1.645,-1.07),(2.73,.187,.401),'Iron',.036)
box('Bearing carrier',(0,1.645,-.589),(.486,.187,.812),'Steel',.032)
ring('Linear bearing',(0,1.651,0),.288,.421,'Brushed','y',inner=.119,edge=.014)
for a in (1.477,1.797):ring('Bearing liner',(0,a,0),.299,.034,'Black','y',inner=.286)
# A removable insulating screen with a flanged rim, on its own service slide.
group=collection('04 • Inspection screen')
for x in (-4.994,4.994):
 box('Upright',(x,-.028,1.521),(.127,2.62,.216),'Steel',.032)
 box('Catch',(x,.01,1.723),(.143,2.595,.113),'Brushed',.022,'shield')
 for y in (-1.126,1.162):screw(x,y,1.78,'shield',.051)
for y in (-1.221,1.256):
 box('Cover rim',(0,y,1.729),(9.858,.11,.086),'Steel',.025,'shield')
box('Thermal screen',(0,.016,1.727),(9.85,2.369,.036),'Glass',.014,'shield')
group=collection('05 • Motion / calibrated pins')
B.context.view_layer.update()
from glb import export
export(s,'entropy',root/'artifacts/entropy.glb',pivots)
ctrl={}
for key,pivot in pivots.items():
 c=ctrl[key]=place('Motion • '+key,None)
 c.location=P(*pivot)
 c.empty_display_size=.11
 for ob in list(s.objects):
  if ob.get('part')==key:
   ob.parent=c
   ob.matrix_parent_inverse=Matrix.Translation(-c.location)
def ease(x,a,b):
 u=min(1,max(0,(x-a)/(b-a)))
 return u**3*(10-15*u+6*u*u)
for f in range(1,506):
 t=(f-1)/24
 u=ease(t,6,17)
 ctrl['left'].rotation_euler.y=(450-75*u-400)*.8*pi/180
 ctrl['right'].rotation_euler.y=(300+75*u-400)*.8*pi/180
 ctrl['bridge'].location=P(0,.48+.484*(1-ease(t,4,6)),0)
 ctrl['shield'].location=P(0,7*ease(t,2.12,3.59),1.752+1.06*ease(t,1,2.1))
 for k,c in ctrl.items():c.keyframe_insert('rotation_euler' if k in ('left','right') else 'location',frame=f)
for t,label in [(0,'Assembly'),(1,'Withdraw screen'),(4,'Initial temperatures'),(6,'Make contact'),(8,'Heat exchange'),(11.5,'Halfway'),(15,'Approach'),(17,'Equilibrium'),(19,'Entropy maximum')]:
 s.timeline_markers.new(label,frame=int(t*24)+1)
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
hero.location=P(6.92,5.51,19.08)
hero.rotation_euler=(P(0,.29,0)-hero.location).to_track_quat('-Z','Y').to_euler()
cam.lens=59
s.camera=hero
s.frame_set(1+24*9)
B.context.view_layer.update()
s.render.filepath='//frames/entropy-'
B.ops.file.pack_all()
B.ops.wm.save_as_mainfile(filepath=str(root/'model/entropy.blend'),compress=True)
s.render.filepath=str(root/'artifacts/bench/entropy.png')
B.ops.render.render(write_still=True)
