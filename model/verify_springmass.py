"""Blender -b --factory-startup --python-exit-code 1 -P model/verify_springmass.py"""
import bpy as B,json,math
from pathlib import Path
from mathutils import Vector
root=Path(__file__).resolve().parents[1]
B.ops.wm.open_mainfile(filepath=str(root/'model/springmass.blend'))
scene=B.context.scene
assert scene.frame_end==577 and scene.render.fps==24
assert not [im.name for im in B.data.images if im.source=='FILE' and not im.packed_file]
frames=json.loads((root/'artifacts/bench/qc.json').read_text())
assert len(frames)==577
parts={k:B.data.objects['Motion '+k] for k in frames[0][0]}
dots=sorted((o for o in scene.objects if o.name.startswith('Tracer')),key=lambda ob:ob.name)
assert len(dots)==80
error=0
for f in range(577,0,-1):
 scene.frame_set(f)
 poses,points=frames[f-1]
 for name,expected in poses.items():
  if name.startswith('curve'):
   error=max(error,abs(parts[name].scale.x-expected[0]),abs(parts[name].scale.z-expected[1]))
   if len(expected)==3:error=max(error,abs(parts[name].location.x-.487-expected[2]))
   continue
  offsets={'moveXcart':.487,'moveXU':-2.12,'moveXT':-2.12}
  actual=parts[name].location.x-offsets[name] if name.startswith('move') else -parts[name].rotation_euler.y
  error=max(error,abs(actual-expected))
 for dot,(x,y,z,color,size) in zip(dots,points):
  error=max(error,(dot.location-Vector((x,-z,y))).length,abs(dot.scale.x-size))
assert error<0.0001,error
print('PASS re-opened .blend, all image maps packed, 577 native frames, 8 motion parts and 46160 tracer positions, max discrepancy',error)
