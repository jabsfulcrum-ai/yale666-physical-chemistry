
bed(9.311,-2.112,.334,2.633)
group=collection('02 • Optical goniometer')
X=-1.273
Y=-.573
bank(X,-1.616,4.426,.994,1.242)
for r,d,z,tag in [(2.51,.287,-.728,'Iron'),(2.471,.142,-.486,'Chrome'),(2.38,.147,-.382,'Steel'),(2.318,.049,-.269,'Ivory')]:
 ring('Goniometer',(X,Y,z),r,d,tag,span=pi,n=128)
box('Support',(X,-.875,-.581),(4.914,.681,.264),'Iron',.047)
for j in range(91):
 a=j*pi/90;h=.108 if j%5==0 else .054
 ob=box('Angle tick',(X+(2.252-h/2)*cos(a),Y+(2.252-h/2)*sin(a),-.223),(h,.012,.01),'Ink',.002)
 ob.rotation_euler.y=-a
 if j%15==0:text(str(2*j),(X+2.028*cos(a),Y+2.028*sin(a)+(.168 if j in [0,90] else 0),-.202),.177,'Ink')
ring('Beam axis',(X-1.399,Y,.032),.025,2.797,'Signal','x')
bank(-4.051,Y,.674,.653,.509)
barrel('Source stand',-4.063,-2.112,-.867,.106,'Chrome')
ring('Source',(-3.678,Y,0),.188,.403,'Black','x')
plate('IN',(-4.06,Y,.29),.462,.21)
ring('Cell',(X,Y,.203),.238,.792,'Glass')
ring('Sample',(X,Y,.567),.123,.073,'Brushed')
ring('Post',(X,Y,0),.354,.191,'Iron')
barrel('Sample holder',X,-1.231,-.694,.099,'Steel')
k='probe'
pivots[k]=(X,Y,.503)
box('Radial arm',(X+.93,Y,.386),(1.729,.071,.064),'Steel',.018,k)
ring('Detector',(X+1.617,Y,.519),.173,.421,'Iron','x',.095,k)
for j in range(4):ring('Focus',(X+1.496+j*.078,Y,.519),.185,.023,'Brushed','x',.164,k)
box('Sight',(X+2.05,Y,.322),(.472,.025,.014),'Signal',.004,k)
box('Filter strip',(X,-1.619,.676),(3.174,.602,.05),'Black',.027)
for i,nm in enumerate([450,550,650]):text(str(nm),(X+(i-1)*.795,-1.53,.72),.171,'Ivory')
cursor('moveXlambda',X-.795,-1.784,.752,.474,.036)
group=collection('03 • Relative intensity receiver')
bank(3.042,-.328,2.914,3.564,1.513)
ranges[code]=((0,180),(0,5))
dial(1,3.042,.571,.812,'square',.984)
box('Bar strip',(3.042,-.476,.811),(2.634,.187,.054),'Black',.018)
ctrl(2.354,-1.349,'wheel',.452,.932)
ctrl(3.673,-1.392,'selector',.321,.932)

