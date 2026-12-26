"""Export each independently moving assembly at its real axis, batching by material."""
import bpy, numpy as np, math, json, struct
from collections import defaultdict
from mathutils import Vector
from mathutils.bvhtree import BVHTree

def export(scene,kind,dest,pivots,ambient=True):
 dg=bpy.context.evaluated_depsgraph_get()
 parts=defaultdict(lambda:defaultdict(list))
 groups=defaultdict(list)
 components=0
 for ob in scene.objects:
  if 'part' not in ob or ob.hide_render or ob.type not in ('MESH','CURVE','FONT'):continue
  part=ob['part'];ev=ob.evaluated_get(dg);m=ev.to_mesh()
  if m is None or not m.polygons:continue
  m.calc_loop_triangles()
  components+=1
  def vec(col,k,d,dtype='f'):
   a=np.empty(len(col)*d,dtype=dtype)
   col.foreach_get(k,a)
   return a.reshape((-1,d))
  mat=np.asarray(ev.matrix_world,dtype='f')[[0,2,1],:].copy()
  mat[2]*=-1
  pos=vec(m.vertices,'co',3)@mat[:,:3].T+mat[:,3]
  if not np.all(np.isfinite(pos)):raise ValueError('Non-finite geometry '+ob.name)
  nor=vec(m.corner_normals,'vector',3)@np.linalg.inv(mat[:,:3])
  nor/=np.maximum(1e-9,np.linalg.norm(nor,axis=1,keepdims=True))
  tri=vec(m.loop_triangles,'loops',3,'i');vi=vec(m.loops,'vertex_index',1,'i').reshape(-1)
  slots=vec(m.polygons,'material_index',1,'i')[vec(m.loop_triangles,'polygon_index',1,'i').reshape(-1)].reshape(-1)
  for index in np.unique(slots):
   name=m.materials[index].name.split(' · ')[-1]
   chosen=tri[slots==index].reshape(-1)
   parts[part][name].append((pos[vi[chosen]],nor[chosen]))
  ev.to_mesh_clear()
 print('Geometry',components, 'objects', list(parts), flush=True)
 data=bytearray()
 doc=dict(asset={'version':'2.0','generator':'YALE666 / V2 / assemblies'},scene=0,scenes=[{'nodes':[]}],nodes=[],meshes=[],materials=[],accessors=[],bufferViews=[])
 def push(ar,dim,typ=5126,extent=False):
  nonlocal data
  buf=ar.astype({5126:'<f4',5125:'<u4',5121:'u1'}[typ],copy=False).tobytes()
  bv=dict(buffer=0,byteOffset=len(data),byteLength=len(buf));data+=buf;data+=b'\0'*(-len(data)%4)
  acc=dict(bufferView=len(doc['bufferViews']),componentType=typ,count=len(ar),type={1:'SCALAR',2:'VEC2',3:'VEC3',4:'VEC4'}[dim])
  if extent:acc.update(min=ar.min(axis=0).tolist(),max=ar.max(axis=0).tolist())
  if typ==5121:acc['normalized']=True
  doc['bufferViews'].append(bv);doc['accessors'].append(acc);return len(doc['accessors'])-1
 mats={}
 # Bake near-field visibility on the stable subassemblies. Exclude removable covers.
 bvh=None
 if ambient:
  coords=[a for part,slots in parts.items() if part in ('frame','plug','bundle') for key,pairs in slots.items()for a,n in pairs if key!='Glass']
  if coords:
   coords=np.concatenate(coords)
   bvh=BVHTree.FromPolygons(coords.tolist(),np.arange(len(coords)).reshape(-1,3).tolist(),all_triangles=True)
 def visibility(x,n,part):
  light=np.full(len(x),255,dtype=np.uint8)
  if not bvh or part not in ('frame','plug','bundle','wheel','rotor','left','right','rod','piston'):return light
  key=np.hstack((np.round(x*35),np.round(n*3))).astype('<i2')
  _,index,inverse=np.unique(key,axis=0,return_index=True,return_inverse=True)
  ao=[]
  directions=[Vector(q).normalized() for q in [(1,1,1),(-1,-1,1),(-1,1,-1),(1,-1,-1),(0,1,0),(0,-1,0)]]
  for i in index:
   nn=Vector(n[i]);v=Vector(x[i])+nn*.003;occ=0
   for d in directions:
    t=d.dot(nn);r=d if t>0 else -d
    hit=bvh.ray_cast(v,(nn*.41+r).normalized(),.23)[3]
    if hit is not None:occ+=max(0,1-hit/.23)
   ao.append(int(255*(1-.098*occ)))
  return np.array(ao,dtype=np.uint8)[inverse.flatten()]
 for part,slots in parts.items():
  pivot=np.array(pivots.get(part,(0,0,0)),dtype='f')
  prim=[]
  for name,pairs in slots.items():
   if name not in mats:
    mat=bpy.data.materials['V2 · '+name]
    mats[name]=len(mats)
    doc['materials'].append(dict(name=name,doubleSided=False,pbrMetallicRoughness=dict(baseColorFactor=list(mat.diffuse_color)[:3]+[.18 if name=='Glass' else 1.],metallicFactor=mat.metallic,roughnessFactor=mat.roughness),alphaMode='BLEND' if name=='Glass' else 'OPAQUE'))
   P,N=[np.concatenate(k) for k in zip(*pairs)]
   h=np.round(np.column_stack([P*100000,N*3200])).astype('<i4')
   _,idx,ind=np.unique(h.view('V24').reshape(-1),return_index=True,return_inverse=True)
   ind=ind.reshape(-1,3)
   valid=(ind[:,0]!=ind[:,1])&(ind[:,0]!=ind[:,2])&(ind[:,1]!=ind[:,2])
   if not valid.any():continue
   x=P[idx];n=N[idx]
   ao=visibility(x,n,part)
   uv=np.stack((x[:,0]+.33*x[:,1]-.43*x[:,2],x[:,1]*1.23+x[:,2]*.95+.002*x[:,0]),axis=-1)
   uv*=np.array([.58,3.1] if name in ('Brushed','Chrome','Steel','Bronze') else [2.25,2.25])
   at=dict(POSITION=push(x-pivot,3,extent=True),NORMAL=push(n,3),TEXCOORD_0=push(uv/96+.5,2),COLOR_0=push(np.tile(ao[:,None],(1,3)),3,5121))
   prim.append(dict(attributes=at,indices=push(ind[valid].reshape(-1),1,5125),material=mats[name]))
  doc['scenes'][0]['nodes'].append(len(doc['nodes']))
  doc['nodes'].append(dict(name=part,children=[len(doc['nodes'])+1],translation=pivot.tolist()))
  doc['nodes'].append(dict(name=part+'_machined',mesh=len(doc['meshes'])))
  doc['meshes'].append(dict(name=part,primitives=prim))
 doc['buffers']=[dict(byteLength=len(data))]
 j=json.dumps(doc,separators=(',',':')).encode()
 j+=b' '*(-len(j)%4)
 dest.write_bytes(struct.pack('<4sIIII',b'glTF',2,len(j)+len(data)+28,len(j),0x4E4F534A)+j+struct.pack('<II',len(data),0x004E4942)+data)
 print(kind, 'exported. MB',len(data)/1e6,flush=True)
