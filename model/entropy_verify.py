"""Check the actual saved motion against a separate copy of the calibration and contact geometry."""
import bpy, json, math
from pathlib import Path
from mathutils import Vector
root=Path(__file__).resolve().parents[1]
bpy.ops.wm.open_mainfile(filepath=str(root/'model/entropy.blend'),load_ui=False)
s=bpy.context.scene
objects=s.objects
assert s.frame_end==505 and s.render.fps==24
packed=[im.name for im in bpy.data.images if im.packed_file]
assert len(packed)>=6
def bounds(name,col=2,ext=min):
 obj=objects[name]
 return ext((obj.matrix_world@Vector(p))[col] for p in obj.bound_box)
def ease(t,a,b):
 u=min(1,max(0,(t-a)/(b-a)))
 return u**3*(10-15*u+6*u*u)
def radius(name,ext):
 o=objects[name]
 return ext(math.hypot(*(o.matrix_world@v.co)[:2]) for v in o.data.vertices)
clearance=radius('Linear bearing',min)*math.cos(math.pi/64)-radius('Sliding pin',max)
assert clearance>.007,clearance
error=0
least=10
for f in range(1,506):
 s.frame_set(f)
 t=(f-1)/24
 u=ease(t,6,17)
 for sign,l,name in [(-1,'A','left'),(1,'B','right')]:
  gap=bounds('Shoe '+l)-bounds('Datum face '+l,ext=max)
  temp=400+math.degrees(objects['Motion • '+name].rotation_euler.y)/.8
  error=max(error,abs(gap-.484*(1-ease(t,4,6))),abs(temp-(375-sign*75*(1-u))))
  assert gap>=-2e-6 and (u==0 or abs(gap)<2e-6)
  assert abs(objects['Motion • '+name].location.x-sign*2.858)<1e-6
 least=min(least,bounds('Linear bearing')-bounds('Coupling',ext=max),bounds('Hand wheel')-bounds('Linear bearing',ext=max))
 screen=objects['Motion • shield'].location
 assert abs(screen.z-7*ease(t,2.12,3.59))<2e-5 and abs(screen.y+1.752+1.06*ease(t,1,2.1))<2e-5
assert least>.002 and error<1e-4,(least,error)
report=dict(frames=505,fps=24,objects=len(objects),images=packed,axial_clearance=least,radial_clearance=clearance,max_error=error)
(root/'artifacts/logs/entropy-native.json').write_text(json.dumps(report,indent=2))
print(report)
