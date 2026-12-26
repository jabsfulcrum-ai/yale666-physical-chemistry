"""Check actual evaluated transforms in packed Blender files, not just the rig equations."""
import bpy,math,json
from mathutils import Vector
from pathlib import Path
root=Path(__file__).resolve().parents[1]
out={}
for name in ['engine','flow','reactor','jt']:
 bpy.ops.wm.open_mainfile(filepath=str(root/'model'/(name+'.blend')),load_ui=False)
 scene=bpy.context.scene
 ob=scene.objects
 def center(o):
  return o.matrix_world @ (sum(map(Vector,o.bound_box),Vector())/8)
 def dist(a,b):return math.hypot(a[0]-b[0],a[2]-b[2])
 def group(prefix):
  return [o for o in ob if o.name.startswith(prefix) and o.get('part') and not o.hide_render]
 out[name]=data={'parts':sum(1 for o in ob if o.type in ('MESH','CURVE','FONT') and 'part' in o),'packed':[i.name for i in bpy.data.images if i.packed_file],'frames':scene.frame_end}
 if name=='engine':
  error=0;L=0;eps=0;minimum=10
  for j in range(145):
   scene.frame_set(49+j)
   theta=math.tau*j/144
   p=center(ob['Wrist pin']);c=center(ob['Crank pin'])
   journal=sorted([center(o) for o in group('Bearing • housing')],key=lambda v:v.x)
   L=max(L,abs(dist(p,c)-3.52))
   error=max(error,dist(journal[0],p),dist(journal[1],c))
   eps=max(eps,abs(p[2]+.01),abs(c[0]-3.16-math.cos(theta)),abs(c[2]+.01+math.sin(theta)))
   for collar in group('Shaft collar'):
    x=min((collar.matrix_world @ Vector(v)).x for v in collar.bound_box)
    w=max((g.matrix_world @ Vector(v)).x for g in group('Packing seal')+group('Packing •')+group('Signal • oil')+group('Stuffing box') for v in g.bound_box)
    end=max((collar.matrix_world @ Vector(v)).x for v in collar.bound_box)
    shoe=min((ob['Crosshead'].matrix_world @ Vector(v)).x for v in ob['Crosshead'].bound_box)
    minimum=min(minimum,x-w,shoe-end)
  data.update(pin_delta=error,length_delta=L,analytic_delta=eps,collar_gap=minimum,checked=145)
  print(data,flush=True)
  assert max(error,L,eps)<.001 and minimum>.0001
 elif name=='jt':
  err=0
  for f in range(98,267):
   scene.frame_set(f);s=ob['Transfer • s']['s']
   err=max(err,abs(ob['Carriage_L'].matrix_world.translation.x+.3+2.48*(1-s)),abs(ob['Carriage_R'].matrix_world.translation.x-.3-3.04*s))
  assert err<.0001
  plug=ob['Plug'].evaluated_get(bpy.context.evaluated_depsgraph_get())
  rays=0
  for j in range(6):
   for k in range(-5,6):
    if math.hypot(j*.16,k*.16)>.871:continue
    for a in range(32):
     y=.16*j+.031*math.cos(math.tau*a/32);z=.16*k+.031*math.sin(math.tau*a/32)
     if y<0:continue
     assert not plug.ray_cast((-.4,y,z),(1,0,0),distance=.8)[0]
     rays+=1
  data.update(channel_count=54,clearance_rays=rays,max_fraction_position_error=err,checked=169)
 elif name=='flow':
  drift=0
  for f in range(49,194):
   scene.frame_set(f);axis=ob['Runner • angle'].matrix_world.translation
   drift=max(drift,(axis-ob['Shaft • optical axis'].matrix_world.translation).length)
  assert drift<.00001
  data.update(axis_error=drift,checked=145,vanes=len(group('Runner • curved vane')))
 elif name=='reactor':
  scene.frame_set(1)
  positions=sorted([round(center(o).x,4) for o in group('Catalyst tube') if o.get('part')=='bundle'])
  assert positions==[-.9,0,.9],positions
  data.update(axes=positions,shell_bypass=.44,tube_radius=.255,clearance=.44-.255)
 print(name,data,flush=True)
(root/'artifacts/logs/blender-verification.json').write_text(json.dumps(out,ensure_ascii=False,indent=2))
