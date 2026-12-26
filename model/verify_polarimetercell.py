"""Blender -b --factory-startup --python-exit-code 1 -P model/verify_polarimetercell.py"""
import bpy as B,json,math
from pathlib import Path
from mathutils import Vector
root=Path(__file__).resolve().parents[1]
B.ops.wm.open_mainfile(filepath=str(root/'model/polarimetercell.blend'))
scene=B.context.scene
assert scene.frame_end==577 and scene.render.fps==24
assert not [im.name for im in B.data.images if im.source=='FILE' and not im.packed_file]
frames=json.loads((root/'artifacts/bench/el.json').read_text())
assert len(frames)==577
parts={k:B.data.objects['Motion '+k] for k in frames[0][0]}
dots=sorted((o for o in scene.objects if o.name.startswith('Tracer')),key=lambda ob:ob.name)
assert len(dots)==80
error=0
for f in range(577,0,-1):
 scene.frame_set(f)
 poses,points=frames[f-1]
 for name,expected in poses.items():
  actual=parts[name].location.x+3.524 if name=='moveXcurrent' else parts[name].location.z+.232 if name=='moveYvolts' else parts[name].rotation_euler.z if name=='turnYpaddle' else -parts[name].rotation_euler.y
  error=max(error,abs(actual-expected))
 for dot,(x,y,z,color,size) in zip(dots,points):
  error=max(error,(dot.location-Vector((x,-z,y))).length,abs(dot.scale.x-size))
assert error<0.0001,error
print('PASS re-opened .blend, all image maps packed, 577 native frames, 5 motion parts and 46160 tracer positions, max discrepancy',error)
