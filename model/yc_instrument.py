
bed(9.167,-2.182,.301,2.628)
group=collection('02 • Single layer specimen and indexed sites')
X=-2.072
Y=.156
for sign in [-1,1]:
 bank(X+sign*.955,-1.857,.674,.646,1.554)
 ring('Cradle pin',(X+sign*.955,-1.712,.781),.113,.078,'Chrome')
 screw(X+sign*.955,-1.712,.84,r=.067)
for r,z,d,bore,mat in [(2.113,-.203,1.159,0,'Iron'),(2.167,.37,.196,1.871,'Chrome'),(2.087,.531,.279,1.809,'Steel'),(1.848,.678,.093,0,'Black'),(1.811,.722,.065,0,'Bore')]:
 ring('Adsorption column',(X,Y,z),r,d,mat,inner=bore,n=128)
for j in range(20):
 a=2*pi*j/20
 ring('Lock',(X+1.963*cos(a),Y+1.963*sin(a),.688),.086,.072,'Chrome',n=6)
 screw(X+1.963*cos(a),Y+1.963*sin(a),.731,r=.046)
for j in range(80):
 a=j*pi*(3-sqrt(5))
 r=1.71*sqrt((j+.5)/80)
 x=X+r*cos(a);y=Y+r*sin(a)
 ring('Site',(x,y,.752),.131,.048,'Brushed',inner=.092,n=24)
 ring('Unoccupied seat',(x,y,.763),.093,.016,'Ink',n=20)
ring('Feed',(.153,.156,-.352),.119,.557,'Chrome','x')
ring('Throttle',(.216,.156,-.352),.211,.175,'Steel','x',n=8)
group=collection('03 • Pressure regulation and fractional coverage')
bank(2.373,-.131,3.891,4.109,1.334)
box('Linear gauge',(.998,-.07,.729),(.792,3.866,.081),'Iron',.025)
box('Pressure scale',(.998,-.071,.823),(.713,3.771,.116),'Ivory',.025)
ticks(.699,-1.732,.895,3.168,50,.176,True)
for j in range(11):
 text(str(j*10),(1.087,-1.732+j*.3168,.896),.151,'Ink')
text('kPa',(1.007,1.654,.893),.166,'Ink')
cursor('moveYpressure',.772,-1.732,.949,.284,.043)
ranges[code]=((0,100),(0,1))
dial(1,2.849,.696,1.085,'square',.94)
box('Affinity panel',(2.873,-.687,.745),(2.418,.516,.079),'Black',.029)
for j,label in enumerate(['b','b / 2','2 b']):text(label,(2.054+.81*j,-.606,.797),.173,'Porcelain')
cursor('moveXconstant',2.054,-.835,.837,.389,.049)
ctrl(2.192,-1.568,'wheel',.404,.863)
ctrl(3.521,-1.607,'selector',.319,.856)

