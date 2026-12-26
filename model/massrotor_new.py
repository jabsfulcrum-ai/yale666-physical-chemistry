"""§8.4. Rigid two-body rotor with moving balance point"""
row=next(a for a in json.loads((root/'model/series.json').read_text()) if a[0]==code)
_,topic,name,title,en,sub,LL,RR,*extra=row
frames=json.loads((root/('artifacts/bench/'+code+'.json')).read_text())
right_cell=False
ranges={}
lib=(root/'model/heat_rigs.py').read_text()
exec(lib[lib.index('def barrel('):lib.index('def cell(')])
bed(9.158,-2.126,.316,2.642)
group=collection('02 • Azimuth scale and spindle')
X=-1.654
Y=.163
for rr,z,d,ri,m in [(2.341,-.184,.867,0,'Iron'),(2.371,.193,.145,2.18,'Chrome'),(2.253,.262,.117,0,'Steel'),(2.186,.318,.075,0,'Black'),(2.128,.356,.051,0,'Porcelain'),(1.796,.389,.023,0,'Ivory')]:
 ring('Turntable',(X,Y,z),rr,d,m,inner=ri,n=160)
for j in range(180):
 a=j*pi/90
 h=.138 if j%15==0 else .089 if j%5==0 else .051
 r=2.079-h/2
 ob=box('Angular graduation',(X+r*cos(a),Y+r*sin(a),.403),(h,.014,.008),'Ink',.001)
 ob.rotation_euler.y=-a
 if j%15==0:
  text(str(j*2),(X+1.825*cos(a),Y+1.825*sin(a),.412),.15,'Ink')
  screw(X+2.215*cos(a),Y+2.215*sin(a),.344,r=.051)
for j in range(12):
 a=j*pi/6
 ob=box('Spoke',(X+.863*cos(a),Y+.863*sin(a),.405),(1.584,.012,.009),'Brushed',.001)
 ob.rotation_euler.y=-a
for i in range(1,4):ring('Distance circle',(X,Y,.405),.45*i,.008,'Brushed',inner=.45*i-.009,n=120,edge=.001)
for sg in [-1,1]:bank(X+sg*.974,-1.953,.604,.348,1.423)
ring('Spindle',(X,Y,.711),.098,.697,'Chrome')
ring('Bearing',(X,Y,.563),.259,.247,'Iron')
ring('Trim',(X,Y,.671),.189,.101,'Chrome')
ring('Locking nut',(X,Y,1.064),.121,.131,'Black',n=6)
screw(X,Y,1.145,r=.071)
group=collection('03 • Rigid beam and two point masses')
arm='planarBeam'
D=2.249
pivots[arm]=(X,Y,.873)
box('Massless rod',(X,Y,.873),(D,.115,.073),'Steel',.021,arm)
box('Distance tape',(X,Y,.916),(D,.084,.015),'Ivory',.006,arm)
for i in range(41):
 box('Beam graduation',(X+D*(i/40-.5),Y,.932),(.012,.079 if i%4==0 else .042,.008),'Ink',.001,arm)
for key,mat in [('planarSilver','Brushed'),('planarCopper','Signal')]:
 pivots[key]=(X,Y,.873)
 geo=bmesh.new();bmesh.ops.create_uvsphere(geo,u_segments=72,v_segments=48,radius=.181)
 data=B.data.meshes.new('Mass');geo.to_mesh(data);geo.free()
 obj=place('Point mass',data,mat,key);obj.location=P(X,Y,.873)
 for poly in data.polygons:poly.use_smooth=True
 ring('Weight trim',(X,Y,.873),.187,.024,'Chrome',inner=.175,g=key,n=80,edge=.003)
# The orange tip indicates the orientation of the line from 1 to 2.
pivots['angleGuide']=(X,Y,.488)
box('Read hairline',(X+1.058,Y,.488),(1.981,.022,.017),'Signal',.004,'angleGuide')
group=collection('04 • Intrinsic coordinate / centre-of-mass indication')
x=2.315
bank(x,-.108,3.053,4.031,1.519)
box('Beam scale frame',(x,1.311,.823),(2.83,.974,.094),'Iron',.051)
box('Ruler',(x,1.363,.897),(2.637,.612,.065),'Porcelain',.021)
for j in range(51):
 xx=1.152+2.326*j/50
 h=.125 if j%5==0 else .063
 box('Fractional tick',(xx,1.079+h/2,.936),(.011,h,.008),'Ink',.001)
 if j%10==0:text(format(j/50,'.1g'),(xx,1.313,.942),.145,'Ink')
text('d = 1',(x,1.543,.945),.156,'Ink')
ring('Left end',(1.152,1.542,.957),.081,.069,'Brushed')
ring('Right end',(3.478,1.542,.957),.081,.069,'Signal')
ring('Travel rail',(x,.956,.91),.037,2.608,'Chrome','x')
pivots['moveXbalance']=(1.152,.956,.91)
box('Balance',(1.152,1.043,.977),(.047,.236,.031),'Signal',.005,'moveXbalance')
ring('Guide shoe',(1.152,.956,.91),.067,.151,'Steel','x',.038,'moveXbalance')
for j in range(2):
 y=.603-.422*j
 box('Distance lamps',(x,y,.902),(2.503,.196,.059),'Iron',.019)
 text('r'+str(j+1),(.969,y,.869),.119,'Ivory')
box('Mass register',(x,-.444,.816),(2.568,.629,.062),'Black',.031)
for j in range(3):
 text('1 / '+str(2**j),(1.751+.564*j,-.348,.861),.156,'Porcelain')
pivots['moveXmass']=(1.751,-.577,.884)
box('Register',pivots['moveXmass'],(.346,.056,.033),'Signal',.008,'moveXmass')
ctrl(x-.718,-1.413,'wheel',.434,.907)
ctrl(x+.684,-1.493,'selector',.316,.912)
