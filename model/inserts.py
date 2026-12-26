"""Additional teaching specimens, assembled in separate native inspection groups."""
def specimens(kind,box,ring,plate,mesh,P):
 from math import pi,sin,cos
 if kind=='engine':
  for s,tag,label in [(-1,'Brushed','A   /   01'),(1,'Steel','B   /   02')]:
   box('Thermal specimen',(1.85*s,0,-.93),(3.7,2.88,.26),tag,.085,'heat')
   for y in [-1.33,1.33]:
    box('Cut edge',(1.85*s,y,-.39),(3.7,.22,1.05),tag,.047,'heat')
   box('Back',(3.61*s,0,-.39),(.18,2.61,1.05),tag,.047,'heat')
   plate(label,(1.85*s,-1.44,.21),1.22,.34,'heat')
  box('Contact plane',(0,0,-.19),(.05,2.68,1.33),'Bronze',.009,'heat')
 if kind!='flow':return
 ring('Fixed section',(0,0,0),1.114,.052,'Signal','x',1.067,'sample',90)
 ring('Section glass',(0,0,0),.913,.014,'Glass','x',0,'sample',80)
 for tag,profile in [
    ('nozzle',[(-3.9,.94),(-2.92,.94),(-2.35,.91),(-1.74,.803),(-1.32,.70),(.2,.37),(.6,.33),(1.03,.32),(2.08,.32)]),
    ('valve',[(-3.8,.74),(-1.52,.74),(-.95,.70),(-.53,.64),(-.32,.54),(-.20,.42),(.20,.42),(.32,.54),(.53,.64),(.95,.70),(1.52,.74),(3.8,.74)])]:
  t=.175
  path=profile+[(x,r+t) for x,r in profile[::-1]]
  verts=[];faces=[];sm=[];N=80
  for x,r in path:
   for j in range(N+1):
    a=pi+pi*j/N
    verts.append(P(x,r*cos(a),r*sin(a)))
  for i in range(len(path)):
   b=i*(N+1);e=((i+1)%len(path))*(N+1)
   for j in range(N):
    sm.append(len(faces))
    faces.append((b+j,e+j,e+j+1,b+j+1))
  for j in [0,N]:
   for i in range(len(profile)-1):
    a=j+i*(N+1);b=j+(len(path)-1-i)*(N+1)
    f=(a,a+N+1,b-N-1,b)
    faces.append(f if j==0 else f[::-1])
  mesh('Convergent duct' if tag=='nozzle' else 'Valve body',verts,faces,'Liner',(0,0,0),.018,tag,sm)
  for x,r in [profile[0],profile[-1]]:
   ring('Spool flange',(x,0,0),r+.41,.21,'Iron','x',r,tag,80,.034)
   ring('Flow datum',(x,0,0),r+.425,.042,'Signal','x',r+.381,tag,80)
   for j in range(12):
    a=j*pi/6
    ring('Seat stud',(x,(r+.28)*cos(a),(r+.28)*sin(a)),.055,.285,'Chrome','x',0,tag,6)
  if tag=='valve':
   for x in (-.23,.23):
    ring('Seat',(x,0,0),.47,.054,'Bronze','x',.336,tag,56,.008,pi).rotation_euler.x=pi
   ring('Throttle disc',(0,0,0),.35,.103,'Iron','x',0,tag,64,.021).rotation_euler.y=-.54
   for r,y,h,mat in [(.095,.89,1.66,'Chrome'),(.244,.72,.28,'Bronze'),(.16,1.12,.65,'Steel'),(.568,1.69,.125,'Signal'),(.34,1.56,.144,'Iron')]:
    ring('Adjuster',(0,y,0),r,h,mat,'y',0,tag)
   for y in [-1,1]:box('Body flange',(0,y*.69,-.04),(.93,.13,.30),'Brushed',.03,tag)

