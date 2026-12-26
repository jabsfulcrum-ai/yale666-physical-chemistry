"""Blender -b --factory-startup --python-exit-code 1 -P model/verify_massrotor.py"""
import bpy as B,json,math
from pathlib import Path
from mathutils import Vector
root=Path(__file__).resolve().parents[1]
B.ops.wm.open_mainfile(filepath=str(root/'model/massrotor.blend'))
scene=B.context.scene
assert scene.frame_end==577 and scene.render.fps==24
assert not [im.name for im in B.data.images if im.source=='FILE' and not im.packed_file]
frames=json.loads((root/'artifacts/bench/qd.json').read_text())
assert len(frames)==577
parts={k:B.data.objects['Motion '+k] for k in frames[0][0]}
dots=sorted((o for o in scene.objects if o.name.startswith('Tracer')),key=lambda ob:ob.name)
assert len(dots)==80
error=0
for f in range(577,0,-1):
 scene.frame_set(f)
 poses,points=frames[f-1]
 offsets={"moveXbalance":1.152,"moveXmass":1.751,"planarSilver":[-1.654,0.163],"planarCopper":[-1.654,0.163],"planarBeam":[-1.654,0.163]}
 for name,expected in poses.items():
  part=parts[name]
  if name.startswith('curve'):
   actual=[part.scale.x,part.scale.z]
   if len(expected)==3:actual.append(part.location.x-offsets[name])
  elif name.startswith('move'):
   actual={'X':part.location.x,'Y':part.location.z,'Z':-part.location.y}[name[4]]-offsets[name]
  elif name.startswith('planar'):
   x,y=offsets[name]
   actual=[part.location.x-x,part.location.z-y,-part.rotation_euler.y,part.scale.x]
  else:actual={'turnX':part.rotation_euler.x,'turnY':part.rotation_euler.z}.get(name[:5],-part.rotation_euler.y)
  if isinstance(expected,list):
   error=max(error,max(abs(a-b) for a,b in zip(actual,expected)))
  else:error=max(error,abs(actual-expected))
 for dot,(x,y,z,color,size) in zip(dots,points):
  error=max(error,(dot.location-Vector((x,-z,y))).length,abs(dot.scale.x-size))
assert error<0.0001,error
print('PASS re-opened .blend, all image maps packed, 577 native frames,',len(parts),'motion parts and 46160 tracer positions, max discrepancy',error)
