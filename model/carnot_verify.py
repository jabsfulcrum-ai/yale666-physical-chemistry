"""Verify saved world-space geometry, animation and cross-part contacts in Blender."""
import bpy, json, math
from pathlib import Path
from mathutils import Vector
from mathutils.bvhtree import BVHTree
root=Path(__file__).resolve().parents[1]
bpy.ops.wm.open_mainfile(filepath=str(root/'model/carnot.blend'),load_ui=False)
s=bpy.context.scene
ob=s.objects
assert s.frame_end==577 and s.render.fps==24
images=[im.name for im in bpy.data.images if im.packed_file]
assert len(images)==6
def limit(o,ext):
 return ext((o.matrix_world@Vector(q)).x for q in o.bound_box)
def required(t):
 k=sum(min(1,max(0,(t-a)/3.5)) for a in (5,9.5,14,18.5))
 v=10*1.5**(min(1,k)+1.5*min(1,max(0,k-1))-min(1,max(0,k-2))-1.5*max(0,k-3))
 return v
tracers=[o for o in ob if o.get('part')=='tracers']
pads=sorted([o for o in ob if o.name.startswith('Contact pad')],key=lambda o:o['part'],reverse=True)
assert len(tracers)==106 and len(pads)==2
error=0
clearance=1
records=[]
for f in range(1,578):
 s.frame_set(f)
 t=(f-1)/24
 x=limit(ob['Ceramic face'],min)
 L=x-limit(ob['Heat spreader'],max)
 V=L*math.pi*1000*s.unit_settings.scale_length**3
 error=max(error,abs(V-required(t)))
 gaps=[limit(ob['Heat spreader'],min)-limit(o,max) for o in pads]
 assert min(gaps)>-1e-6 and max(gaps)>.5699
 if 5<=t<=8.5:assert abs(gaps[0])<1e-6
 if 14<=t<=17.5:assert abs(gaps[1])<1e-6
 if 9.5<=t<=13 or 18.5<=t<=22:assert min(gaps)>.5699
 clearance=min(clearance,limit(ob['Rod cap'],min)-limit(ob['Rod retainer'],max),limit(ob['Load collar'],min)-limit(ob['Wiper ring'],max))
 for tr in tracers:
  tx,ty,tz=tr.matrix_world.translation
  assert -2.466<tx<x-.034 and math.hypot(ty,tz)<.966
 if t in (0,5,8.5,9.5,13,14,17.5,18.5,22,24):
  records.append([t,round(V,6),*[round(g,6) for g in gaps]])
assert error<.00002 and clearance>.01,(error,clearance)
# Cross-part mesh inspection. Reject overlapping faces away from flush mating planes.
dg=bpy.context.evaluated_depsgraph_get()
s.frame_set(1)
parts={}
for o in ob:
 if o.type!='MESH' or o.get('part')=='tracers':continue
 m=o.evaluated_get(dg).data
 verts=[v.co.copy() for v in m.vertices]
 faces=[tuple(f.vertices) for f in m.polygons]
 parts.setdefault(o['part'],[]).append((o,verts,faces,[Vector(p) for p in o.bound_box]))
def cloud(x):
 o,verts,faces,bb=x
 mat=o.matrix_world.copy()
 corners=[mat@p for p in bb]
 lo=list(map(min,zip(*corners)))
 hi=list(map(max,zip(*corners)))
 return (o,mat,verts,faces,lo,hi)
def bvh(c):
 o,mat,verts,faces,*_=c
 if o not in memo:memo[o]=BVHTree.FromPolygons([mat@v for v in verts],faces)
 return memo[o]
hits=set()
frames=range(1,s.frame_end+1)
for f in frames:
 s.frame_set(f)
 memo={}
 clouds={g:[cloud(a) for a in items] for g,items in parts.items()}
 for i,g in enumerate(parts):
  for h in list(parts)[i+1:]:
   for a in clouds[g]:
    for b in clouds[h]:
     if any(min(a[5][j],b[5][j])-max(a[4][j],b[4][j])<.00001 for j in range(3)):continue
     if bvh(a).overlap(bvh(b)):hits.add((a[0].name,b[0].name))
print('Moving mesh overlaps',sorted(hits),flush=True)
assert not hits
report=dict(frames=s.frame_end,packed=images,maxVolumeErrorL=error,minimumEndClearance=clearance,particleChecks=len(tracers)*s.frame_end,meshIntersectionFrames=len(frames),intersections=len(hits),columns=['time_s','V_L','hot_gap','cold_gap'],samples=records)
(root/'artifacts/carnot-native.json').write_text(json.dumps(report,indent=2)+'\n')
print(report)
