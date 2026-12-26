import bpy as b,collections,math,os
from pathlib import Path
for kind in ['engine','flow','reactor','Joule-Thomson']:
 b.ops.wm.open_mainfile(filepath=str(Path.cwd()/'model'/'input'/(kind+'.blend')),load_ui=False)
 s=b.context.scene;s.frame_set(1)
 print(kind, len(s.objects),[(c.name,len(c.objects),c.hide_render)for c in b.data.collections],flush=True)
 print([(o.name,[round(v,3) for v in o.location]) for o in s.objects if o.type=='EMPTY'][:15])
 print(' '.join(sorted(set(o.name.split('.')[0] for o in s.objects if o.type=='MESH'))))

