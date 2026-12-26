"""Joule–Thomson: cutaway teaching instrument. Blender 5.3, Python + Cycles.
Run from any directory. No existing scene is read. See MODEL.md for the projection.
"""
import bpy as B
import sys, math, argparse
from pathlib import Path
from math import sin, cos, pi, radians, sqrt
from mathutils import Vector

ROOT=Path(__file__).resolve().parent
parser=argparse.ArgumentParser()
parser.add_argument('--preview', action='store_true',help='Only the three contact checks and two lens views')
parser.add_argument('--inspect-only',action='store_true',help='Export the supplementary cutaway only')
parser.add_argument('--save-only', action='store_true',help='Save the editable scene without rendering')
parser.add_argument('--force',action='store_true',help='Replace an earlier generated .blend of the same name')
parser.add_argument('--out',type=Path,default=ROOT)
parser.add_argument('--samples',type=int,default=40)
opt=parser.parse_args(sys.argv[sys.argv.index('--')+1:] if '--' in sys.argv else [])
out=opt.out.resolve()
assets=out/'assets'
assets.mkdir(parents=True,exist_ok=True)
target=out/'Joule-Thomson.blend'
if not opt.preview and not opt.inspect_only and target.exists() and not opt.force:
    raise FileExistsError('Existing project retained. Use --out for a new location or --force after backup.')
if not B.app.background or '--factory-startup' not in sys.argv or B.data.filepath:
    raise RuntimeError('Use --background --factory-startup with no .blend argument')
for obj in list(B.data.objects):B.data.objects.remove(obj,do_unlink=True)
for c in list(B.data.collections):B.data.collections.remove(c)
scene=B.context.scene
scene.name='JT | Transport'
scene.render.engine='CYCLES'
prefs=B.context.preferences.addons['cycles'].preferences
try:
    prefs.compute_device_type='METAL'
    prefs.refresh_devices()
except Exception:
    prefs.refresh_devices()
print('Blender', B.app.version_string,scene.render.engine,[(d.name,d.type) for d in prefs.devices],flush=True)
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
scene.render.resolution_percentage=100
scene.render.film_transparent=True
scene.render.image_settings.file_format='PNG'
scene.render.image_settings.color_mode='RGBA'
scene.render.image_settings.color_depth='8'
scene.render.image_settings.compression=65
scene.view_settings.view_transform='Standard'
scene.view_settings.exposure=-.25
scene.render.fps=24
scene.frame_start=1
scene.frame_end=363
B.context.preferences.edit.keyframe_new_interpolation_type='LINEAR'
B.context.preferences.filepaths.save_version=0
B.context.preferences.filepaths.file_preview_type='NONE'
for flag in dir(scene.render):
    if flag.startswith('use_stamp'):setattr(scene.render,flag,False)
world=scene.world=B.data.worlds.new('Paper studio')
if world.node_tree is None:world.use_nodes=True
wn=world.node_tree.nodes.get('Background')
wn.inputs[0].default_value=(.72,.72,.72,1)
wn.inputs[1].default_value=.52

# The projected x coordinates do not depend on depth. Units are schematic.
R=.95
B2=.30
L=2.48
H=3.04
theta=radians(5.0)
full=(0,2*pi)
back=(-pi/2,pi/2)
front=(pi/2,1.5*pi)
parts={}
for key,label in (
    ('base','01  Cylinder • insulation • instrumentation'),
    ('plug','02  Plug • exposed channels'),
    ('left','03  High pressure piston • rod'),
    ('right','04  Low pressure piston • rod'),
    ('front','05  End caps • glands'),
    ('cover','06  Lift-off section'),
    ('gas','07  Transport tracers'),
    ('rig','08  Kinematics and schematic volumes'),
    ('studio','09  Lighting and cameras'),
):
    c=B.data.collections.new(label)
    scene.collection.children.link(c)
    parts[key]=c
group='base'
def link(name,data=None,g=None):
    obj=B.data.objects.new(name,data)
    parts[g or group].objects.link(obj)
    return obj

def finish(name,val,metal=0,rough=.4):
    mat=B.data.materials.new(name)
    mat.diffuse_color=(val,val,val,1)
    if mat.node_tree is None:mat.use_nodes=True
    shader=mat.node_tree.nodes.get('Principled BSDF')
    shader.inputs['Base Color'].default_value=(val,val,val,1)
    shader.inputs['Metallic'].default_value=metal
    shader.inputs['Roughness'].default_value=rough
    return mat
enamel=finish('Baked white enamel',.63,.05,.47)
paper=finish('Dial ceramic',.83,0,.67)
porcelain=finish('Sintered ceramic',.73,0,.65)
charcoal=finish('Exposed pores',.22,.0,.63)
charcoal.node_tree.nodes.get('Principled BSDF').inputs['Specular IOR Level'].default_value=.06
def stipple(mat,scale,amount):
    # A weak micron-scale finish makes the section readable at macro scale.
    tree=mat.node_tree
    coord=tree.nodes.new('ShaderNodeTexCoord')
    noise=tree.nodes.new('ShaderNodeTexNoise')
    noise.inputs['Scale'].default_value=scale
    noise.inputs['Detail'].default_value=2
    bump=tree.nodes.new('ShaderNodeBump')
    bump.inputs['Distance'].default_value=.004
    bump.inputs['Strength'].default_value=amount
    tree.links.new(coord.outputs['Object'],noise.inputs['Vector'])
    tree.links.new(noise.outputs['Fac'],bump.inputs['Height'])
    tree.links.new(bump.outputs['Normal'],tree.nodes.get('Principled BSDF').inputs['Normal'])
    coord.location=(-810,150)
    noise.location=(-610,150)
    bump.location=(-400,150)
stipple(porcelain,110,.44)
stipple(charcoal,160,.22)
carbon=finish('Graphite anodized',.075,.36,.31)
steel=finish('Fine-ground steel',.235,.64,.28)
nickel=finish('Satin nickel',.43,.64,.32)
plunger=finish('Plunger • gunmetal',.12,.58,.28)
chrome=finish('Shaft • bright graphite',.19,.64,.27)
bore=finish('Liner • cut surface',.64,.13,.42)
rubber=finish('Elastomer',.011,.02,.59)
ink=finish('Scale • lampblack',.009,.0,.51)
felt=finish('Fibre jacket',.43,.08,.62)
window=finish('Bore • open section',.735,.0,.55)
# Lift the albedo of the far wall to distinguish tracers from shadows.
ps=window.node_tree.nodes.get('Principled BSDF')
ps.inputs['Emission Color'].default_value=(.14,.14,.14,1)
ps.inputs['Emission Strength'].default_value=1
marker=finish('Transport • carbon witness',.018,.04,.38)

def mesh(name,verts,faces,mat=None,g=None):
    me=B.data.meshes.new(name)
    me.from_pydata(verts,[],faces)
    me.update()
    ob=link(name,me,g)
    if mat:me.materials.append(mat)
    return ob

def bevel(ob,dist,segments=3):
    if dist>0:
        m=ob.modifiers.new('Machined edge','BEVEL')
        m.width=dist
        m.segments=segments
        m.limit_method='ANGLE'
        m.angle_limit=radians(22)
        m.harden_normals=True
        m.use_clamp_overlap=True
        n=ob.modifiers.new('Face weight','WEIGHTED_NORMAL')
        n.keep_sharp=True
    return ob

def xyz(d,a,b,axis):
    return (d,a,b) if axis=='X' else (b,d,a) if axis=='Y' else (a,b,d)

def revolve_arrays(profile,n=96,span=full,axis='X'):
    v,f,smooth=[],[],[]
    rings=[]
    loops=span==full
    count=n if loops else n+1
    for d,r in profile:
        if r==0:
            rings.append([len(v)]*count)
            v.append(xyz(d,0,0,axis))
        else:
            rings.append(list(range(len(v),len(v)+count)))
            for j in range(count):
                a=span[0]+(span[1]-span[0])*j/n
                v.append(xyz(d,r*cos(a),r*sin(a),axis))
    for i,(d,r) in enumerate(profile):
        ix=(i+1)%len(profile)
        d2,r2=profile[ix]
        for j in range(n):
            jj=(j+1)%count
            face=tuple(dict.fromkeys([rings[i][j],rings[i][jj],rings[ix][jj],rings[ix][j]]))
            if len(face)>=3:
                f.append(face)
                smooth.append(n>12 and abs(d2-d)>1e-7)
    if not loops:
        f.extend([tuple(t[0] for t in rings),tuple(t[-1] for t in rings[::-1])])
        smooth.extend([False,False])
    return v,f,smooth

def lathe(name,profile,mat,axis='X',n=96,span=full,edge=.005,loc=(0,0,0)):
    v,f,sm=revolve_arrays(profile,n,span,axis)
    ob=mesh(name,v,f,mat)
    ob.location=loc
    for p,b in zip(ob.data.polygons,sm):p.use_smooth=b
    return bevel(ob,edge)

def tube(name,x1,x2,r,mat,r0=0,**kw):
    a,b=sorted((x1,x2))
    return lathe(name,[(a,r0),(a,r),(b,r),(b,r0)],mat,**kw)

def block(name,loc,size,mat,edge=0):
    a,b,c=(v*.5 for v in size)
    v=[(x,y,z) for z in (-c,c) for y in (-b,b) for x in (-a,a)]
    f=[(0,2,3,1),(4,5,7,6),(0,1,5,4),(3,2,6,7),(1,3,7,5),(2,0,4,6)]
    ob=mesh(name,v,f,mat)
    ob.location=loc
    return bevel(ob,edge,2)

def subtract(obj,name,verts,faces):
    cutter=mesh(name,verts,faces,obj.data.materials[0])
    B.context.view_layer.objects.active=obj
    m=obj.modifiers.new(name,'BOOLEAN')
    m.operation='DIFFERENCE'
    m.solver='EXACT'
    m.object=cutter
    B.ops.object.modifier_apply(modifier=m.name)
    old=cutter.data
    B.data.objects.remove(cutter,do_unlink=True)
    B.data.meshes.remove(old)

def append_lathe(v,f,profile,loc,n=32,axis='X'):
    u,t,_=revolve_arrays(profile,n,axis=axis)
    o=len(v)
    v.extend(tuple(a+b for a,b in zip(p,loc)) for p in u)
    f.extend(tuple(i+o for i in face) for face in t)

def parent_group(g,root):
    for obj in parts[g].objects:
        if obj.parent is None:obj.parent=root

def driver(obj,key,axis,exp):
    d=obj.driver_add(key,axis).driver
    d.type='SCRIPTED'
    v=d.variables.new()
    v.name='s'
    v.type='SINGLE_PROP'
    v.targets[0].id=controller
    v.targets[0].data_path='["s"]'
    d.expression=exp

def kf(obj,key,frame,index=-1):
    obj.keyframe_insert(data_path=key,frame=frame,index=index)
def set_progress(frame,s):
    controller['s']=float(s)
    kf(controller,'["s"]',frame)

controller=link('Transfer • s',g='rig')
controller.empty_display_type='PLAIN_AXES'
controller.empty_display_size=.13
controller['s']=.5
controller.id_properties_ui('s').update(min=0.0,max=1.0,description='Transferred fraction of the fixed amount')
controller['b']=2*B2
controller['V1_over_A']=L
controller['V2_over_A']=H
for frame,s in ((1,.5),(97,.5),(98,0),(266,1),(267,.5),(363,.5)):
    set_progress(frame,s)
for side,sign in [('L',-1),('R',1)]:
    group='rig'
    volume=tube('Chamber_'+side,0,sign,R,None,n=64,edge=0)
    volume.display_type='WIRE'
    volume.hide_render=True
    volume.hide_set(True)
    volume.location.x=sign*B2
    driver(volume,'scale',0,f'{L}*(1-s)' if sign<0 else f'{H}*s')

# Instruments end on the two actual plug faces, beyond the swept volumes.
# Clockwise and counterclockwise elbows share the same mitered cross section.
def service_path(sign,pressure,radius,depth=.305,top=1.40):
    z=1 if pressure else -1
    x=1.55 if pressure else .82
    path=[(sign*u,z*w) for u,w in [
        (x,top),(x,1.043),(x-.045,.998),(.246,.998),
        (.207,.959),(.207,.917),(.238,.886),(depth,.886)]]
    normals=[]
    for (u,w),(a,b) in zip(path,path[1:]):
        length=math.hypot(a-u,b-w)
        normals.append(((w-b)/length,(a-u)/length))
    vv=[]
    ff=[]
    n=24
    for j,(u,w) in enumerate(path):
        ax,az=normals[max(0,j-1)]
        bx,bz=normals[min(len(normals)-1,j)]
        denom=1+ax*bx+az*bz
        for k in range(n):
            angle=2*pi*(k+.5)/n
            offset=radius*sin(angle)/denom
            vv.append((u+offset*(ax+bx),radius*cos(angle),w+offset*(az+bz)))
        if j==0:continue
        h=(j-1)*n
        for k in range(n):
            a=h+k
            b=h+(k+1)%n
            ff.append((a,b,b+n,a+n))
    ff.append(tuple(reversed(range(n))))
    ff.append(tuple(range(len(vv)-n,len(vv))))
    return vv,ff
sensor_v,sensor_f=[],[]
for sign in (-1,1):
    for is_pressure in (True,False):
        v,f=service_path(sign,is_pressure,.022,depth=.335)
        offset=len(sensor_v)
        sensor_v.extend(v)
        sensor_f.extend(tuple(p+offset for p in face) for face in f)

# A half-plug is shown in axial section. Drill each individual through-hole.
# The centre row is bisected, exposing the waists on the section plane.
group='plug'
plug=tube('Plug',-B2,B2,R,porcelain,span=back,n=112,edge=0)
cut_v,cut_f=sensor_v.copy(),sensor_f.copy()
hole_centres=[]
for j in range(6):
    for k in range(-5,6):
        y,z=.16*j,.16*k
        if math.hypot(y,z)>.871:continue
        hole_centres.append((y,z))
        neck=.034 + ((j+2*k)%3)*.0015
        rim=.056+((j+k)%3)*.002
        shape=[(-.34,0),(-.34,rim),(-.30,rim),(-.273,.050),(-.158,.048),
               (-.083,neck),(.068,neck),(.161,.048),(.275,.051),(.30,rim),(.34,rim),(.34,0)]
        # Avoid coplanar face/edge coincidences with the flat cut.
        shape=[(x+(.0005 if abs(x)==.30 else 0),r) for x,r in shape]
        append_lathe(cut_v,cut_f,shape,(0,y,z),24)
subtract(plug,'Drill through • converging channels',cut_v,cut_f)
plug['channels']=len(hole_centres)
plug['exposed_half_channels']=sum(y==0 for y,z in hole_centres)
plug.data.materials.append(nickel)
plug.data.materials.append(charcoal)
for p in plug.data.polygons:
    # Darker grain inside the open neck, white ceramic on the cut.
    if p.normal.y<-.999999 and abs(p.center.y)<1e-6:p.material_index=0
    elif abs(p.normal.x)>.999999:p.material_index=1
    elif math.hypot(p.center.y,p.center.z)<.925:
        p.material_index=2
        p.use_smooth=True
bevel(plug,.002,2)
print('Plug bores',len(hole_centres),'faces',len(plug.data.polygons),flush=True)

# Barrel and insulation. Pressure taps and thermometer bulbs terminate flush
# with the bore, so neither probe obstructs the piston sweep.
group='base'
def barrel_half(span,tag):
    v,f=sensor_v,sensor_f
    for name,r0,r,mat in [
        ('Barrel',.95,1.051,bore),('Interleaf',1.051,1.074,carbon),
        ('Insulation',1.074,1.23,felt),('Jacket',1.23,1.28,enamel)]:
        ob=tube(name+tag,-3.935,3.935,r,mat,r0,n=104,span=span,edge=0)
        subtract(ob,'Sensor seats',v,f)
        if name=='Barrel':
            ob.data.materials.append(window)
            for p in ob.data.polygons:
                if math.hypot(p.center.y,p.center.z)<.953 and abs(p.normal.x)<.1:
                    p.material_index=1
        bevel(ob,.003,2)
    if tag:return
    # Fine hatch marks are actual ribbons on the axial section only.
    for side in (-1,1):
        verts,faces=[],[]
        for i in range(-50,50):
            x=i*.081
            if abs(x)>3.79:continue
            if abs(abs(x)-(1.55 if side>0 else .82))<.088:continue
            a=len(verts)
            for u,w in ((-.061,1.077),(.061,1.227),(.074,1.227),(-.048,1.077)):
                verts.append((x+u,-.001,side*w))
            faces.append((a,a+1,a+2,a+3))
        mesh('Insulation • axial hatch',verts,faces,carbon)
barrel_half(back,'')
for sign,side in [(-1,'L'),(1,'R')]:
    # Pressure capillary (upper) and temperature sensor (lower).
    for is_pressure in (True,False):
        sv,sf=service_path(sign,is_pressure,.02175,depth=.300,top=1.386)
        if is_pressure:
            # Cut open the tube through its centre; the exposed bore is dark.
            tube_wall=mesh('Tap_'+side,sv,sf,steel)
            v,f=service_path(sign,True,.013,depth=.33,top=1.421)
            subtract(tube_wall,'Pressure sensing bore',v,f)
            v=[(x,y,z) for z in (.70,1.30) for y in (-.38,0) for x in (-1.65,1.65)]
            f=[(0,2,3,1),(4,5,7,6),(0,1,5,4),(3,2,6,7),(1,3,7,5),(2,0,4,6)]
            subtract(tube_wall,'Section • taps',v,f)
            tube_wall.data.materials.append(ink)
            for face in tube_wall.data.polygons:
                if abs(face.normal.y)<.99999:face.material_index=1
        else:
            sensor=mesh('Probe_'+side,sv,sf,carbon)
            for p in sensor.data.polygons:p.use_smooth=True
            x=sign*.82
            for i,(z1,z2,r,mat,n) in enumerate([
                (1.263,1.31,.124,carbon,72),(1.31,1.39,.108,nickel,6),
                (1.39,1.42,.081,steel,64),(1.42,1.447,.085,carbon,64),
                (1.447,1.516,.065,enamel,64),(1.516,1.55,.071,steel,64),
                (1.55,1.574,.040,rubber,64)]):
                tube('Probe mounting '+side+str(i),-z1,-z2,r,mat,axis='Z',loc=(x,0,0),n=n,edge=.005)

def gauge(sign,side):
    x=1.55*sign
    cx=(x,0,1.79)
    for i,(z1,z2,r,mat,n) in enumerate([
        (1.261,1.306,.155,carbon,72),(1.306,1.372,.127,nickel,6),
        (1.372,1.455,.106,steel,72),(1.455,1.5,.142,carbon,72)]):
        tube('Manifold '+side+str(i),z1,z2,r,mat,axis='Z',loc=(x,0,0),n=n,edge=.005)
    for i,(a,b,r,r0,mat,edge) in enumerate([
        (-.123,.11,.411,0,carbon,.018),(-.138,-.08,.423,.38,nickel,.009),
        (-.149,-.085,.395,.364,ink,.006),(-.134,-.119,.366,0,paper,.002),
        (-.162,-.134,.053,0,carbon,.005),(-.178,-.162,.029,0,nickel,.004)]):
        tube('Gauge_'+side+('.Bezel%02d'%i if i else ''),a,b,r,mat,r0,loc=cx,axis='Y',n=128,edge=edge)
    # Graduations, generic pressure scale (deliberately unnumbered).
    for k in range(41):
        a=radians(-125+250*k/40)
        length=.066 if k%5==0 else .032
        r=.332-length*.5
        t=block('Dial '+side+' %02d'%k,(x+r*sin(a),-.137,1.79+r*cos(a)),
                (.014 if k%5==0 else .006,.004,length),ink)
        t.rotation_euler.y=a
    a=radians(48 if sign<0 else -62)
    v=[(u,-.143,w) for u,w in [(-.013,-.108),(.013,-.108),(.015,.025),(.003,.302),(-.003,.302),(-.015,.025)]]
    ob=mesh('Needle_'+side,v,[tuple(range(6))],ink)
    ob.location=cx
    ob.rotation_euler.y=a
    for d in (-1,1):
        tube('Dial post '+side,-.144,-.131,.014,steel,axis='Y',loc=(x+d*.109,0,1.648),n=24,edge=.001)
    # Calibration arc on the lower sector.
    tube('Dial • lower ring '+side,-.143,-.136,.213,steel,.204,axis='Y',loc=cx,n=32,span=(pi-.49,pi+.49),edge=0)
for sign,side in [(-1,'L'),(1,'R')]:gauge(sign,side)

# Machined piston assemblies. Positive and negative sides share the same profile.
for sign,side in [(-1,'L'),(1,'R')]:
    group='left' if sign<0 else 'right'
    root=link('Carriage_'+side,g='rig')
    root.empty_display_size=.13
    driver(root,'location',0,f'-{B2}-(1-s)*{L}' if sign<0 else f'{B2}+s*{H}')
    def shaft(name,a,b,r,mat,r0=0,**kw):
        return tube(name+'_'+side,a*sign,b*sign,r,mat,r0,**kw)
    shaft('Rod',.49,4.77,.174,chrome,edge=.012)
    shaft('Piston',0,.524,.849,plunger,edge=.013)
    shaft('Pressure face',0,.074,.943,steel,.82,edge=.009)
    shaft('Piston skirt A',.075,.124,.936,nickel,.82,edge=.006)
    shaft('Seal groove A',.124,.196,.878,rubber,.84,edge=.003)
    shaft('Sealing ring A',.127,.193,.950,rubber,.871,edge=.012)
    shaft('Piston land',.196,.34,.934,plunger,.819,edge=.009)
    shaft('Axial line',.238,.251,.936,steel,.91,edge=.002)
    shaft('Axial line',.273,.286,.936,steel,.91,edge=.002)
    shaft('Seal groove B',.34,.412,.878,rubber,.84,edge=.003)
    shaft('Sealing ring B',.343,.409,.950,rubber,.871,edge=.012)
    shaft('Piston skirt B',.412,.513,.93,steel,.817,edge=.012)
    shaft('Boss',.521,.587,.57,steel,edge=.018)
    shaft('Boss step',.585,.64,.375,carbon,edge=.015)
    shaft('Rod locknut',.638,.761,.282,nickel,n=6,edge=.014)
    shaft('Rod band',.761,.804,.21,carbon,edge=.007)
    shaft('Rod seat',.805,.841,.189,nickel,edge=.004)
    parent_group(group,root)

# End caps and gland rings occlude the translated shafts in the front layer.
group='front'
for sign,side in [(-1,'L'),(1,'R')]:
    def cap(name,a,b,r,mat,r0=0,**kw):
        return tube(name+'_'+side,sign*a,sign*b,r,mat,r0,**kw)
    cap('Head seal',3.935,3.998,1.307,carbon,.95,edge=.009)
    cap('End flange',3.998,4.182,1.344,nickel,.394,edge=.018)
    cap('Recess step',4.15,4.182,.394,steel,.19,edge=.004)
    cap('End face',4.182,4.225,1.04,steel,.19,edge=.012)
    cap('Packing nut',4.225,4.31,.48,carbon,.178,edge=.015)
    cap('Rod guide',4.31,4.396,.34,nickel,.178,edge=.011)
    cap('Dust wiper',4.396,4.436,.245,rubber,.175,edge=.005)
    cap('Retainer',3.881,3.935,1.297,enamel,1.28,span=back,edge=.006)
    for j in range(12):
        phi=j*pi/6
        loc=(0,1.183*cos(phi),1.183*sin(phi))
        cap('Bolt washer',4.18,4.209,.116,carbon,loc=loc,n=32,edge=.004)
        cap('Bolt M8',4.209,4.292,.093,nickel,loc=loc,n=6,edge=.006)
        cap('Bolt core',4.292,4.312,.054,steel,loc=loc,n=24,edge=.003)
    for j in range(8):
        phi=(j+.5)*pi/4
        loc=(0,.815*cos(phi),.815*sin(phi))
        cap('Clamp stud',4.22,4.302,.085,steel,loc=loc,n=6,edge=.005)

group='cover'
barrel_half(front,'.Lift')
for sign in (-1,1):
    for x in (3.86,3.70,.38):
        tube('Jacket band',sign*x,sign*(x+.059),1.299,nickel,1.265,span=front,edge=.005)
lift=link('Radial shell lift',g='rig')
lift.empty_display_size=.07
parent_group('cover',lift)
for fr,loc in [(1,(0,0,0)),(17,(0,0,0)),(38,(0,-1.22,0)),(87,(0,-1.22,3.79)),(97,(0,-1.22,4.2))]:
    lift.location=loc
    kf(lift,'location',fr)

# Markers travel on the centre lines of real holes. There is no constitutive
# energy or temperature model in this drawing.
group='gas'
def witness(i):
    B.ops.mesh.primitive_uv_sphere_add(segments=24,ring_count=14,radius=.026)
    w=B.context.object
    w.name='Witness %02d'%i
    for c in list(w.users_collection):c.objects.unlink(w)
    parts[group].objects.link(w)
    w.data.materials.append(marker)
    for p in w.data.polygons:p.use_smooth=True
    return w
N=19
for i in range(N):
    ob=witness(i)
    t=(i+.5)/N
    d=.013
    a,b=t-d,t+d
    ob.location.z=.16*(2,-4,3,-1,1,4,-3,2,-2,0,3,-4,2,-1,4,-3,1,-2,3)[i]
    ob.hide_render=False
    ob.hide_viewport=False
    for f,hidden in [(266,False),(267,True)]:
        ob.hide_render=ob.hide_viewport=hidden
        kf(ob,'hide_viewport',f)
        kf(ob,'hide_render',f)
    driver(ob,'location',0,
           f'-{B2}+(s-{a})*{L} if s<{a} else {B2}+(s-{b})*{H} if s>{b} else (s-{t})*{B2/d}')
for i,(z,t) in enumerate([(.32,296),(-.16,311),(.0,325),(-.32,338),(.16,348)]):
    w=witness(N+i)
    w.name='Macro • tracer %02d'%i
    w.location.z=z
    for f,hidden in [(266,True),(267,False)]:
        w.hide_render=w.hide_viewport=hidden
        kf(w,'hide_viewport',f)
        kf(w,'hide_render',f)
    for f,x in [(267,max(-1.18,(267-t)*.019)),(t,0),(363,min(1.36,(363-t)*.019))]:
        w.location.x=x
        kf(w,'location',f,0)
# The macro camera is a second view, showing the same machined ceramic.
# Independent moving marks are composited in SVG over the registered export.
group='studio'
def camera(name,size,z,angle):
    data=B.data.cameras.new(name)
    data.type='ORTHO'
    data.ortho_scale=size
    data.lens=85
    ob=link(name,data)
    ob.location=(0,-14*cos(angle),z+14*sin(angle))
    ob.rotation_euler=(pi/2-angle,0,0)
    return ob
cam=camera('Camera_Ortho',12,.36/cos(theta),theta)
macro=camera('Camera_Macro',1.2,0,0)
for fr,size in ((267,2.25),(351,1.2),(363,1.2)):
    macro.data.ortho_scale=size
    kf(macro.data,'ortho_scale',fr)
# Optional inspection angle, kept off the production timeline.
inspect=camera('Camera_Inspect',2.62,0,0)
inspect.location=(-2.53,-4.52,1.08)
inspect.rotation_euler=(Vector((0,.28,0))-inspect.location).to_track_quat('-Z','Y').to_euler()
scene.camera=cam
for name,frame,camera_obj in [
        ('A | Lift-off',1,cam),('B | Start',98,cam),('B | Half',182,None),
        ('B | End',266,None),('C | Axial section',267,macro)]:
    mark=scene.timeline_markers.new(name,frame=frame)
    if camera_obj:mark.camera=camera_obj

def area(name,xyz,power,size,dep,point=(0,0,0)):
    data=B.data.lights.new(name,'AREA')
    data.energy=power
    data.shape='RECTANGLE'
    data.size=size
    data.size_y=dep
    ob=link(name,data)
    ob.location=xyz
    ob.rotation_euler=(Vector(point)-Vector(xyz)).to_track_quat('-Z','Y').to_euler()
area('Key • high strip',(-2.1,-4.8,5.7),510,10.0,2.4)
area('Fill • softbox',(3.6,-6.5,1.1),210,6.1,3.4)
area('Edge • return',(2,2.9,4.9),345,8.4,1.7)
area('Low strip',(0,-4.3,-3.7),100,9.0,1.0)
scene.render.resolution_x=2400
scene.render.resolution_y=800
scene.render.filepath='//frames/JT-'
scene.frame_set(182)
for ob in B.context.selected_objects:ob.select_set(False)
B.context.view_layer.objects.active=controller
controller.select_set(True)
for screen in B.data.screens:
    for a in screen.areas:
        for space in a.spaces:
            if space.type=='FILE_BROWSER' and space.params is not None:
                # Factory Shading workspace defaults to the home folder.
                # Overwrite the fixed-size path buffer before setting a relative path.
                space.params.directory=b'//'+b'./'*128
                space.params.directory=b'//'
                space.params.filename=''
        if a.type=='VIEW_3D':
            a.spaces.active.region_3d.view_perspective='CAMERA'
            a.spaces.active.overlay.show_overlays=False
            a.spaces.active.shading.color_type='MATERIAL'
            a.spaces.active.shading.show_cavity=True
            a.spaces.active.shading.cavity_type='BOTH'
            a.spaces.active.shading.show_shadows=True

for action in B.data.actions:
    for layer in action.layers:
        for strip in layer.strips:
            for channelbag in strip.channelbags:
                for fc in channelbag.fcurves:
                    for key in fc.keyframe_points:key.interpolation='CONSTANT' if fc.data_path.startswith('hide_') else 'LINEAR'
# Check the frame-level motion, including the end stops.
for frame in range(98,267):
    scene.frame_set(frame)
    frac=(frame-98)/168
    p=B.data.objects['Carriage_L'].location.x
    q=B.data.objects['Carriage_R'].location.x
    assert abs(p-(-B2-(1-frac)*L))<1.e-5 and abs(q-(B2+frac*H))<1.e-5,(frame,frac,controller["s"],p,q)
    assert p<=-B2+1.e-5 and q>=B2-1.e-5
    for ob in parts['gas'].objects:
        if ob.name.startswith('Macro'):continue
        assert p+.026-1.e-5<=ob.location.x<=q-.026+1.e-5
    if frame in (98,182,266):print('s',frac,'xL',p,'xR',q,flush=True)
scene.frame_set(182)

# Verify through-holes against evaluated geometry, not just cutter parameters.
dg=B.context.evaluated_depsgraph_get()
finished_plug=plug.evaluated_get(dg)
for y,z in hole_centres:
    hit,point,normal,index=finished_plug.ray_cast((-.4,y+.006,z),(1,0,0),distance=.8)
    assert not hit,('Occluded channel',y,z,point)
for k in range(-4,5):
    hit,point,normal,index=finished_plug.ray_cast((-.4,.006,k*.16+.026),(1,0,0),distance=.8)
    assert not hit,('Witness clearance',k,point)
print('Verified',len(hole_centres),'through-holes and 9 exposed marker tracks',flush=True)

def render(name,frame,layers,size,quality):
    scene.frame_set(frame)
    if name=='inspect':
        for marked in scene.timeline_markers:marked.camera=None
        scene.camera=inspect
    scene.render.resolution_x,scene.render.resolution_y=size
    scene.cycles.samples=quality
    for key,c in parts.items():
        if key=='gas':continue
        if key in ('studio','rig'): continue
        for ob in c.objects:ob.hide_render=key not in layers
    scene.render.filepath=str(assets/(name+'.png'))
    print('Render',name,size,'layers',layers,flush=True)
    # Keyframed visibility must survive scene re-evaluation for the web exports.
    parts['gas'].hide_render='gas' not in layers
    B.ops.render.render(write_still=True)
ALL=['base','plug','left','right','front']
if opt.inspect_only:
    render('inspect',182,ALL+['gas'],(1200,1200),opt.samples)
elif opt.preview:
    for fr in (98,182,266):render('check_%03d'%fr,fr,ALL+['gas'],(1200,400),8)
    render('check_cover',1,ALL+['cover'],(1200,400),8)
    render('check_macro',363,ALL,(600,600),10)
else:
    B.ops.wm.save_as_mainfile(filepath=str(target),compress=True)
    if not opt.save_only:
        size=(2400,800)
        # Neither piston is cut off in its source image. The web viewport clips
        # the rods only after translating the entire rigid group.
        for name,fr,layers in [
             ('base',182,['base','plug']),('left',266,['left']),('right',98,['right']),
             ('front',182,['front']),('cover',1,['cover'])]:
            render(name,fr,layers,size,opt.samples)
        render('macro',363,ALL,(1200,1200),opt.samples)
        render('still',182,ALL,(1800,600),opt.samples)
        render('inspect',182,ALL+['gas'],(1200,1200),opt.samples)
