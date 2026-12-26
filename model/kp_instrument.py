
bed(9.563,-2.048,.272,3.021)
group=collection('02 • Relative velocity chamber')
cx=-2.357;cy=.125
box('Vacuum skid',(cx,-1.753,-.081),(2.368,.592,1.53),'Steel',.088)
for j in range(2):
 x=cx+(1 if j else -1)*1.922
 ring('Beam source',(x,cy,-.181),.439,.618,'Iron','x')
 for l in range(6):ring('Fins',(x+.078*(l-2.5),cy,-.181),.511,.034,'Brushed','x')
for r,z,w,mat,hole in [(1.832,-.259,.994,'Steel',0),(1.736,.206,.201,'Chrome',1.574),(1.573,.231,.102,'Black',0),(1.284,.289,.029,'Ink',1.248),(.943,.292,.021,'Iron',.922),(.61,.292,.02,'Iron',.587)]:
 ring('Chamber',(cx,cy,z),r,w,mat,inner=hole,n=144)
for j in range(24):
 a=pi*j/12
 screw(cx+1.654*cos(a),cy+1.654*sin(a),.31,r=.054)
for j in range(7):
 a=pi*j/6
 text(str(j*30),(cx+1.46*cos(a),cy+1.46*sin(a),.31),.154,'Ivory')
for j in range(35):
 a=pi*(j+1)/36
 o=box('Division',(cx+1.214*cos(a),cy+1.214*sin(a),.321),(.019,.133 if j%6==5 else .068,.032),'Ivory',.004)
 o.rotation_euler.y=pi/2-a
plate('C M',(cx,cy-.98,.323),1.04,.218)
text('A',(cx-.947,cy-.37,.309),.164,'Signal')
text('BC',(cx+.942,cy-.37,.309),.164,'Ivory')
for sg in [-1,1]:
 x=cx+sg*.862
 ring('Pump',(x,-1.513,.139),.334,.693,'Iron')
 ring('Pump flange',(x,-1.513,.516),.267,.128,'Chrome')
 for j in range(4):box('Vent',(x,-1.648+j*.089,.589),(.314,.054,.031),'Black',.009)
pivots['probe']=(cx,cy,.51)
ring('Reticle',(cx,cy,.462),.217,.131,'Chrome',inner=.153,g='probe')
box('Arm',(cx+.599,cy,.496),(.853,.138,.069),'Brushed',.017,'probe')
box('Line of sight',(cx+.617,cy,.542),(.919,.031,.031),'Signal',.004,'probe')
for x,r,d,mat in [(.789,.157,.098,'Iron'),(.912,.136,.169,'Steel'),(1.041,.152,.085,'Chrome'),(1.119,.092,.078,'Signal')]:
 ring('Detector',(cx+x,cy,.498),r,d,mat,'x',g='probe')
group=collection('03 • Angular intensity recorder')
bank(2.411,-.039,4.398,4.018,1.043)
box('Screen frame',(2.411,.524,.548),(4.143,2.762,.179),'Brushed',.067)
box('Screen',(2.411,.524,.647),(3.994,2.628,.05),'Black',.062)
for j in range(7):
 x=.976+3.16*j/6
 box('Angular graticule',(x,.536,.687),(.012,2.199,.014),'Steel',.001)
 text(str(j*30),(x,-.713,.693),.143,'Ivory')
for j in range(5):
 y=-.555+2.182*j/4
 box('Intensity graticule',(2.557,y,.687),(3.195,.012,.013),'Steel',.001)
 text(format(j/4,'g'),(.709,y,.69),.131,'Ivory')
cursor('moveXscan',.976,.536,.82,.021,2.278,'Ivory')
cursor('moveYsignal',2.557,-.555,.823,3.334,.022,'Ivory')
plate('CM   /   deg',(2.446,-1.348,.596),1.275,.292)
for j in range(3):box('Slot',(2.446,-1.602-j*.091,.579),(1.037,.041,.044),'Ink',.007)
ctrl(1.04,-1.455,'wheel',.443,.678)
ctrl(3.826,-1.464,'selector',.332,.678)

