"""§8.6. H2+ fixed-exponent 1s LCAO, coaxial scan of signed amplitudes"""
row=next(a for a in json.loads((root/'model/series.json').read_text()) if a[0]==code)
_,topic,name,title,en,sub,LL,RR,*extra=row
frames=json.loads((root/('artifacts/bench/'+code+'.json')).read_text())
right_cell=False
ranges={}
lib=(root/'model/heat_rigs.py').read_text()
exec(lib[lib.index('def barrel('):lib.index('def cell(')])
# Both surfaces have the same metric. For a fixed x on the internuclear
# axis the signed orbital is monotone in cylindrical radius on each lobe.
X=-1.483
top=1.29
bottom=-.798
scale=.54
bed(9.257,-1.969,.493,2.793)
group=collection('02 • Coaxial molecular orbital stage')
for sign in [-1,1]:
 x=X+sign*2.523
 barrel('Vertical support',x,-1.969,2.433,.065,'Chrome',-.795)
 for y in [-1.795,2.321]:
  barrel('Bridge shoe',x,y-.106,y+.084,.118,'Steel',-.795,n=8)
  ring('Slideway support',(x,y,.186),.067,2.064,'Brushed','z')
  screw(x,y,1.246,r=.055)
 for y in [top,bottom]:
  ring('Spindle bearing',(x,y,-.371),.128,1.06,'Steel')
  screw(x,y,.173,r=.071)
  if sign<0:plate('+' if y>0 else '-',(x,y+.264,.131),.439,.254)
for y in [top,bottom]:ring('Axial line',(X,y,0),.019,5.019,'Brushed','x')
for y in [2.321,-1.795]:
 ring('Slideway',(X,y,1.189),.027,5.141,'Chrome','x')
 ring('Guide bushing',(X-2.16,y,1.189),.069,.174,'Iron','x',.028,'moveXslice')
 ring('Lock',(X-2.16,y,1.258),.042,.028,'Signal',g='moveXslice')
pivots['moveXslice']=(X-2.16,.194,1.266)
box('Optical index',pivots['moveXslice'],(.017,4.249,.024),'Iron',.004,'moveXslice')
box('Read hairline',(X-2.16,-1.893,1.293),(.029,.435,.02),'Signal',.004,'moveXslice')
for i in range(81):
 x=X+scale*(i/10-4)
 h=.12 if i%10==0 else .081 if i%5==0 else .043
 box('Scan pitch',(x,-1.859-h*.5,1.232),(.011,h,.009),'Ink',.001)
 if i%10==0:text(str(i//10-4),(x,-2.087,1.423),.136,'Porcelain')
text('x / a0',(X-2.549,-2.106,1.428),.131,'Porcelain')
box('Tick backing',(X,-1.91,1.216),(4.448,.142,.021),'Ivory',.004)
group=collection('03 • Fixed-isovalue H2+ orbital pairs')
cut=.094
for idx,R in enumerate([1,2.02,4]):
 key='curvePair'+str(idx)
 pivots[key]=(X,.25,0)
 S=math.exp(-R)*(1+R+R**2/3)
 for parity,y in [(1,top),(-1,bottom)]:
  def amplitude(x,r):
   a=math.exp(-math.hypot(x+R/2,r));b=math.exp(-math.hypot(x-R/2,r))
   return (a+parity*b)/sqrt(2*pi*(1+parity*S))
  def boundary(lo,hi):
   for j in range(48):
    mid=(lo+hi)/2
    if abs(amplitude(mid,0))<cut:lo=mid
    else:hi=mid
   return (lo+hi)*.5
  for sign in [-1,1]:
   # Project the nuclei forward onto the readout plane.
   x=X+sign*R*scale/2
   ring('Registration',(x,y,1.079),.089,.035,'Porcelain',g=key)
   ring('Nucleus projection',(x,y,1.102),.062,.029,'Ink',g=key)
   screw(x,y,1.126,key,.031)
  far=boundary(6,R/2)
  near=boundary(0,R/2) if parity==-1 else -far
  for side in ([1] if parity==1 else [-1,1]):
   nu=96 if parity==1 else 60
   nv=52
   v=[];faces=[]
   for i in range(nu+1):
    x=side*(near+(far-near)*(1-cos(pi*i/nu))*.5)
    lo=0;hi=6
    for j in range(38):
     r=(lo+hi)*.5
     if abs(amplitude(x,r))>cut:lo=r
     else:hi=r
    if i==0 or i==nu:r=0
    assert abs(abs(amplitude(x,r))-cut)<1e-7 and r*scale<1.03
    for j in range(nv):
     a=2*pi*j/nv
     v.append(P(x,r*cos(a),r*sin(a))*scale)
     if i:
      j1=i*nv+j;j2=i*nv+(j+1)%nv
      faces.append((j1-nv,j2-nv,j2,j1))
   ob=mesh('LCAO contour',v,faces,'Signal' if parity==1 or side<0 else 'Brushed',(X,y,0),0,key,range(len(faces)))
   geo=bmesh.new();geo.from_mesh(ob.data);bmesh.ops.recalc_face_normals(geo,faces=geo.faces[:])
   assert all(e.is_manifold for e in geo.edges)
   geo.to_mesh(ob.data);geo.free()
group=collection('04 • Bipolar comparison gauges')
bank(2.931,.139,2.913,4.216,1.599)
box('Indicator surround',(2.922,.706,.858),(2.622,2.846,.091),'Black',.053)
box('Graduated panel',(2.922,.706,.926),(2.485,2.746,.061),'Porcelain',.027)
for x,key,sgn in [(2.267,'moveYadd',-1),(3.567,'moveYsub',1)]:
 pivots[key]=(x,.684,1.049)
 plate('PSI +' if sgn<0 else 'PSI -',(x,1.984,.978),.662,.151)
 box('Indicator bed',(x,.684,.974),(.113,2.34,.031),'Steel',.006)
 box('Level marker',(x-sgn*.022,.684,1.056),(.394,.029,.026),'Signal',.005,key)
 for i in range(41):
  y=.684+1.442*(i-20)/25
  w=.155 if i%5==0 else .067
  box('Signed amplitude',(x+sgn*(.092+w/2),y,.971),(w,.012,.008),'Ink',.001)
  if i%5==0:text(format((i-20)/25,'.1f'),(x+sgn*.393,y,.978),.129,'Ink')
ctrl(2.275,-1.316,'wheel',.408,.957)
ctrl(3.602,-1.39,'selector',.293,.971)
