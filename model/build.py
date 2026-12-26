"""Upgrade the four native assemblies. Run from the V2 root in Blender background."""
import bmesh
import bpy as B, math, json, sys, os, argparse, re
from mathutils import Vector, Matrix
from math import sin,cos,pi,sqrt,radians
from pathlib import Path
import numpy as np
root=Path(__file__).resolve().parents[1]
sys.path.insert(0,str(root/'model'))
a=argparse.ArgumentParser()
a.add_argument('name',choices=['engine','flow','reactor','jt'])
a.add_argument('--samples',type=int,default=32)
a.add_argument('--skip',action='store_true')
a.add_argument('--render-only',action='store_true')
cfg=a.parse_args(sys.argv[sys.argv.index('--')+1:])
kind=cfg.name
original='Joule-Thomson' if kind=='jt' else kind
B.ops.wm.open_mainfile(filepath=str(root/'model'/'input'/(original+'.blend')),load_ui=False)
s=B.context.scene
s.frame_set(1);B.context.view_layer.update()
s.render.filepath='//frames/'+kind+'-'
B.context.preferences.filepaths.save_version=0
B.context.preferences.edit.keyframe_new_interpolation_type='LINEAR'
s.render.engine='CYCLES';s.cycles.samples=cfg.samples;s.cycles.use_denoising=True
s.cycles.max_bounces=6;s.cycles.transparent_max_bounces=7
s.cycles.device='CPU'
s.render.film_transparent=True
s.view_settings.view_transform='AgX';s.view_settings.look='AgX - Medium High Contrast'
s.view_settings.exposure=-.28
s.render.image_settings.file_format='PNG';s.render.image_settings.color_mode='RGBA'
s.render.resolution_percentage=100
s.render.fps=24
maps=root/'assets'/'maps'
lib=json.loads((maps/'alloys.json').read_text())
M={}
def lin(n):
 c=n/255
 return c/12.92 if c<.04045 else ((c+.055)/1.055)**2.4
def material(tag,data):
 color,metal,rough,grain,coat=data
 m=B.data.materials.new('V2 · '+tag);m.use_nodes=True
 nt=m.node_tree;nodes=nt.nodes;wire=nt.links.new
 p=nodes.get('Principled BSDF')
 def param(key,v):p.inputs[key].default_value=v
 rgb=[lin(x) for x in bytes.fromhex(color)]+[1.]
 m.diffuse_color=rgb;m.metallic=metal;m.roughness=rough
 param('Base Color',rgb);param('Metallic',metal);param('Roughness',rough)
 param('Coat Weight',coat);param('Coat Roughness',.18)
 if tag=='Glass':
  param('Alpha',.165);param('IOR',1.49);param('Coat Weight',.7)
 if grain:
  def node(type,x,y):
   n=nodes.new(type);n.location=x,y;return n
  tex=node('ShaderNodeTexCoord',-1300,0)
  scale=node('ShaderNodeVectorMath',-1100,0);scale.operation='MULTIPLY'
  scale.inputs[1].default_value=(.6,4,4) if grain in ('brush','polish') else (2.2,2.2,2.2)
  wire(tex.outputs['Object'],scale.inputs[0])
  img=node('ShaderNodeTexImage',-840,0);img.projection='BOX';img.projection_blend=.18
  img.image=B.data.images.load(str(maps/(grain+'.png')),check_existing=True);img.image.colorspace_settings.name='Non-Color'
  wire(scale.outputs[0],img.inputs['Vector'])
  mul=node('ShaderNodeMath',-470,150);mul.operation='MULTIPLY';mul.inputs[1].default_value=rough*1.22
  wire(img.outputs['Color'],mul.inputs[0]);wire(mul.outputs[0],p.inputs['Roughness'])
  bump=node('ShaderNodeBump',-425,-40);bump.inputs['Strength'].default_value=dict(brush=.14,polish=.035,pore=.64,cast=.32,satin=.04)[grain]
  bump.inputs['Distance'].default_value=.008 if grain=='pore' else .0025
  wire(img.outputs['Color'],bump.inputs['Height']);wire(bump.outputs[0],p.inputs['Normal'])
 return m
for tag,vals in lib.items():M[tag]=material(tag,vals)
group=B.data.collections.new('V2 • precision fittings');s.collection.children.link(group)
P=lambda x,y,z:Vector((x,-z,y))
def place(label,data,mat=None,family='frame'):
 ob=B.data.objects.new(label,data);group.objects.link(ob)
 if mat:ob.data.materials.append(M[mat])
 ob['part']=family
 return ob
def box(label,xyz,dim,tag,edge=.025,g='frame'):
 v=[P(i*dim[0]/2,j*dim[1]/2,k*dim[2]/2) for k in [-1,1] for i,j in [(-1,-1),(1,-1),(1,1),(-1,1)]]
 faces=[(3,2,1,0),(4,5,6,7)]+[(i,(i+1)%4,(i+1)%4+4,i+4)for i in range(4)]
 return mesh(label,v,faces,tag,xyz,edge,g)
def mesh(label,v,f,tag,xyz,edge,g,smooth=()):
 data=B.data.meshes.new(label);data.from_pydata(v,[],f);data.update()
 ob=place(label,data,tag,g);ob.location=P(*xyz)
 for i in smooth:data.polygons[i].use_smooth=True
 geom=bmesh.new();geom.from_mesh(data);bmesh.ops.remove_doubles(geom,verts=geom.verts[:],dist=.00001);geom.normal_update();geom.to_mesh(data);geom.free();data.update()
 if edge:
  mod=ob.modifiers.new('Machined fillet','BEVEL');mod.width=edge;mod.segments=3;mod.harden_normals=True
  mod.limit_method='ANGLE';mod.angle_limit=.55
  mod=ob.modifiers.new('Face finish','WEIGHTED_NORMAL');mod.keep_sharp=True
 return ob
def ring(label,xyz,outer,width,tag,axis='z',inner=0,g='frame',n=48,edge=.006,span=2*pi):
 v=[];f=[];sm=[]
 for t in [-1,1]:
  for r in [outer,inner]:
   for j in range(n+1):
    a=span*j/n;u=r*cos(a);h=r*sin(a);l=t*width/2
    v.append(P(*{'z':(u,h,l),'x':(l,u,h),'y':(h,l,u)}[axis]))
 N=n+1
 for j in range(n):
  for i,k in [(0,2),(3,1),(1,0),(2,3)]:
   if abs(i-k)==2 and n>10:sm.append(len(f))
   f.append((j+N*i,j+N*i+1,j+N*k+1,j+N*k))
 if span<2*pi:f+=[(0,2*N,3*N,N),(n,n+N,n+3*N,n+2*N)]
 return mesh(label,v,f,tag,xyz,min(edge,width*.28),g,sm)
def pipe(label,pts,r,tag='Bronze',g='frame',radius=.12):
 path=[]
 for i,p in enumerate(pts):
  c=P(*p)
  if 0<i<len(pts)-1:
   a,b=P(*pts[i-1])-c,P(*pts[i+1])-c
   k=min(radius,a.length*.41,b.length*.41);a=c+a.normalized()*k;b=c+b.normalized()*k
   path.extend((1-u)**2*a+2*(1-u)*u*c+u*u*b for u in [j/8 for j in range(9)])
  else:path.append(c)
 data=B.data.curves.new(label,'CURVE');data.dimensions='3D';data.resolution_u=3
 data.bevel_depth=r;data.bevel_resolution=3;data.use_fill_caps=True
 spl=data.splines.new('POLY');spl.points.add(len(path)-1)
 for q,p in zip(spl.points,path):q.co=(*p,1)
 return place(label,data,tag,g)
def text(label,xyz,size,tag,g='frame'):
 t=B.data.curves.new('Engraved · '+label,'FONT');t.body=label;t.size=size;t.align_x='CENTER';t.align_y='CENTER'
 t.extrude=.002;t.bevel_depth=.0005;t.bevel_resolution=1;t.resolution_u=4
 ob=place('Etch · '+label,t,tag,g);ob.location=P(*xyz);ob.rotation_euler.x=pi/2
def plate(label,xyz,w,h,g='frame'):
 x,y,z=xyz;box('Recessed plate',xyz,(w,h,.035),'Black',.012,g)
 text(label,(x,y,z+.022),min(w/(len(label)*.74),h*.68),'Porcelain',g)
 for d in [-1,1]:ring('Rivet',(x+d*(w/2-.065),y,z+.02),.022,.018,'Chrome',g=g,n=16)
def assign(o):
 n=o.name.split('.')[0];coll=o.users_collection[0].name
 if 'part' in o:return
 if coll.startswith(('07 ','08 ')) or coll in ('motion','studio','rig') or o.type not in ('MESH','CURVE','FONT'):return
 c=o.matrix_world @ (sum((Vector(v)for v in o.bound_box),Vector((0,0,0)))/8)
 x,z,y=c;z=-z
 g='frame';q='Brushed'
 if kind=='engine':
  if coll in ('wheel','rod','piston','cover'):g=coll
  if n in ('Head','Head step','Stud','Stud nut') and x<-4.9:g='bonnet' if n.startswith('Head') else 'studs'
  if n=='Shaft collar':
   if x<0:o.hide_render=True;o.hide_viewport=True;return
   # Limit the collar to the gap from the wiper to the crosshead at left dead centre.
   if o.data.users>1:o.data=o.data.copy()
   xmid=(min(v.co.x for v in o.data.vertices)+max(v.co.x for v in o.data.vertices))/2
   for v in o.data.vertices:v.co.x=xmid+.055+(v.co.x-xmid)*.405
  if n.startswith('Bed •'):q='Iron'
  if n in ['Bed • foot','Cast support','Bearing foot','Rear bearing','Flywheel • rim','Steam chest']:q='Iron'
  if n in ['Fluted rib','Bed • fillet','Straightedge','Forged spoke','Slipper','Main hub','Beam web','Counterweight','Centre cut','Stud nut']:q='Black'
  if n in ['Steam cylinder','Head step','Inspection hatch','Steam port','Crosshead']:q='Ivory'
  if n in ['Drain','Drain tap','Bearing • bush']:q='Bronze'
  if n in ['Oil cup','Crank pin']:q='Signal'
  if n in ['Polished piston rod','Journal end','Lapped guide','Wrist pin','Axle','Hub screw']:q='Chrome'
  if n=='Turned lip':q='Brushed' if o.dimensions.x>4 else 'Steel'
  if n=='Jacket • raised band':q='Ivory' if -4.5<x<-2.8 else 'Steel'
  if n=='Piston head and rings':q='Black' if o.dimensions.x<.09 else 'Brushed'
  if n=='Stuffing box' and abs(x+1.92)<.02:q='Rubber'
  if n=='Forged spoke' and z>.17:q='Steel'
 elif kind=='jt':
  g={'03':'left','04':'right','06':'cover','02':'plug'}.get(coll[:2],'frame')
  if n.startswith(('Seal','Dust','Head seal','Interleaf','Axial','Witness')):q='Rubber'
  if n.startswith(('Insulation','Jacket band','Piston skirt','Bolt core','Clamp')):q='Iron'
  if n.startswith(('Gauge','Dial','Needle')):
   q='Ink' if n.startswith(('Dial','Needle')) else ('Porcelain' if o.dimensions.y<.019 and o.dimensions.x>.68 else 'Black')
   if n.startswith('Gauge') and .032<o.dimensions.y<.09:q='Chrome'
   if n.startswith('Needle'):q='Signal'
  if n.startswith(('Rod_','Piston land','Pressure face')):q='Chrome'
  if n.startswith(('Piston_','Jacket','End face')):q='Ivory'
  if n.startswith(('Manifold','Probe mounting','Tap_')):q='Bronze'
  if n.startswith(('Packing','Retainer','Recess','Rod band','Rod seat')):q='Steel'
  if g=='cover' and n.startswith(('Jacket','Insulation','Interleaf')):g='insulate'
  if n=='Barrel':q='Liner'
  if n=='Plug':q='Ceramic'
 elif kind=='flow':
  if coll=='rotor':g='rotor'
  if coll=='cover':g='wheelCover' if x>0.64 and y<-.35 and n.startswith(('Cover','Inspection','Hub seal','Plate screw','Labyrinth','Gland','Fin')) else 'cover'
  if n.startswith(('Scribe','Hatch','Section line')):q='Black'
  if n.startswith(('Tube sheet','Fin','Casing','Flange','Rotor disc','Runner core','Gland','Cover relief','Hub seal')):q='Iron'
  if 'bolt' in n.lower() or 'stud' in n.lower():q='Chrome'
  if n.startswith(('Winding','Helical','Heat-transfer')):q='Bronze'
  if n.startswith(('Casing • facing','Exchanger jacket','Inspection cover','Process pipe','Cover enamel','Blade foot')):q='Ivory'
  if n.startswith(('Section index','Angle marker','Labyrinth')):q='Signal'
  if n.startswith(('Output shaft','Shaft head')):q='Chrome'
  if n.startswith('Runner •'):q='Brushed'
 elif kind=='reactor':
  if coll=='cover':g='cover'
  if n.startswith(('Catalyst tube','Catalyst grains','Screen','Tube-end','Sealed tube')):g='bundle' if coll!='cover' else 'tubeCover'
  if n.startswith(('Shell and','Branch neck','Shell-side','Feed dip')):q='Ivory'
  if n.startswith(('Shell hatching','Flange','Pipe collar','Head flange','Closed drain','Sealed tube')):q='Iron'
  if n.startswith(('Flange screw','Flange stud','Nut')):q='Chrome'
  if n.startswith('Catalyst grains'):q='Pellet'
  if n.startswith('Catalyst tube'):q='Steel'
  if n.startswith(('Tube-end','Screen','Gas outlet')):q='Signal'
 o['part']=g
 # Keep the live topology light on repeated fittings.
 for mod in o.modifiers:
  if mod.type=='BEVEL' and max(o.dimensions)<.42:mod.segments=min(mod.segments,2)
 for i,mat in enumerate(o.data.materials):
  key=q
  if i>0:
   if n=='Plug':key='Ceramic' if i==1 else 'Bore'
   elif n.startswith(('Process pipe','Branch','Shell-side','Feed dip','Barrel')):key='Liner'
   elif mat and 'Orange' in mat.name:key='Signal'
  o.data.materials[i]=M[key]
for ob in list(s.objects):assign(ob)

def engine():
 # Oil galleries, tubular inlet elbows, packed stuffing box and clevis.
 for x in [-4.18,-3.33]:
  pipe('Steam elbow',[(x,2.22,0),(x,2.64,0),(x,2.64,-1.46),(x,1.1,-1.46)],.129,'Bronze',radius=.35)
  for y in [2.26,2.37]:ring('Union',(x,y,0),.162,.072,'Steel','y',.123)
  for z in [-.51,-1.1]:ring('Pipe joint',(x,2.64,z),.163,.082,'Brushed','z',.126)
  ring('Isolation flange',(x,1.16,-1.46),.214,.1,'Black','y',.124)
 for x in [-4.92,-2.61]:
  pipe('Lubricator',[(x,-1.35,0),(x,-1.6,0),(x,-1.6,.72),(x,-2.22,.72)],.033,'Bronze')
 for side in (-1,1):
  for j in range(12):
   a=pi*(j+.5)/6
   xx=(-5.34 if side<0 else -2.21)+side*.116
   ring('Ground washer',(xx,-.01+1.08*cos(a),-1.08*sin(a)),.093,.032,'Steel','x',.045,'studs' if side<0 else 'frame',28)
 for i in range(7):
  x=-4.79+i*.36
  for j in [-1,1]:
   ring('Bore witness',(x,-.01,0),1.057,.026,'Black','x',1.048,'cover' if j==1 else 'frame',54,.005,pi).rotation_euler.x=(pi if j==-1 else 0)
 plate('T  /  03    01',(-3.79,1.33,.612),1.08,.27)
 plate('CYL     200    /    R 100',(-3.77,.07,1.108),1.97,.4,'cover')
 plate('PC   /   03',(-.72,-2.45,.889),.94,.19)
 for x in [-2.04,-1.925,-1.79]:
  ring('Packing seal',(x,-.01,0),.162,.032,'Rubber','x',.106)
 ring('Signal • oil clearance',(-1.806,-.01,0),.212,.034,'Signal','x',.13)
 for x in [-4.8,-2.78,.51,3.16]:
  for d in [-1,1]:
   a=x+.48*d
   ring('Anchor seat',(a,-1.996,-.24),.121,.026,'Brushed','y')
   ring('Anchor',(a,-1.937,-.24),.089,.115,'Black','y',0,n=6)
 for side in [-1,1]:
  box('Honed cross-slide',(-.51,-.01+.56*side,.47),(3.05,.044,.044),'Chrome',.012)
  for j in range(17):
   box('Gauge graduation',(-1.36+j*.125,.606,.484),(.009,.085 if j%4==0 else .037,.009),'Ink',.001)
 for i in range(8):
  a=(i+.5)*pi/4
  ring('Bridge bushing',(3.16+1.86*cos(a),-.01+1.86*sin(a),.414),.086,.033,'Black',g='wheel',inner=.052)
 ring('Flywheel • register',(3.16,-.01,.425),1.989,.02,'Signal',inner=1.965,g='wheel',n=192)
 ring('Shaft seal',(3.16,-.01,.499),.339,.039,'Bronze',inner=.292,g='wheel',n=72)
 for j in range(2):
  x=[.64,4.16][j]
  ring('Pin • seal',(x,-.01,1.172),.221,.033,'Black',inner=.164,g='rod')
  ring('Pin • index',(x,-.01,1.185),.164,.021,'Signal',inner=.141,g='rod')
 for i in [-1,1]:
  ring('Packing • wiper',(-2.75+i*.165,-.01,0),.854,.044,'Rubber','x',.815,'piston')
 # Complete return path, separated from the moving mechanism.
 for x,y,z,r,h,l in [(-7.46,-.15,-.45,1.05,3.65,'01    BOILER'),(7.25,-.52,-.45,1,3.2,'03    CONDENSER')]:
  ring('Pressure vessel',(x,y,z),r,h,'Ivory','y',r-.12,'loop',72,.045)
  for d in [-1,1]:
   ring('Dished cap',(x,y+d*h*.5,z),r*1.06,.27,'Iron','y',0,'loop',72,.08)
   for v in [-1,1]:ring('Rolled bead',(x,y+d*(h*.5-.25)+.073*v,z),r+.05,.065,'Brushed','y',r-.02,'loop')
  for j in range(7):
   ring('Exchange surface',(x,y-.64+j*.21,z),r+.053,.065,'Bronze','y',r-.04,'loop')
  plate(l,(x,y,z+r+.133),1.7,.42,'loop')
 for r,z,k in [(.79,.01,'Iron'),(.68,.22,'Brushed'),(.56,.39,'Black'),(.29,.59,'Signal')]:
  ring('Feed pump',(.1,-4.23,z),r,.23,k,g='loop')
 for pts in [[(-7.46,1.7,-.45),(-7.46,3.46,-.45),(-4.18,3.46,-1.46),(-4.18,1.1,-1.46)],[(-3.33,1.1,-1.46),(-3.33,3.46,-1.46),(7.25,3.46,-.45),(7.25,1.08,-.45)],[(7.25,-2.12,-.45),(7.25,-4.23,0),(.8,-4.23,0)],[(-.6,-4.23,0),(-7.46,-4.23,0),(-7.46,-1.93,-.45)]]:
  pipe('Water circuit',pts,.112,'Steel','loop',.37)
def flow():
 plate('HX  /  01',(-2.28,.93,.722),1.19,.282,'cover')
 for x,y in [(-3.62,2.30),(-.68,-.42),(.81,-.42),(4.02,-1.303)]:
  for j in (-1,1):
   for h in [-1,1]:
    q='frame' if h<0 else 'cover'
    ob=ring('Flange seat',(x+j*.24,y,0),.328,.048,'Steel','x',.308,q,36,.008,pi)
    if h==-1:ob.rotation_euler.x=pi
 for x,y in [(-4.7,2.30),(-1.24,-.42),(4.66,-1.303)]:
  for h in [1]:
   for i in range(3):
    box('Flow witness',(x+.12*i,y,.311),(.059,.231,.012),'Signal',.004,'cover').rotation_euler.y=h*.08
 for i in range(36):
  a=i*pi/18
  if i not in (0,1,15,16,17,18,19,35):
   box('Index',(2.2+1.077*cos(a),-1.297+1.077*sin(a),.377),(.075 if i%3==0 else .046,.012,.018),'Black',.003,'wheelCover').rotation_euler.y=-a
 plate('T  /  02',(2.2,-.668,.362),.883,.204,'wheelCover')
 ring('Gland datum',(2.2,-1.3,.45),.36,.018,'Signal',inner=.317,g='wheelCover',n=80)
 ring('Shaft bearing',(2.2,-1.287,.38),.276,.029,'Bronze',inner=.241,g='rotor',n=64)
 for i in range(15):
  a=i*2*pi/15
  ring('Vane fastener',(2.2+.411*cos(a),-1.292+.411*sin(a),.201),.023,.054,'Bronze',g='rotor',n=12)
 # Separate section kept in a local coordinate system.
 for j in [0,1]:
  ring('Pipe section',(0,0,0),1.07,8,'Brushed' if j else 'Iron','x',.92,'sample',56,.015,pi/2).rotation_euler.x=pi+j*pi/2
 for x in [-3.91,3.91]:
  ring('Section flange',(x,0,0),1.23,.23,'Steel','x',.92,'sample',72,.024)
  ring('Section seat',(x,0,0),1.243,.042,'Signal','x',1.17,'sample')
 for i in range(51):
  box('Rule',((i-25)*.14,-1.083,.15),(.012,.012+.12*(i%5==0),.07),'Iron',.001,'sample')
def reactor():
 plate('R  /  02    CAT',(0,1.05,1.5),1.987,.38,'cover')
 for x in [-.90,0,.90]:
  for y in [2.36,-1.91]:
   ring('Tube ferrule',(x,y,0),.272,.089,'Bronze','y',.208,'bundle')
 for y in [1.92,1.82,-1.55,-1.45]:
  for j in range(2):
   ob=ring('Hoop',(0,y,0),1.495,.048,'Steel','y',1.46,'cover' if not j else 'frame',64,.008,pi)
   ob.rotation_euler.z=-pi/2+pi*j
def jt():
 plate('JT   /   02   11',(0,.02,1.307),1.68,.36,'insulate')
 for side in [-1,1]:
  x=side*1.55
  ring('Instrument lens',(x,1.79,.16),.376,.009,'Glass',n=84)
  ring('Bezel',(x,1.79,.145),.427,.019,'Brushed',inner=.396,n=84)
  ring('Hub',(x,1.79,.15),.026,.012,'Bronze')
  text('P1' if side<0 else 'P2',(x,1.672,.144),.058,'Black')
  for i in range(3):
   for half in [0,1]:
    ob=ring('Clamping strap',(side*(3.66-i*.09),0,0),1.297,.048,'Steel' if i!=1 else 'Signal','x',1.278,'frame' if not half else 'insulate',58,.006,pi)
    if not half:ob.rotation_euler.x=pi
 for i in range(1):
  for side in [-1,1]:
   ob=ring('Pore seal',(side*.302,0,0),.95,.009,'Bronze','x',.922,'frame',48,.003,pi)
   ob.rotation_euler.x=pi
{'engine':engine,'flow':flow,'reactor':reactor,'jt':jt}[kind]()
from inserts import specimens
specimens(kind,box,ring,plate,mesh,P)
# Same datums in camera-space GLB and native. Part transforms are independent of presentation clips.
pivots={'engine':{'piston':(.64,-.01,0),'wheel':(3.16,-.01,0),'rod':(.64,-.01,0),'bonnet':(-5.34,-.01,0),'studs':(-5.34,-.01,0),'cover':(-3.78,-.01,0)},
'jt':{'left':(-1.54,0,0),'right':(1.82,0,0)},
'flow':{'rotor':(2.2,-1.30*cos(radians(3.6)),1.30*sin(radians(3.6))),'wheelCover':(2.2,-1.30,.35)},
'reactor':{'bundle':(0,.22,0)}}[kind]
def soft(label,xyz,target,energy,w,h):
 d=B.data.lights.new(label,'AREA');d.energy=energy;d.shape='RECTANGLE';d.size=w;d.size_y=h
 ob=place(label,d);ob.location=P(*xyz);ob.rotation_euler=(P(*target)-ob.location).to_track_quat('-Z','Y').to_euler()
for ob in list(s.objects):
 if ob.type=='LIGHT':ob.hide_render=True
soft('Large silk',(-3.6,6,5),(0,0,0),840,7.6,4.5)
soft('Bounce',(5,3.2,2.5),(1,0,0),380,4,3)
soft('Rear edge',(1,5,-4),(0,0,0),1090,8,.7)
soft('Strip',(-.3,-3,4),(0,0,0),210,9,.38)
world=B.data.worlds.new('Workshop • split silk');world.use_nodes=True;s.world=world
env=world.node_tree.nodes.new('ShaderNodeTexEnvironment');env.image=B.data.images.load(str(maps/'workshop.hdr'));env.location=(-460,0)
bg=world.node_tree.nodes.get('Background');world.node_tree.links.new(env.outputs[0],bg.inputs[0]);bg.inputs[1].default_value=.56
# Native rig: retain the original linkage and keys. Add actual slide axes for disassembly.
s.frame_set(1);B.context.view_layer.update()
binds={'engine':{k:'Motion • '+k for k in ['cover','piston','wheel','rod']},'flow':{'rotor':'Runner • angle','cover':'Section lift'},'jt':{'cover':'Radial shell lift'},'reactor':{'cover':'Section lift'}}[kind]
for ob in list(group.objects):
 k=ob.get('part')
 if k in binds and ob.type in ('MESH','CURVE','FONT'):
  basis=ob.matrix_world.copy()
  ob.parent=B.data.objects[binds[k]]
  ob.matrix_parent_inverse=ob.parent.matrix_world.inverted()
  ob.matrix_world=basis
for key in ['studs','bonnet','insulate','wheelCover','bundle','tubeCover','loop','sample','valve','nozzle','heat']:
 objects=[o for o in s.objects if o.get('part')==key]
 if not objects:continue
 ctrl=place('Stage • '+key,None);ctrl.empty_display_size=.14
 for ob in objects:
  mat=ob.matrix_world.copy()
  ob.parent=ctrl;ob.matrix_parent_inverse=Matrix.Identity(4);ob.matrix_world=mat
 if key in ['loop','sample','valve','nozzle','heat']:
  for ob in objects:ob.hide_render=True;ob.hide_viewport=True
  continue
 moves={'studs':[(1,(0,0,0)),(17,(-1.55,0,0)),(26,(-1.55,0,0)),(46,(0,0,0))],
 'bonnet':[(9,(0,0,0)),(21,(-.97,0,0)),(26,(-.97,0,0)),(39,(0,0,0))],
 'insulate':[(1,(0,0,0)),(20,(0,0,2.45)),(68,(0,5.5,2.45))],
 'wheelCover':[(1,(0,0,0)),(21,(0,0,1.48)),(43,(0,5,1.48))],
 'bundle':[(1,(0,0,0)),(49,(0,0,0)),(210,(0,0,0)),(225,(0,0,2.24)),(243,(3.92,0,2.24))],
 'tubeCover':[(1,(0,0,0)),(18,(0,0,2)),(45,(0,8,2))]}
 for f,q in moves[key]:
  ctrl.location=P(*q);ctrl.keyframe_insert('location',frame=f)
if kind=='engine':
 ctrl=B.data.objects['Motion • cover'];ctrl.animation_data_clear()
 for f,x in [(15,0),(25,1.85),(47,1.85)]:
  ctrl.location=P(-3.78,-.01+(4.65 if f==47 else 0),x);ctrl.keyframe_insert('location',frame=f)
if kind=='reactor':s.frame_end=243
s.frame_set(1);B.context.view_layer.update()
if kind=='jt':
 plug=s.objects['Plug'].evaluated_get(B.context.evaluated_depsgraph_get());count=0
 for j in range(6):
  for k in range(-5,6):
   if math.hypot(j*.16,k*.16)>.871:continue
   for dz in [-.023,0,.023]:
    assert not plug.ray_cast((-.39,.16*j+.006,.16*k+dz),(1,0,0),distance=.78)[0]
   count+=1
 assert count==54
 print('Bores verified ×3',count,flush=True)
if not cfg.render_only:
 from glb import export
 samples=[o for o in s.objects if o.get('part') in ('loop','sample','valve','nozzle','heat') and o.type!='EMPTY']
 for ob in samples:ob.hide_render=False;ob.hide_viewport=False
 B.context.view_layer.update()
 export(s,kind,root/'artifacts'/(kind+'.glb'),pivots)
 for ob in samples:ob.hide_render=True;ob.hide_viewport=True
cam=B.data.cameras.new('Three-quarter inspection');hero=place('Product camera',cam);hero.location=P(*{'engine':(-7.5,4.6,18.3),'jt':(-7.5,4.2,18.5),'flow':(-6,3,19),'reactor':(-4.7,2.77,14)}[kind]);hero.rotation_euler=(P(0,.16 if kind=='jt' else .03,0)-hero.location).to_track_quat('-Z','Y').to_euler()
cam.lens={'engine':50,'flow':56,'jt':54,'reactor':39}[kind]
s.frame_set(86 if kind!='jt' else 182)
s.camera=hero
s.render.resolution_x=1920 if kind!='reactor' else 1440;s.render.resolution_y=1024 if kind!='reactor' else 1740
for m in list(s.timeline_markers):
 if m.camera:m.camera=None
if not cfg.render_only:
 B.ops.file.pack_all()
 B.ops.wm.save_as_mainfile(filepath=str(root/'model'/(kind+'.blend')),compress=True)
if cfg.skip:sys.exit(0)
for m in list(s.timeline_markers):s.timeline_markers.remove(m)
for o in s.objects:
 if o.get('part') in ['cover','insulate','wheelCover','tubeCover','sample','loop','heat','valve','nozzle']:o.hide_render=True
 if o.users_collection and o.users_collection[0].name.startswith(('07 ','08 ','motion')):o.hide_render=True;o.animation_data_clear()
s.camera=hero
s.render.resolution_x=1920 if kind!='reactor' else 1440;s.render.resolution_y=1024 if kind!='reactor' else 1740
s.render.filepath=str(root/'artifacts'/'bench'/(kind+'.png'))
B.ops.render.render(write_still=True)
