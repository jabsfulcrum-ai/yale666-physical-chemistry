"""Horizontal reciprocating steam engine, sectioned demonstration. See MODEL.md."""
import sys, argparse, math
from pathlib import Path
from math import sin,cos,radians,pi,sqrt
import bpy as B
import bmesh
from mathutils import Vector

ROOT=Path(__file__).resolve().parent
p=argparse.ArgumentParser()

p.add_argument('--preview',action='store_true')
p.add_argument('--force',action='store_true')
p.add_argument('--save-only',action='store_true')
p.add_argument('--samples',type=int,default=32)
p.add_argument('--out',type=Path)
opt=p.parse_args(sys.argv[sys.argv.index('--')+1:] if '--' in sys.argv else [])
name='engine'
out=opt.out.resolve() if opt.out else ROOT
assetdir=(out/'proof') if opt.preview else ((out/'assets') if opt.out else ROOT.parent/'src'/'assets')
assetdir.mkdir(parents=True,exist_ok=True)
target=out/(name+'.blend')
if target.exists() and not opt.preview and not opt.force:
    raise FileExistsError('Output project exists. Use a new --out folder, or back up before --force.')
if not B.app.background or B.data.filepath or '--factory-startup' not in sys.argv:
    raise RuntimeError('Use --background --factory-startup with no existing scene.')
for obj in list(B.data.objects): B.data.objects.remove(obj,do_unlink=True)
for c in list(B.data.collections): B.data.collections.remove(c)
W,H=1200,600
tilt=0
ct,st=cos(tilt),sin(tilt)
scene=B.context.scene
scene.name='Steam engine — slider crank'
scene.render.engine='CYCLES'
scene.cycles.device='CPU'
scene.cycles.samples=opt.samples
scene.cycles.use_denoising=True
scene.cycles.denoiser='OPENIMAGEDENOISE'
scene.cycles.max_bounces=5
scene.cycles.diffuse_bounces=3
scene.cycles.glossy_bounces=3
scene.cycles.sample_clamp_indirect=3
scene.cycles.use_adaptive_sampling=True
scene.cycles.adaptive_threshold=.02
render=scene.render
render.resolution_x,render.resolution_y=2*W,2*H
render.resolution_percentage=100
render.film_transparent=True
render.dither_intensity=0
render.filepath='//frames/'+name+'-'
render.image_settings.file_format='PNG'
render.image_settings.color_mode='RGBA'
render.image_settings.color_depth='8'
render.image_settings.compression=75
scene.view_settings.view_transform='Standard'
scene.view_settings.exposure=-.25
render.fps=24
scene.frame_start=1
scene.frame_end=193
B.context.preferences.edit.keyframe_new_interpolation_type='LINEAR'
B.context.preferences.filepaths.save_version=0
B.context.preferences.filepaths.file_preview_type='NONE'
for flag in dir(render):
    if flag.startswith('use_stamp'):setattr(render,flag,False)
world=scene.world=B.data.worlds.new('Paper light')
if world.node_tree is None: world.use_nodes=True
bg=world.node_tree.nodes.get('Background')
bg.inputs[0].default_value=(.72,.72,.72,1)
bg.inputs[1].default_value=.54
layers={}
def collection(key):
    if key not in layers:
        c=B.data.collections.new(key)
        scene.collection.children.link(c)
        layers[key]=c
    return layers[key]
for key in ['base','piston','wheel','rod','front','cover','rig','studio']:
    collection(key)
def link(label,data,layer):
    ob=B.data.objects.new(label,data)
    collection(layer).objects.link(ob)
    return ob
def point(x,y,d=0,flat=False):
    # The horizontal cylinder axis and slider are coincident. All moving parts
    # use a plane normal to the optical axis to keep the projected pivot fixed.
    if flat:return Vector(((x-W/2)/100,((H/2-y)*st+d*ct)/100,((H/2-y)*ct-d*st)/100))
    return Vector(((x-W/2)/100,d/100,(H/2-y)/(100*ct)))
def anchor(label,x,y,d=0,flat=False):
    ob=link(label,None,'rig')
    ob.location=point(x,y,d,flat)
    ob.empty_display_size=.06
    return ob
def material(label,value,metal=.1,rough=.36,emission=0):
    mat=B.data.materials.new(label)
    rgba=tuple(value if type(value) is tuple else [value]*3)+(1,)
    mat.diffuse_color=rgba
    if mat.node_tree is None:mat.use_nodes=True
    ps=mat.node_tree.nodes.get('Principled BSDF')
    for k,v in [('Base Color',rgba),('Metallic',metal),('Roughness',rough),('Emission Color',rgba),('Emission Strength',emission)]:
        ps.inputs[k].default_value=v
    return mat
white=material('Porcelain enamel',.695,.06,.44)
paper=material('Cut • polished face',.79,.02,.52)
satin=material('Satin nickel',.43,.64,.3)
steel=material('Cold steel',.235,.62,.27)
gun=material('Gunmetal',.102,.48,.31)
graphite=material('Anodized graphite',.052,.28,.35)
black=material('Seal • carbon black',.011,.03,.61)
bore=material('Bore • bright',.56,.18,.44,.085)
amber=material('Orange registration mark',(.82,.159,.025),.06,.44)
copper=material('Braze • dark copper',(.422,.154,.052),.55,.35)
def bevel(ob,width):
    if width:
        mod=ob.modifiers.new('Micro bevel','BEVEL')
        mod.width=width/100
        mod.segments=3
        mod.limit_method='ANGLE'
        mod.angle_limit=radians(32)
        mod.harden_normals=True
        ob.modifiers.new('Face-weighted normals','WEIGHTED_NORMAL').keep_sharp=True
    return ob
def shape(label,verts,faces,mat,layer='base',edge=0,soft=None):
    data=B.data.meshes.new(label)
    data.from_pydata(verts,[],faces)
    data.update()
    data.materials.append(mat)
    if soft:
        for i in soft:data.polygons[i].use_smooth=True
    bm=bmesh.new()
    bm.from_mesh(data)
    bmesh.ops.recalc_face_normals(bm,faces=list(bm.faces))
    bm.to_mesh(data)
    bm.free()
    data.update()
    return bevel(link(label,data,layer),edge)
def subtract(ob,tool):
    B.context.view_layer.objects.active=ob
    mod=ob.modifiers.new('Through cut','BOOLEAN')
    mod.solver='EXACT'
    mod.operation='DIFFERENCE'
    mod.object=tool
    B.ops.object.modifier_move_to_index(modifier=mod.name,index=0)
    B.ops.object.modifier_apply(modifier=mod.name)
    data=tool.data
    B.data.objects.remove(tool,do_unlink=True)
    B.data.meshes.remove(data)
def box(label,x,y,d,w,h,depth,mat,layer='base',edge=0,flat=False):
    v=[point(x+a*w/2,y+b*h/2,d+c*depth/2,flat) for c in (-1,1) for b in (-1,1) for a in (-1,1)]
    f=[(0,2,3,1),(4,5,7,6),(0,1,5,4),(3,2,6,7),(1,3,7,5),(2,0,4,6)]
    return shape(label,v,f,mat,layer,edge)
def tube(label,x,y,d,axis,r0,r1,length,mat,layer='base',edge=.65,n=96,span='all',flat=False,profile=None):
    """Lathed profile. Coordinates are centre, axis, inner and outer radius, and length."""
    if profile is None:profile=[(-length/2,r0),(-length/2,r1),(length/2,r1),(length/2,r0)]
    span={'all':(0,2*pi),'back':(-pi/2,pi/2),'fore':(pi/2,1.5*pi)}.get(span,span)
    closed=span==(0,2*pi)
    rings=[];v=[];f=[];smooth=[]
    count=n if closed else n+1
    for along,r in profile:
        ring=[]
        for k in range(count):
            a=span[0]+(span[1]-span[0])*k/n
            u,w=r*sin(a),r*cos(a)
            q=(x+along,y+u,d+w) if axis=='X' else (x+u,y+along,d+w) if axis=='Z' else (x+u,y+w,d+along)
            if not r and k:
                ring.append(ring[0]);continue
            ring.append(len(v));v.append(point(*q,flat))
        rings.append(ring)
    for j,row in enumerate(rings):
        nextrow=rings[(j+1)%len(rings)]
        for k in range(n):
            l=(k+1)%count
            face=tuple(dict.fromkeys((row[k],row[l],nextrow[l],nextrow[k])))
            if len(face)<3:continue
            if n>12 and profile[j][0]!=profile[(j+1)%len(profile)][0]:smooth.append(len(f))
            f.append(face)
    if not closed:
        f.extend([tuple(r[0] for r in rings),tuple(r[-1] for r in rings)])
    return shape(label,v,f,mat,layer,edge,smooth)
def sweep(label,route,inner,outer,mat,layer='base',span='back',linermat=None,edge=.38):
    """Sweep an actual hollow half-tube along a centreline with tangent angles."""
    a0,a1=(-pi/2,pi/2) if span=='back' else (pi/2,1.5*pi)
    n=56
    v=[];f=[];smooth=[];inner_faces=[]
    rings=[]
    for x,y,beta in route:
        group=[]
        for radius in (inner,outer):
            row=[]
            for j in range(n+1):
                t=a0+(a1-a0)*j/n
                u=radius*sin(t)
                row.append(len(v))
                v.append(point(x-u*sin(beta),y+u*cos(beta),radius*cos(t)))
            group.append(row)
        rings.append(group)
    for prev,nxt in zip(rings,rings[1:]):
        for side in [0,1]:
            a,b=prev[side],nxt[side]
            for j in range(n):
                if not side:inner_faces.append(len(f))
                smooth.append(len(f));f.append((a[j],a[j+1],b[j+1],b[j]))
        for j in [0,n]:
            f.append((prev[0][j],prev[1][j],nxt[1][j],nxt[0][j]))
    for end in [rings[0],rings[-1]]:
        a,b=end
        for j in range(n): f.append((a[j],a[j+1],b[j+1],b[j]))
    ob=shape(label,v,f,mat,layer,edge,smooth)
    if linermat:
        ob.data.materials.append(linermat)
        for idx in inner_faces:ob.data.polygons[idx].material_index=1
    return ob
def arc(cx,cy,r,t0,t1,n=32):
    direction=1 if t1>t0 else -1
    values=[]
    for i in range(n+1):
        a=t0+(t1-t0)*i/n
        values.append((cx+r*cos(a),cy+r*sin(a),a+direction*pi/2))
    return values
def bolt(label,x,y,d,axis,r,layer='base',flat=False):
    def fastener(offset,radius,height,mat,n):
        cx=x+offset if axis=='X' else x
        cy=y+offset if axis=='Z' else y
        cd=d+offset if axis=='Y' else d
        return tube(label,cx,cy,cd,axis,0,radius,height,mat,layer,.09*r,n,flat=flat)
    fastener(0,r*1.24,.31*r,graphite,36)
    fastener(-r*.49,r,.86*r,satin,6)
    fastener(-r*.966,.43*r,.18*r,gun,6)
def bind(layer,root):
    for ob in layers[layer].objects:
        if ob.parent:continue
        ob.parent=root
        ob.matrix_parent_inverse=root.matrix_world.inverted()
def studio():
    view=B.data.cameras.new('Ortho')
    view.type='ORTHO';view.ortho_scale=max(W,H)/100
    cam=link('Camera_Ortho',view,'studio')
    cam.location=(0,-18*ct,18*st)
    cam.rotation_euler=(pi/2-tilt,0,0)
    scene.camera=cam
    for n,loc,energy,w,h in [
        ('Key',(-2.8,-5.3,6.3),520,8,2.4),('Fill',(3.7,-6.5,1.3),225,5.8,3.6),
        ('Rim',(2.2,2.4,4.8),340,8.3,1.8),('Low strip',(0,-4,-3.7),92,9,.9),
        ('Upright edge',(-6,-1,0),120,1,8)]:
        light=B.data.lights.new(n,'AREA')
        light.shape='RECTANGLE';light.size=w;light.size_y=h;light.energy=energy
        ob=link(n,light,'studio')
        ob.location=loc
        ob.rotation_euler=(-ob.location).to_track_quat('-Z','Y').to_euler()
def export(suffix,frame,active,scale):
    scene.frame_set(frame)
    for group,c in layers.items():
        if group not in ('rig','studio'):c.hide_render=group not in active
    render.resolution_x,render.resolution_y=int(W*scale),int(H*scale)
    render.filepath=str(assetdir/(name+'-'+suffix+'.png'))
    print('Render',name,suffix,frame,active,flush=True)
    B.ops.render.render(write_still=True)


# Dimensions in orthographic drawing units. Right dead centre is the layer datum.
CX,Y,R,L=916,301,100,352
def prism(label,outline,d,thickness,mat,layer='base',edge=1):
    n=len(outline)
    v=[point(x,y,d+t*thickness/2) for t in (-1,1) for x,y in outline]
    f=[tuple(range(n)),tuple(range(n,2*n))]+[(i,(i+1)%n,n+(i+1)%n,n+i)for i in range(n)]
    return shape(label,v,f,mat,layer,edge)
def disk(label,x,y,d,r,length,mat,layer='base',ri=0,edge=1,n=108):
    return tube(label,x,y,d,'Y',ri,r,length,mat,layer,edge,n)
def casting():
    box('Bed • foot',592,546,40,1114,29,252,steel,edge=5)
    box('Bed • bright rim',592,528,40,1100,9,241,satin,edge=2)
    box('Bed • fillet',592,520,40,1066,8,219,gun,edge=2)
    for x in [92,216,340,464,588,712,836,960,1084]:
        bolt('Foundation stud',x,545,-87,'Y',6)
    for x in (128,327,653,916):
        w=79 if x<800 else 145
        depth=91 if x<800 else 154
        face=depth-48
        top=394 if x<400 else 341 if x<800 else 290
        prism('Cast support',[(x-w,516),(x-.7*w,493),(x-.48*w,top),(x+.48*w,top),(x+.7*w,493),(x+w,516)],depth,96,white,edge=6)
        prism('Fluted rib',[(x-.4*w,505),(x-.26*w,top+18),(x+.26*w,top+18),(x+.4*w,505)],face-2,6,satin,edge=2)
        box('Bearing foot',x,509,depth,2*w,15,132,satin,edge=3)
    disk('Rear bearing',CX,Y,115,73,117,steel)
    disk('Axle',CX,Y,54,23,132,satin)
    for side in (-1,1):
        box('Straightedge',549,Y+side*56,0,316,16,94,steel,edge=4)
        box('Lapped guide',549,Y+side*47,0,310,4,69,white,edge=1)
        for x in [421,690]:
            bolt('Guide bolt',x,Y+side*56,-47,'Y',5)
    for slab,span in [('base','back'),('cover','fore')]:
        shell=tube('Steam cylinder',222,Y,0,'X',86,105,294,white,slab,2,90,span)
        for x in (99,135,171,207,243,279,315,351):
            tube('Jacket • raised band',x,Y,0,'X',104,109,7,satin,slab,1.8,90,span)
        for x in (85,361):
            tube('Jacket flange',x,Y,0,'X',86,118,16,satin,slab,2,88,span)
    for x,sgn in [(66,-1),(379,1)]:
        tube('Head',x,Y,0,'X',12 if sgn==1 else 0,118,19,steel,edge=2)
        tube('Head step',x+sgn*13,Y,0,'X',12 if sgn==1 else 0,97,10,white,edge=2)
        for j in range(12):
            a=2*pi*(j+.5)/12
            tube('Stud',x,Y+108*cos(a),108*sin(a),'X',0,4.3,57,satin,edge=.5,n=20)
            for z in (-19,19):tube('Stud nut',x+z,Y+108*cos(a),108*sin(a),'X',0,7.8,9,steel,edge=.8,n=6)
    for xx,rr,mm in [(402,40,satin),(408,31,graphite),(415,23,satin)]:
        tube('Stuffing box',xx,Y,0,'X',11,rr,9,mm,'front',1)
    # Valve chest, steam admission port and pipe stub.
    box('Steam chest',221,168,0,223,60,104,steel,edge=8)
    box('Inspection hatch',221,167,-54,189,42,12,white,edge=4)
    box('Chest cap',221,135,0,242,12,128,satin,edge=3)
    for x in range(136,307,42):
        for y in [155,179]:bolt('Valve fastener',x,y,-60,'Y',4.3)
    for x in [182,267]:
        tube('Steam port',x,106,0,'Z',15,24,48,white,edge=1.8)
        for y in [82,124]:tube('Pipe flange',x,y,0,'Z',14,34,11,satin,edge=2)
        for side in (-26,26):bolt('Flange bolt',x+side,78,0,'Z',4)
    for x in [113,339]:
        tube('Drain',x,427,0,'Z',3,7,45,satin)
        tube('Drain tap',x,443,0,'X',0,10,28,gun)
def wheel():
    disk('Flywheel • rim',CX,Y,0,211,73,steel,'wheel',182,4,240)
    for ri,ro,d,m in [(197,209,-38,satin),(185,195,-39,white),(183,186,-37,graphite)]:
        disk('Turned lip',CX,Y,d,ro,5,m,'wheel',ri,1,240)
    for i in range(8):
        a=(i+.5)*pi/4
        def xy(r,t):return CX+r*cos(a)-t*sin(a),Y+r*sin(a)+t*cos(a)
        for d,w,dep,mat in [(0,1,45,white),(-23,.48,5,satin)]:
            profile=[xy(r,w*t) for r,t in [(34,-21),(63,-15),(156,-10),(186,-20),(186,20),(156,10),(63,15),(34,21)]]
            prism('Forged spoke',profile,d,dep,mat,'wheel',3 if w==1 else 1.8)
        x,y=xy(190,0);bolt('Rim stay',x,y,-42,'Y',5.1,'wheel')
    disk('Flywheel boss',CX,Y,-2,51,84,satin,'wheel',edge=5)
    disk('Main hub',CX,Y,-44,39,9,gun,'wheel')
    for j in range(6):
        a=2*pi*j/6
        bolt('Hub screw',CX+45*cos(a),Y+45*sin(a),-44,'Y',4,'wheel')
    prism('Counterweight',[(CX+r*cos(pi+q),Y+r*sin(pi+q)) for r,n in [(103,1),(43,-1)] for q in [n*(-.7+i*.07)for i in range(21)]],-57,18,graphite,'wheel',4)
    prism('Crank cheek',[(906,267),(1025,276),(1025,326),(906,335)],-57,18,steel,'wheel',7)
    disk('Main journal',CX,Y,-60,30,22,white,'wheel',edge=3)
    disk('Axle end',CX,Y,-75,19,11,steel,'wheel')
    disk('Centre cut',CX,Y,-81,7,3,graphite,'wheel')
    disk('Crank pin',CX+R,Y,-83,16,65,satin,'wheel')
def drive():
    for x,w,r,m in [(325,44,80,satin),(310,7,85,gun),(339,7,85,gun),(324,11,84,white),(299,9,83,steel),(349,10,83,steel)]:
        tube('Piston head and rings',x,Y,0,'X',0,r,w,m,'piston',1)
    tube('Polished piston rod',497,Y,0,'X',0,10.5,332,satin,'piston',1)
    for x in [365,621]:tube('Shaft collar',x,Y,0,'X',0,18,13,steel,'piston',2)
    box('Crosshead',664,Y,0,67,79,85,white,'piston',6)
    for side in [-1,1]:box('Slipper',664,Y+side*40,0,76,9,68,steel,'piston',2)
    disk('Wrist pin',664,Y,-65,16,99,satin,'piston')
    outline=[(670,273),(728,287),(953,287),(1015,269),(1015,333),(953,315),(728,315),(670,329)]
    prism('Connecting rod',outline,-91,24,satin,'rod',5)
    prism('Beam web',[(713,290),(968,290),(968,312),(713,312)],-103,3,gun,'rod',1.4)
    for x,r in [(664,30),(1016,35)]:
        disk('Bearing • housing',x,Y,-92,r,29,steel,'rod',16.2,3)
        disk('Bearing • bush',x,Y,-109,22,6,white,'rod',15.9,1)
        disk('Journal end',x,Y,-116,14,4,graphite,'rod',edge=1.8)
        disk('Lock nut',x,Y,-120,10,6,satin,'rod',edge=1.3,n=6)
        disk('Oil cup',x,Y,-125,4,4,amber,'rod')
def animate():
    roots={key:anchor('Motion • '+key,x,Y) for key,x in [('wheel',CX),('piston',664),('rod',664),('cover',222)]}
    B.context.view_layer.update()
    for key,ob in roots.items():bind(key,ob)
    for f,y,d in [(1,Y,0),(11,Y,-150),(43,-220,-150),(193,-220,-150)]:
        ob=roots['cover'];ob.location=point(222,y,d);ob.keyframe_insert('location',frame=f)
    for f in range(49,194):
        a=(f-49)*2*pi/144
        b=math.asin(R*sin(a)/L)
        x=CX+R*cos(a)-L*cos(b)
        assert abs(math.hypot(CX+R*cos(a)-x,R*sin(a))-L)<1e-5
        for k,t in [('rod',b),('wheel',a)]:
            obj=roots[k];obj.rotation_euler[1]=t;obj.keyframe_insert('rotation_euler',frame=f)
        for k in ['rod','piston']:
            obj=roots[k];obj.location=point(x,Y);obj.keyframe_insert('location',frame=f)
    for frame,label in [(1,'Jacket'),(49,'Outer limit'),(121,'Inner limit'),(193,'Cycle')]:
        scene.timeline_markers.new(label,frame=frame)
    scene.frame_set(86)
casting();wheel();drive();studio();animate()
if opt.preview:
    scene.cycles.samples=5
    export('preview',86,['base','wheel','piston','rod','front'],1)
else:
    B.ops.wm.save_as_mainfile(filepath=str(target),compress=True)
    if not opt.save_only:
        export('still',86,['base','wheel','piston','rod','front'],1.25)
        for k in ['base','wheel','piston','front','rod','cover']:
            export(k,1,[k],2)

