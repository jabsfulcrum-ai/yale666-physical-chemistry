"""Orthographic classroom apparatus. Blender 5.3+, no external scene or textures.
Run blender --background --factory-startup --disable-autoexec --python-exit-code 1
--python build_models.py -- --model flow (or reactor). See MODEL.md.
"""
import sys, argparse, math
from pathlib import Path
from math import sin,cos,radians,pi,sqrt
import bpy as B
import bmesh
from mathutils import Vector

ROOT=Path(__file__).resolve().parent
p=argparse.ArgumentParser()
p.add_argument('--model',choices=['flow','reactor'],required=True)
p.add_argument('--preview',action='store_true')
p.add_argument('--force',action='store_true')
p.add_argument('--save-only',action='store_true')
p.add_argument('--samples',type=int,default=32)
p.add_argument('--out',type=Path)
opt=p.parse_args(sys.argv[sys.argv.index('--')+1:] if '--' in sys.argv else [])
name=opt.model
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
W,H=(1200,600) if name=='flow' else (640,820)
tilt=radians(3.6 if name=='flow' else 2.5)
ct,st=cos(tilt),sin(tilt)
scene=B.context.scene
scene.name='Steady flow' if name=='flow' else 'Tubular catalytic reactor'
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
for key in (['base','rotor','front','cover','rig','studio'] if name=='flow' else ['base','cover','rig','studio']):
    collection(key)
def link(label,data,layer):
    ob=B.data.objects.new(label,data)
    collection(layer).objects.link(ob)
    return ob
def point(x,y,d=0,flat=False):
    # A true tilted camera views gravity-vertical equipment. Shaft and blades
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
def split_tube(label,x,y,axis,ri,ro,L,mat,edge=.45):
    return [tube(label,x,y,0,axis,ri,ro,L,mat,ly,edge,72,span) for ly,span in [('base','back'),('cover','fore')]]
def flange(x,y,r,axis='X',pair=True):
    outer=r+16
    for off,thick,radius,mat in ([(-13,5,r+6,steel),(-6,9,outer,satin),(0,3,outer-1,black),
                                (6,9,outer,satin),(13,5,r+6,steel)] if pair else
                                [(0,11,outer,satin),(7.5,4,r+6,steel)]):
        split_tube('Flange',x+off*(axis=='X'),y+off*(axis=='Z'),axis,r,radius,thick,mat,.75)
    for j in range(10):
        a=2*pi*(j+.5)/10
        u,d=(outer-7)*sin(a),(outer-7)*cos(a)
        layer='base' if d>=0 else 'cover'
        bolt('Flange stud',x+u*(axis=='Z')-(11 if pair else 6)*(axis=='X'),
             y+u*(axis=='X')-(11 if pair else 6)*(axis=='Z'),d,axis,4.1,layer)
        if pair:
            tube('Stud end',x+u*(axis=='Z')+12.75*(axis=='X'),y+u*(axis=='X')+12.75*(axis=='Z'),
                 d,axis,0,4.1,4.7,gun,layer,.35,6)
def bind(layer,root):
    for ob in layers[layer].objects:
        if ob.parent:continue
        ob.parent=root
        ob.matrix_parent_inverse=root.matrix_world.inverted()
def header_coil():
    x=372
    # The process bore is uninterrupted. A separate jacket and helix wrap it.
    split_tube('Exchanger jacket',x,206,'Z',62,68,144,white)
    for direction in (-1,1):
        for t,l,r,ro,mat in [(79,6,31,43,steel),(74,4,31,57,graphite),(68,9,31,76,satin),
                            (61,4,68,71,gun),(57,3,68,69.5,amber)]:
            split_tube('Tube sheet',x,206+direction*t,'Z',r,ro,l,mat,.75)
        for j in range(10):
            a=2*pi*(j+.5)/10
            depth=68*cos(a)
            bolt('Jacket bolt',x+68*sin(a),206+direction*77,depth,'Z',4.75,'base' if depth>=0 else 'cover')
    # Independent half-turns maintain a real winding even in the sectional view.
    for i in range(12):
        back=i%2==0
        curve=B.data.curves.new('Helical exchange tube','CURVE')
        curve.dimensions='3D';curve.resolution_u=8
        curve.bevel_depth=.071;curve.bevel_resolution=4;curve.use_fill_caps=True
        spl=curve.splines.new('POLY');spl.points.add(56)
        for k,p in enumerate(spl.points):
            q=(i+k/56)
            a=-pi/2+pi*q
            p.co=(*point(372+48*sin(a),151+q*110/12,48*cos(a)),1)
        curve.materials.append(satin)
        link('Heat-transfer winding',curve,'base' if back else 'cover')
    for i in range(13):
        x=372+48*(1 if i%2 else -1)
        y=151+i*110/12
        tube('Winding • cut edge',x,y,0,'Y',4.35,7.14,1.1,copper,'base',.22,36)
        tube('Winding • lumen',x,y,-.47,'Y',0,4.35,.5,gun,'base',.1,36)
    for j in range(6):
        split_tube('Fin',372,159+18.5*j,'Z',31,39,3,steel)
    for sign in (-1,1):
        for x in [372+sign*65]:
            for j in range(15):
                y=149+j*8
                line=box('Section line',x,y,-.4,1,7,1,gun)
                # Local axis through the stroke centre, for the etched hatch.
                shift=point(x,y,-.4)
                for v in line.data.vertices:v.co-=shift
                line.location=shift
                line.rotation_euler.y=.72
def casing_ring(label,ri,ro,depth,thickness,mat,layer='base',edge=.55,front_cut=False):
    ob=tube(label,820,430,depth,'Y',ri,ro,thickness,mat,layer,edge,168,flat=True)
    for x,y in [(674,342),(1025,430)]:
        if front_cut:
            tool=box('Section cutter',x,y,0,280,48,180,mat,flat=True)
        else:
            tool=tube('Port cutter',x,y,0,'X',0,24,280,mat,edge=0,n=64)
        subtract(ob,tool)
    return ob
def radial(label,ri,ro,depth,thickness,mat,layer='base',edge=.6):
    return tube(label,820,430,depth,'Y',ri,ro,thickness,mat,layer,edge,128,flat=True)
def turbine():
    radial('Casing • rear wall',0,129,51,12,steel)
    radial('Casing • chamber',0,115,41.25,8,graphite)
    for r in (51,78,97,108):
        radial('Chamber land',r-1,r+1,36.5,1.9,gun)
    casing_ring('Casing • split back',114,129,19.5,40,satin)
    casing_ring('Casing • axial section',114,129,-9,17,white,front_cut=True)
    casing_ring('Casing • trim ring',112,134,-18,7,steel,'front',front_cut=True)
    casing_ring('Casing • facing',115,131,-22,3,white,'front',front_cut=True)
    casing_ring('Labyrinth edge',111,115,-21,5,graphite,'front',front_cut=True)
    for j in range(22):
        a=2*pi*j/22
        x,y=820+123*cos(a),430+123*sin(a)
        if (x<820 and abs(y-342)<32) or (x>820 and abs(y-430)<32):continue
        bolt('Casing bolt',x,y,-24,'Y',5.9,'front',True)
    # A separately removable solid front with an axial gland.
    radial('Inspection cover',32,113,-24,7.5,white,'cover')
    radial('Cover relief',35,106,-29,4,satin,'cover')
    radial('Cover enamel',35,103,-32,4.2,white,'cover')
    radial('Hub seal',31.5,43,-34,9,graphite,'cover')
    radial('Gland',32,38,-40,6,satin,'cover')
    for j in range(8):
        a=pi*j/4
        bolt('Plate screw',820+93*cos(a),430+93*sin(a),-35,'Y',5,'cover',True)
    # True twisted curved blades grow from a common rotor. Blade sweep is
    # clockwise in the orthographic front view, around the Y camera normal.
    radial('Rotor disc',0,90,24,7,gun,'rotor')
    radial('Runner core',0,46,9,26,steel,'rotor')
    radial('Blade foot',40,49,-5,10,satin,'rotor')
    for i in range(15):
        verts=[];faces=[]
        # Double curvature: swept planform and a twisted, convex airfoil.
        stations=21
        for k in range(stations):
            t=k/(stations-1)
            radius=42+52*t
            a=2*pi*i/15-.925*t+.515*t*t
            half=.080*(1-t)+.026*t
            camber=.175+.032*t
            lead=-16+5*t
            profile=[(-half*.65,20.7),(half*.65,20.7),
                     (half*1.21+camber*.23,13.9),(half+camber*.80,.2),
                     (half*.68+camber,lead+1.8),(camber,lead),
                     (camber-half*.68,lead+1.8),(camber*.63-half,.2),
                     (camber*.16-half*1.07,13.9)]
            count=len(profile)
            for delta,d in profile:
                verts.append(point(820+radius*cos(a+delta),430+radius*sin(a+delta),d,True))
            if k:
                for j in range(count):
                    a0=count*(k-1)+j
                    a1=count*(k-1)+(j+1)%count
                    faces.append((a0,a1,a1+count,a0+count))
        faces.extend([tuple(range(count)),tuple(range((stations-1)*count,stations*count))])
        shape('Runner • curved vane',verts,faces,satin,'rotor',.45,list(range(len(faces)-2)))
    for r,depth,h,mat in [(42,-10,4,graphite),(39,-13,7,satin),(31,-24,27,gun),
                          (28,-42,13,steel),(24,-49,4,satin),(18,-53,6,graphite)]:
        radial('Output shaft',0,r,depth,h,mat,'rotor',1)
    tube('Shaft head',820,430,-57,'Y',0,13,6,steel,'rotor',1.1,6,flat=True)
    radial('Centre',0,6,-61,3,black,'rotor')
    box('Angle marker',820,409,-52,4.8,9,2.3,amber,'rotor',.65,True)
    for j in range(10):
        a=j*2*pi/10
        bolt('Rotor bolt',820+35*cos(a),430+35*sin(a),-16.5,'Y',2.65,'rotor',True)
    root=anchor('Shaft • optical axis',820,430,0,True)
    root.rotation_euler.x=-tilt
    B.context.view_layer.update()
    bind('rotor',root)
    # Aim the Y rotation along the camera normal using a parent axis.
    spinner=anchor('Runner • angle',820,430,0,True)
    spinner.parent=root;spinner.location=(0,0,0)
    B.context.view_layer.update()
    for ob in layers['rotor'].objects:
        ob.parent=spinner
        ob.matrix_parent_inverse=spinner.matrix_world.inverted()
    for frame,angle in [(1,0),(49,0),(193,4*pi)]:
        spinner.rotation_euler.y=angle
        spinner.keyframe_insert(data_path='rotation_euler',index=1,frame=frame)

def cutlines(route):
    # Hatching is registered to the real, cut metal surface at depth zero.
    # Keep clear of the inlet and outlet aperture in the turbine housing.
    route=list(route)
    if route[0][0]==68:route[-1]=(694,342,0)
    else:route[0]=(955,430,0)
    def q(x,y,a,r,u=0):
        return point(x-sin(a)*r+cos(a)*u,y+cos(a)*r+sin(a)*u,-.16)
    for sign in (-1,1):
        v=[];faces=[]
        for r,width in ((24,.95),(30.25,.72)):
            for start,end in zip(route,route[1:]):
                j=len(v)
                for data,h in [(start,r),(end,r),(end,r+width),(start,r+width)]:
                    v.append(q(*data,sign*h))
                faces.append((j,j+1,j+2,j+3))
        shape('Scribe • pipe section',v,faces,gun)
        v=[];faces=[]
        total=0
        target=5
        for start,end in zip(route,route[1:]):
            length=math.hypot(end[0]-start[0],end[1]-start[1])
            while target<total+length:
                f=(target-total)/length
                t=[a+(b-a)*f for a,b in zip(start,end)]
                j=len(v)
                for r,u in [(25,-2),(30,2),(30,3),(25,-1)]:v.append(q(*t,sign*r,u*sign))
                faces.append((j,j+1,j+2,j+3));target+=10
            total+=length
        shape('Hatch • pipe section',v,faces,steel)
def flow():
    anchor('Inlet • 1',68,70)
    anchor('Outlet • 2',1132,430)
    anchor('Jacket • heat',296,206)
    anchor('Shaft face',820,430,-61,True)
    routes=[[(68,70,0)]+arc(320,122,52,-pi/2,0)+arc(424,290,52,pi,pi/2)+[(819,342,0)],
            [(875,430,0),(1132,430,0)]]
    for route in routes:
        cutlines(route)
        for side,layer in [('back','base'),('fore','cover')]:
            ob=sweep('Process pipe',route,24,31,satin,layer,side,bore)
            # At the ports, trim the machined tube exactly at the chamber wall.
            tool=radial('Chamber cutter',0,123,-1,175,satin,edge=0)
            subtract(ob,tool)
    for x,y,pair in [(74,70,False),(238,70,True),(532,342,True),(681,342,True),
                     (1002,430,True),(1126,430,False)]:
        flange(x,y,31,pair=pair)
    for x,y in [(99,70),(1103,430)]:
        split_tube('Section index',x,y,'X',31,33,6,amber)
    header_coil()
    turbine()
    centreline=[(x,y,0) for x,y,a in routes[0][:-1]]
    centreline.append((732,342,0))
    centreline+=bezier([(732,342,0),(764,342,0),(778,326,0),(820,326,0)])
    end=-math.asin(12/104)
    centreline.extend((x,y,0) for x,y,a in arc(820,430,104,-pi/2,end,60)[1:])
    centreline+=bezier([centreline[-1],(923.768,426,0),(928,430,0),(936,430,0)])
    centreline.append((1132,430,0))
    markers('Process tracer',centreline,amber,17,2)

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
    # The front half of the shell withdraws normally and then lifts clear.
    root=anchor('Section lift',W/2,H/2)
    B.context.view_layer.update()
    bind('cover',root)
    for frame,x,y,d in [(1,0,0,0),(7,0,0,0),(18,0,0,-1.55),(42,0,0,-1.55),
                        (49,0,0,-1.55)]:
        root.location=(x,d,(0 if frame<42 else H/100+1.6)+(st/ct)*d)
        root.keyframe_insert(data_path='location',frame=frame)
    scene.timeline_markers.new('01 • Exterior',frame=1)
    scene.timeline_markers.new('02 • Section',frame=49)
    scene.timeline_markers.new('03 • Motion',frame=121)
    for action in B.data.actions:
        for layer in action.layers:
            for strip in layer.strips:
                for bag in strip.channelbags:
                    for fcurve in bag.fcurves:
                        for key in fcurve.keyframe_points:key.interpolation='LINEAR'
    scene.frame_set(49)
    for screen in B.data.screens:
        for a in screen.areas:
            for space in a.spaces:
                if space.type=='FILE_BROWSER' and space.params:
                    space.params.directory=b'//'+b'./'*128
                    space.params.directory=b'//';space.params.filename=''
            if a.type=='VIEW_3D':
                sp=a.spaces.active;sp.region_3d.view_perspective='CAMERA'
                sp.overlay.show_overlays=False;sp.shading.color_type='MATERIAL'
                sp.shading.show_cavity=True;sp.shading.show_shadows=True

def export(suffix,frame,active,scale):
    scene.frame_set(frame)
    for group,c in layers.items():
        if group not in ('rig','studio'):c.hide_render=group not in active
    render.resolution_x,render.resolution_y=int(W*scale),int(H*scale)
    render.filepath=str(assetdir/(name+'-'+suffix+'.png'))
    print('Render',name,suffix,frame,active,flush=True)
    B.ops.render.render(write_still=True)

def build():
    if name=='flow':flow()
    else:reactor()
    studio()
    visible=['base','rotor','front'] if name=='flow' else ['base']
    print(B.app.version_string,'objects',len(scene.objects),flush=True)
    if opt.preview:
        scene.cycles.samples=8
        export('section',49,visible,1)
        export('closed',1,visible+['cover'],1)
        export('motion',64,visible+['motion'],1)
    else:
        B.ops.wm.save_as_mainfile(filepath=str(target),compress=True)
        if not opt.save_only:
            for key in visible+['cover']:export(key,1 if key=='cover' else 49,[key],2)
            if name=='flow':export('still',49,visible,1.5)

def catalyst_bed(cx,index):
    """Pack the visible back half of one process tube with individual grains."""
    import random
    rng=random.Random(9200+index)
    verts=[];faces=[];colours=[]
    for row in range(53):
        for column in range(5 if row%2==0 else 4):
            x=cx+((column-2)*7.65+(row%2)*3.825)+rng.uniform(-.18,.18)
            y=190.0+row*7.56+rng.uniform(-.15,.15)
            radius=rng.uniform(3.16,3.33 if abs(x-cx)>14 else 3.67)
            depth=rng.uniform(6.45,6.85)
            shade=rng.choice((0,0,0,1,1,2))
            count=10
            start=len(verts)
            verts.append(point(x,y+radius,depth))
            for k in range(1,6):
                polar=k*pi/6
                for j in range(count):
                    a=j*2*pi/count
                    verts.append(point(x+radius*sin(polar)*cos(a),y+radius*cos(polar),
                                       depth+radius*sin(polar)*sin(a)))
            last=len(verts)
            verts.append(point(x,y-radius,depth))
            for j in range(count):
                z=(j+1)%count
                faces.append((start,start+1+j,start+1+z))
                faces.append((last,last-count+z,last-count+j))
                colours.extend([shade,shade])
                for k in range(4):
                    a=start+1+k*count+j;b=start+1+k*count+z
                    faces.append((a,b,b+count,a+count))
                    colours.append(shade)
    ob=shape('Catalyst grains %02d'%index,verts,faces,steel,'base',0,range(len(faces)))
    ob.data.materials.append(gun)
    ob.data.materials.append(satin)
    for poly,idx in zip(ob.data.polygons,colours):poly.material_index=idx
    ob['illustrative_grain_count']=239

def bezier(points,n=25):
    values=[]
    for i in range(1,n+1):
        t=i/n
        weights=((1-t)**3,3*t*(1-t)**2,3*t*t*(1-t),t**3)
        values.append(tuple(sum(p[j]*w for p,w in zip(points,weights)) for j in range(3)))
    return values

def markers(label,route,material,count,offset):
    """Native keyframes independent of HTML. Markers illustrate flow only."""
    import bisect
    world=[point(*v) for v in route]
    stations=[0]
    for a,b in zip(world,world[1:]):stations.append(stations[-1]+(b-a).length)
    def position(u):
        d=u*stations[-1]
        k=max(0,min(len(world)-2,bisect.bisect(stations,d)-1))
        span=stations[k+1]-stations[k]
        return world[k].lerp(world[k+1],(d-stations[k])/span if span else 0)
    for i in range(count):
        B.ops.mesh.primitive_uv_sphere_add(segments=20,ring_count=12,radius=.025 if name=='reactor' else .034)
        ob=B.context.object
        for c in list(ob.users_collection):c.objects.unlink(ob)
        collection('motion').objects.link(ob)
        ob.name=label+' %02d'%i
        ob.data.materials.append(material)
        for poly in ob.data.polygons:poly.use_smooth=True
        phase=round(i*144/count+offset)
        for frame in range(49,194):
            f=(frame-49+phase)%144
            ob.location=position(f/144)
            ob.keyframe_insert(data_path='location',frame=frame)
            amount=0 if f in (0,143) else 1.
            ob.scale=(amount,amount,amount)
            ob.keyframe_insert(data_path='scale',frame=frame)

def reactor():
    wall=material('Shell • cut',.5,.33,.45)
    # Y stations in this profile follow the drawing down the vertical axis.
    shape_profile=[(42,18),(42,25),(85,25),(93,32),(124,129),(137,144),(147,147),
                   (690,147),(703,144),(714,131),(753,35),(761,25),(785,25),(785,18),
                   (758,18),(746,29),(703,128),(694,136),(145,136),(134,126),
                   (101,27),(89,18)]
    for layer,span in [('base','back'),('cover','fore')]:
        vessel=tube('Shell and heads',320,0,0,'Z',0,0,0,white,layer,1.0,n=128,
                    span=span,profile=shape_profile)
        for x,y,r in [(178,556,14),(460,222,14),(460,648,16)]:
            tool=tube('Machined branch',x,y,0,'X',0,r,76,white,edge=0,n=72)
            subtract(vessel,tool)
        vessel.data.materials.append(wall)
        vessel.data.materials.append(bore)
        for p in vessel.data.polygons:
            if abs(p.center.y)<.00001 and abs(p.normal.y)>.99:
                p.material_index=1
            elif math.hypot(p.center.x,p.center.y)<1.38:
                p.material_index=2
    for yy in (176,599):
        for layer,span in [('base','back'),('cover','fore')]:
            sheet=tube('Sealed tube sheet',320,yy,0,'Z',0,136,14,satin,layer,.6,n=112,span=span)
            for cx in (230,320,410):
                tool=tube('Sheet aperture',cx,yy,0,'Z',0,25.5,40,satin,edge=0,n=64)
                subtract(sheet,tool)
        for offset,r,l,mat in [(-8,164,8,satin),(-1.5,161,5,graphite),(5.5,164,9,satin)]:
            split_tube('Head flange',320,yy+offset,'Z',147,r,l,mat,.8)
        for j in range(18):
            a=2*pi*(j+.5)/18
            layer='base' if cos(a)>=0 else 'cover'
            x,d=320+155.3*sin(a),155.3*cos(a)
            bolt('Flange screw',x,yy-12.8,d,'Z',5.5,layer)
            tube('Nut',x,yy+13,d,'Z',0,5.85,6,steel,layer,.5,6)
    for index,cx in enumerate((230,320,410),1):
        for layer,span in [('base','back'),('cover','fore')]:
            tube('Catalyst tube %02d'%index,cx,387.5,0,'Z',20.5,25.5,437,gun,layer,.65,96,span)
        # Annular gasket and perforated end screens. The centre of each
        # channel remains physically open along the marker trajectory.
        for yy in (172,603):
            split_tube('Tube-end gasket',cx,yy,'Z',19.7,20.5,3,graphite,.35)
        for yy in (183,592):
            for off in (-17,-11,-5,5,11,17):
                box('Screen rib',cx+off,yy,5.6,2.1,5.4,6.2,steel,edge=.3)
            box('Screen retainer',cx,yy,4.2,39.2,1.65,1.4,satin,edge=.2)
        catalyst_bed(cx,index)
        anchor('Catalytic passage %02d'%index,cx,387.5)
    for x1,x2,y in [(66,187,556),(453,574,222)]:
        for layer,span in [('base','back'),('cover','fore')]:
            sweep('Shell-side port',[(x1,y,0),(x2,y,0)],14,20,satin,layer,span,bore)
    # Feed conduit turns down into the inlet plenum, as in the source drawing.
    gas=[(574,648,pi)]+arc(350,678,30,-pi/2,-pi,24)+[(320,686,-3*pi/2)]
    for layer,span in [('base','back'),('cover','fore')]:
        sweep('Feed dip tube',gas,16,21,steel,layer,span,bore)
    for x,y,r in [(73,556,20),(567,222,20),(567,648,21)]:
        flange(x,y,r,pair=False)
        split_tube('Pipe collar',x+(29 if x<320 else -29),y,'X',r,r+1.8,6,
                   amber if y==648 else graphite,.4)
    for x,y,r in [(153,556,20),(488,222,20),(488,648,21)]:
        split_tube('Branch neck',x,y,'X',r,r+6,9,gun,.7)
        split_tube('Branch lip',x+(-7 if x<320 else 7),y,'X',r,r+4,4,satin,.6)
    flange(320,50,25,'Z',False)
    split_tube('Gas outlet index',320,76,'Z',25,27,6,amber)
    split_tube('Drain seat',320,778,'Z',25,35,11,satin)
    tube('Closed drain',320,788,0,'Z',0,32,8,graphite,edge=1.5)
    tube('Drain plug',320,798,0,'Z',0,17,12,steel,edge=1.8,n=6)
    for x,y,label in [(320,42,'Gas outlet'),(574,648,'Gas feed'),(66,556,'Heat carrier feed'),(574,222,'Heat carrier outlet')]:
        anchor(label,x,y)
    for x in (178.5,461.5):
        for i in range(49):
            y=146+i*11
            if (x<320 and abs(y-556)<22) or (x>320 and min(abs(y-222),abs(y-648))<23):continue
            ob=box('Shell hatching',x,y,-.32,1.05,12.9,.5,gun)
            shift=point(x,y,-.32)
            for v in ob.data.vertices:v.co-=shift
            ob.location=shift;ob.rotation_euler.y=.72
    # The two streams never share a passage. The shell-side carrier bends
    # around the back of the three tubes at depth 44.
    for j,cx in enumerate((230,320,410)):
        route=[(x,y,0) for x,y,a in gas]
        route+=bezier([(320,686,0),(320,706,0),(270,716,0),(270,681,0)])
        route.append((270,640,0))
        route+=bezier([(270,640,0),(270,620,0),(275,616,0),(286,616,0)] if j else [(270,640,0),(270,620,0),(260,616,0),(250,616,0)])
        route.extend([(cx,616,0),(cx,158,0)])
        route+=bezier([(cx,158,0),(cx,132,0),(320,120,0),(320,88,0)])
        route.append((320,42,0))
        markers('Feed and product '+str(j+1),route,amber,5,j*9)
    route=[(66,556,0),(196,556,0),(196,469,0),(196,430,44),(275,403,44),
           (365,372,44),(444,347,44),(444,293,0),(444,222,0),(574,222,0)]
    markers('Heat carrier',route,graphite,9,5)


build()
