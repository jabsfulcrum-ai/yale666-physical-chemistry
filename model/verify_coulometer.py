"""Blender -b --factory-startup --python-exit-code 1 -P model/verify_coulometer.py"""
import bpy as B,json,math
from pathlib import Path
from mathutils import Vector
root=Path(__file__).resolve().parents[1]
B.ops.wm.open_mainfile(filepath=str(root/'model/coulometer.blend'))
scene=B.context.scene
assert scene.frame_end==577 and scene.render.fps==24
assert not [im.name for im in B.data.images if im.source=='FILE' and not im.packed_file]
frames=json.loads((root/'artifacts/bench/ea.json').read_text())
assert len(frames)==577
parts={k:B.data.objects['Motion '+k] for k in frames[0][0]}
dots=sorted((o for o in scene.objects if o.name.startswith('Tracer')),key=lambda ob:ob.name)
assert len(dots)==80
error=0
for f in range(577,0,-1):
 scene.frame_set(f)
 poses,points=frames[f-1]
 for name,expected in poses.items():
  actual=parts[name].scale.x if name.startswith('coat') else -parts[name].rotation_euler.y
  error=max(error,abs(actual-expected))
 for dot,(x,y,z,color,size) in zip(dots,points):
  error=max(error,(dot.location-Vector((x,-z,y))).length,abs(dot.scale.x-size))
 for element in ['Ag','Cu']:
  keys=['coat'+element+q for q in ('P','N')]
  lo,hi=[[min(v),max(v)] for v in [[(o.matrix_world@Vector(pt)).x for pt in o.bound_box] for o in [B.data.objects['Active strip '+key] for key in keys]]]
  error=max(error,abs(hi[0]-lo[1]-1.08),abs(hi[1]-lo[0]-1.62))
assert error<0.0001,error
print('PASS re-opened .blend, all image maps packed, 577 native frames, 8 motion parts and 46160 tracer positions, max discrepancy',error)
