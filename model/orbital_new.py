"""§8.5. Analytic hydrogen orbital isosurfaces and radial scanner"""
row=next(a for a in json.loads((root/'model/series.json').read_text()) if a[0]==code)
_,topic,name,title,en,sub,LL,RR,*extra=row
frames=json.loads((root/('artifacts/bench/'+code+'.json')).read_text())
right_cell=False
ranges={}
lib=(root/'model/heat_rigs.py').read_text()
exec(lib[lib.index('def barrel('):lib.index('def cell(')])
bed(9.183,-2.086,.354,3.049)
group=collection('02 • Orthogonal reference axes / sample carrier')
X=-2.336
Y=.343
for i in [-1,1]:
 x=X+i*1.852
 barrel('Column',x,-2.086,2.108,.083,'Chrome')
 for y in [-1.939,1.973]:
  barrel('Clamp',x,y-.134,y+.134,.148,'Steel',n=8)
  ring('Lock',(x,y,.135),.071,.07,'Black',n=6)
  screw(x,y,.176,r=.04)
bank(X,-1.657,3.832,.852,1.924)
ring('Transom',(X,1.962,0),.064,3.657,'Steel','x')
ring('Hollow spindle',(X,Y,0),.024,3.698,'Steel','x')
ring('Z axis',(X,.347,0),.024,3.167,'Steel','y')
ring('Y axis',(X,Y,0),.024,2.746,'Steel','z')
ring('X index',(X+1.561,Y,0),.057,.106,'Signal','x')
ring('Z index',(X,1.81,0),.057,.108,'Signal','y')
plate('X',(X+1.619,Y-.184,.098),.382,.205)
plate('Z',(X+.256,1.79,.098),.382,.205)
for i,mat in enumerate(['Signal','Brushed']):
 x=X-1.48+i*2.965
 ring('Sign legend',(x,-1.665,1.036),.15,.124,mat)
 text(['+','-'][i],(x,-1.665,1.102),.241,'Black')
group=collection('03 • Real orbital isosurfaces at 22 percent of absolute peak')
# r is in a0. A lobe's angular support shrinks to a point at the two
# intersections of the radial factor with the chosen contour value.
for l in range(3):
 key='curveOrbital'+str(l)
 pivots[key]=(X,Y,0)
 plate(['1s','2p z','3d xz'][l],(X,-1.66,1.033),1.719,.381,key)
 if l==0:
  geo=bmesh.new();bmesh.ops.create_uvsphere(geo,u_segments=88,v_segments=64,radius=1.013)
  data=B.data.meshes.new('1s');geo.to_mesh(data);geo.free()
  obj=place('1s',data,'Signal',key);obj.location=P(X,Y,0)
  for poly in data.polygons:poly.use_smooth=True
  continue
 n=l+1
 def amp(r):return (r/(n*l))**l*math.exp(l-r/n)
 def edge(a,b):
  for j in range(55):
   c=(a+b)/2
   if amp(c)>.22:b=c
   else:a=c
  return (a+b)/2
 lo,hi=edge(0,n*l),edge(50,n*l)
 for i in range(l*2):
  nv=64;nu=56;v=[];faces=[]
  positive=(i==0 if l==1 else i<2)
  for a in range(nu+1):
   r=lo+(hi-lo)*(1-cos(pi*a/nu))/2
   t=min(1,.22/amp(r))
   for b in range(nv):
    phi=2*pi*b/nv
    if l==1:
     x=cos(phi)*sqrt(1-t*t);y=(-1)**i*t;z=sin(phi)*sqrt(1-t*t)
     assert abs(y*amp(r)-(.22 if positive else -.22))<1e-7
    else:
     rho=sqrt((1-t)/(1+cos(phi)**2))
     p=(-1)**i*sqrt(1-rho*rho);q=rho*cos(phi)
     if not positive:p,q=q,p
     x=(p+q)/sqrt(2);y=(p-q)/sqrt(2);z=rho*sin(phi)
     assert abs(2*x*y*amp(r)-(.22 if positive else -.22))<1e-7
    v.append(P(x,y,z)*r*(1.375 if l==1 else 1.604)/hi)
    if a>0:
     j=a*nv+b;k=a*nv+(b+1)%nv
     faces.append((j-nv,k-nv,k,j))
  ob=mesh('Lobe',v,faces,'Signal' if positive else 'Brushed',(X,Y,0),0,key,range(len(faces)))
  geo=bmesh.new();geo.from_mesh(ob.data);bmesh.ops.recalc_face_normals(geo,faces=geo.faces[:])
  assert all(e.is_manifold for e in geo.edges)
  geo.to_mesh(ob.data);geo.free()
group=collection('04 • Radial scan / plotter and controls')
bank(1.977,-.019,4.637,4.134,1.329)
box('Bezel',(1.977,.561,.725),(4.392,2.803,.09),'Iron',.065)
box('Plotter',(1.977,.561,.791),(4.274,2.685,.052),'Porcelain',.018)
for i in range(19):
 x=.405+3.49*i/18
 box('Tick',(x,.578,.821),(.014 if not i else .006,1.998,.004),'Ink' if not i else 'Brushed',.001)
 if i%3==0:text(str(i),(x,-.703,.824),.139,'Ink')
for i in range(7):
 y=-.421+1.998*i/6
 box('Tick',(2.15,y,.821),(3.497,.014 if not i else .006,.004),'Ink' if not i else 'Brushed',.001)
 text(format(i/10,'.1f'),(.149,y,.827),.14,'Ink')
text('P(r) a0',(.627,1.802,.83),.157,'Ink')
text('r / a0',(3.597,1.802,.83),.157,'Ink')
pivots['moveXradius']=(.405,.578,.908)
box('Radius cursor',pivots['moveXradius'],(.014,2.134,.015),'Signal',.003,'moveXradius')
pivots['moveYdensity']=(2.15,-.421,.958)
box('Density cursor',pivots['moveYdensity'],(3.641,.013,.017),'Signal',.003,'moveYdensity')
for i in [-1,1]:
 ring('Scanner rail',(2.149,.578+i*1.067,.895),.022,3.774,'Chrome','x')
 ring('Guide',(.405,.578+i*1.067,.895),.047,.098,'Steel','x',.023,'moveXradius')
ctrl(1.045,-1.451,'wheel',.421,.851)
ctrl(3.078,-1.498,'selector',.334,.839)
plate('r',(1.932,-1.469,.702),.462,.24)
