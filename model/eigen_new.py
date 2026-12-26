"""§8.1. Amplitude quadrant, phase dial and independent Born readouts.
All coordinates on the left are coefficient magnitudes, not x/y in space.
One-shot annunciators and a separate expectation register."""
row=next(a for a in json.loads((root/'model/series.json').read_text()) if a[0]==code)
_,topic,name,title,en,sub,LL,RR,*extra=row
frames=json.loads((root/('artifacts/bench/'+code+'.json')).read_text())
right_cell=False
ranges={}
lib=(root/'model/heat_rigs.py').read_text()
exec(lib[lib.index('def barrel('):lib.index('def cell(')])
bed(9.076,-1.922,.388,2.384)
group=collection('02 • Basis quadrant / independent modulus projections')
X=-3.478
Y=-.438
L=2.394
bank(-2.287,-1.435,3.991,.984,1.402)
for rr,z,d,ri,m in [(2.882,-.009,1.096,0,'Iron'),(2.811,.542,.117,0,'Steel'),(2.768,.618,.091,0,'Porcelain'),(2.882,.591,.16,2.741,'Chrome'),(2.734,.658,.034,2.708,'Ink'),(2.413,.669,.019,2.39,'Black')]:
 ring('Quadrant',(X,Y,z),rr,d,m,inner=ri,n=120,span=pi/2)
box('Ordinate',(X-.278,Y+1.441,0),(.569,2.882,1.11),'Iron',.069)
box('Abscissa',(X+1.158,Y-.254,0),(3.45,.514,1.095),'Iron',.049)
box('Scale',(X-.196,Y+1.267,.608),(.411,2.513,.121),'Ivory',.016)
box('Scale',(X+1.266,Y-.199,.608),(2.524,.409,.121),'Ivory',.016)
for j in range(1,11):
 p=j*L/10
 z=.671
 h=math.sqrt(max(0,L*L-p*p))
 if j<10:
  box('Locus grid',(X+p,Y+h/2,z),(.01,h,.009),'Brushed',.001)
  box('Locus grid',(X+h/2,Y+p,z),(h,.01,.009),'Brushed',.001)
 for k in [0,1]:
  box('Graduation',(X+(-.048 if k else p),Y+(p if k else -.048),.676),(.117 if k else .017,.017 if k else .117,.012),'Ink',.001)
  if j%2==0:text(format(j/10,'.1g'),(X+(-.239 if k else p),Y+(p if k else -.244),.684),.124,'Ink')
for j in range(91):
 a=j*pi/180
 r=2.448
 ob=box('Angle scale',(X+r*cos(a),Y+r*sin(a),.68),(.114 if j%5==0 else .053,.019 if j%5==0 else .012,.014),'Ink',.002)
 ob.rotation_euler.y=-a
 if j%15==0 and 0<j<90:text(str(j),(X+2.594*cos(a),Y+2.594*sin(a),.689),.134,'Ink')
 if j%10==5:screw(X+2.809*cos(a),Y+2.809*sin(a),.686,r=.047)
plate('|c2|',(X-.236,2.222,.586),.513,.22)
plate('|c1|',(-.702,Y-.213,.585),.502,.218)
box('X axis',(X+L/2,Y,.698),(L,.022,.021),'Black',.004)
box('Y axis',(X,Y+L/2,.698),(.022,L,.021),'Black',.004)
key='angle'
pivots[key]=(X,Y,.852)
box('Normalized radius',(X+1.218,Y,.852),(2.567,.047,.043),'Signal',.009,key)
ring('Point marker',(X+L,Y,.883),.084,.042,'Iron',g=key)
ring('Hub',pivots[key],.146,.132,'Chrome',g=key)
screw(X,Y,.928,key,.067)
for k in [0,1]:
 key=['moveXamp','moveYamp'][k]
 p=(X-.115*k,Y-.115*(1-k),.773)
 pivots[key]=p
 box('Projection shoe',p,(.18 if k else .064,.064 if k else .18,.077),'Signal',.012,key)
ctrl(-3.572,-1.427,'wheel',.348,.831)
ctrl(-2.204,-1.538,'selector',.265,.826)
plate('PHASE',(-1.263,-1.449,.743),.803,.218)
group=collection('03 • Independent relative phase / coefficient 2')
x=-.207
y=-1.251
for rr,z,d,m in [(.681,.351,.859,'Iron'),(.636,.791,.139,'Chrome'),(.596,.851,.074,'Black'),(.549,.885,.041,'Porcelain')]:
 ring('Phase bezel',(x,y,z),rr,d,m,n=84)
for j,l in enumerate(['0','90','180']):
 a=j*pi/2
 text(l,(x+.392*cos(a),y+.391*sin(a),.919),.116,'Ink')
text('deg',(x,y-.331,.919),.116,'Ink')
for j in range(19):
 a=j*pi/18
 o=box('Phase mark',(x+.503*cos(a),y+.503*sin(a),.916),(.064,.012,.012),'Ink',.002)
 o.rotation_euler.y=-a
pivots['phase']=(x,y,.951)
box('Phase arrow',(x+.164,y,.951),(.318,.047,.047),'Signal',.006,'phase')
ring('Cap',(x,y,.977),.067,.056,'Chrome',g='phase')
group=collection('04 • Orthogonal outcomes and expectation')
bank(2.247,-.007,4.105,3.823,1.422)
for i in range(2):
 y=1.351-i*.856
 box('Probability desk',(2.247,y,.759),(3.85,.788,.096),'Iron',.037)
 box('Probability scale',(2.389,y+.112,.836),(2.863,.402,.062),'Porcelain',.017)
 for j in range(51):
  x=1.083+2.624*j/50
  h=.084 if j%10==0 else .051
  box('Probability tick',(x,y+.036+h*.5,.881),(.015 if j%5==0 else .009,h,.012),'Ink',.001)
  if j%10==0:text(format(j/50,'.1g'),(x,y+.218,.892),.126,'Ink')
 plate('P'+str(i+1),(.676,y+.101,.822),.486,.239)
 ring('Carriage rail',(2.395,y-.201,.856),.033,2.779,'Chrome','x')
 for sg in [-1,1]:ring('Stop',(2.395+sg*1.398,y-.201,.857),.059,.063,'Black','x')
 key='moveXp'+str(i+1)
 pivots[key]=(1.083,y-.201,.856)
 ring('Scale shoe',pivots[key],.063,.157,'Chrome','x',.034,key)
 box('Cursor',(1.083,y-.123,.933),(.039,.218,.035),'Signal',.006,key)
box('Single shot register',(2.233,-.349,.811),(3.651,.777,.135),'Black',.068)
plate('ONE',(.782,-.367,.909),.519,.211)
for i in range(2):
 x=1.426+1.611*i
 box('Lamp base',(x,-.306,.923),(.793,.184,.038),'Steel',.014)
 text('E = '+str([1,4][i]),(x,-.568,.924),.162,'Porcelain')
text('OR',(2.235,-.366,.937),.173,'Ivory')
box('Expectation frame',(2.386,-1.301,.793),(3.497,.863,.099),'Iron',.031)
box('Mean scale',(2.386,-1.201,.884),(3.368,.558,.089),'Ivory',.043)
text('<E>',(2.386,-1.037,.938),.143,'Ink')
for j in range(61):
 x=.8335+j*3.105/60
 h=.095 if j%10==0 else .046
 box('Expected value division',(x,-1.471+h/2,.938),(.016 if j%5==0 else .01,h,.011),'Ink',.001)
 if j%10==0:text(format(1+j/20,'.2g'),(x,-1.238,.942),.135,'Ink')
ring('Mean carriage',(2.386,-1.581,.888),.038,3.256,'Chrome','x')
key='moveXmean'
pivots[key]=(.8335,-1.581,.888)
ring('Mean slide',pivots[key],.071,.169,'Steel','x',.038,key)
box('Mean index',(.8335,-1.467,.969),(.051,.273,.041),'Signal',.009,key)
