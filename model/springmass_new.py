"""§8.3. Classical oscillation on a horizontal air track. Extension is
measured from the spring's equilibrium length. This model is separate
from the quantum-state diagrams in the lesson."""
row=next(a for a in json.loads((root/'model/series.json').read_text()) if a[0]==code)
_,topic,name,title,en,sub,LL,RR,*extra=row
frames=json.loads((root/('artifacts/bench/'+code+'.json')).read_text())
right_cell=False
ranges={}
lib=(root/'model/heat_rigs.py').read_text()
exec(lib[lib.index('def barrel('):lib.index('def cell(')])
bed(9.061,-1.933,.402,2.304)
group=collection('02 • Precision air track / ruler and equilibrium flag')
X=.487
A=2.387
bank(0,-1.295,8.448,1.271,1.586)
box('Plenum',(0,-.319,0),(8.571,.704,1.202),'Iron',.081)
for sg in [-1,1]:
 box('Guide rail',(0,.038,.467*sg),(8.415,.104,.211),'Chrome',.029)
 box('Air bearing surface',(0,.044,.181*sg),(8.376,.087,.358),'Brushed',.022)
 for j in range(57):barrel('Air port',-4.042+j*.144,.083,.093,.024,'Ink',.244*sg,n=10)
for sg in [-1,1]:
 box('Bulkhead',(sg*4.118,.884,0),(.313,1.91,1.452),'Iron',.035)
 box('Faceplate',(sg*4.118,.861,.731),(.217,1.811,.079),'Steel',.029)
 for j in range(4):screw(sg*4.118,.078+.515*j,.783,r=.063)
 box('Top cap',(4.118*sg,1.887,0),(.401,.11,1.529),'Chrome',.031)
ring('Air inlet',(4.285,-.358,0),.167,.307,'Steel','x',.085)
for j in range(3):ring('Inlet barb',(4.337+j*.056,-.358,0),.185,.04,'Chrome','x',.099)
box('Reference beam',(0,1.752,-.693),(8.349,.26,.113),'Steel',.032)
for j in [-1,0,1]:
 xx=X+A*j
 box('Witness mark',(xx,.926,-.692),(.035,1.759,.061),'Signal' if not j else 'Brushed',.009)
 plate(['-A','0','+A'][j+1],(xx,1.821,-.595),.597,.249)
box('Rule frame',(X,-.287,.648),(5.467,.573,.079),'Black',.032)
box('Position scale',(X,-.28,.704),(5.179,.463,.058),'Porcelain',.018)
for i in range(101):
 xx=X+2*A*(i/100-.5)
 h=.124 if i%5==0 else .059
 box('Displacement tick',(xx,-.073-.5*h,.747),(.017 if i%5==0 else .009,h,.012),'Ink',.001)
 if i%10==0:text(str(i//5-10),(xx,-.354,.753),.144,'Ink')
plate('cm',(-2.667,-.28,.638),.593,.228)
for sg in [-1,1]:
 for j in range(6):box('Vent',(sg*(3.442+.103*j),-.297,.614),(.042,.29,.014),'Ink',.005)
group=collection('03 • Helical spring and fixed left seat')
for xx,r,d,m in [(-3.952,.346,.096,'Chrome'),(-3.873,.206,.105,'Iron'),(-3.858,.114,.12,'Steel')]:
 ring('Anchor',(xx,.629,0),r,d,m,'x',n=64)
key='curveSpring'
pivots[key]=(-3.87,.629,0)
# The same 13 full turns maintain their radius over a changing axial span.
pts=[(-3.87,.629,0),(-3.87,.629,.274)]
for j in range(1,13*32):
 a=pi*j/16
 pts.append((-3.87+3.64*j/(13*32),.629+.274*sin(a),.274*cos(a)))
pts.extend([(-.23,.629,.274),(-.23,.629,0)])
pipe('Coil',pts,.043,'Steel',key,radius=.011)
group=collection('04 • Sliding carriage / removable slugs')
key='moveXcart'
pivots[key]=(X,.629,0)
box('Air shoe',(X,.217,0),(1.483,.227,1.392),'Black',.054,key)
box('Lower trim',(X,.301,0),(1.524,.082,1.431),'Chrome',.038,key)
box('Carriage',(X,.574,0),(1.261,.494,1.148),'Brushed',.057,key)
ring('Spring seat',(X-.672,.629,0),.176,.109,'Bronze','x',g=key)
plate('1 kg',(X,.578,.601),.869,.273,key)
box('Pointer bracket',(X,.213,.721),(.18,.171,.139),'Steel',.022,key)
box('Pointer',(X,-.034,.796),(.049,.412,.028),'Signal',.005,key)
screw(X,.222,.801,key,.052)
for sg in [-1,1]:
 ring('Adjustable bumper',(X+sg*.725,.209,0),.102,.118,'Rubber','x',g=key)
for key,yy,h,m,label in [('curvePlus1',.821,.306,'Steel','+1 kg'),('curvePlus2',1.127,.466,'Iron','+2 kg')]:
 pivots[key]=(X,yy,0)
 box('Calibration weight',(X,yy+h/2,0),(1.177,h,1.128),m,.033,key)
 box('Band',(X,yy+.037,0),(1.186,.038,1.135),'Chrome',.016,key)
 plate(label,(X,yy+h*.551,.576),.875,.206,key)
 for sg in [-1,1]:screw(X+.503*sg,yy+h*.531,.573,key,.049)
group=collection('05 • Mechanical energy balance / complement lamps')
box('Readout inset',(0,-1.278,.827),(5.816,1.046,.082),'Black',.047)
for i in range(2):
 y=-1.084-.451*i
 plate(['U','T'][i],(-2.533,y,.918),.497,.212)
 plate('mJ',(2.556,y,.918),.574,.212)
 box('Bar backing',(0,y,.898),(4.377,.139,.042),'Steel',.021)
 ring('Slider rail',(0,y-.113,.92),.024,4.404,'Chrome','x')
 for j in range(5):
  xx=-2.12+j*1.06
  text(str(j*5),(xx,y+.156,.897),.125,'Ivory')
 key=['moveXU','moveXT'][i]
 pivots[key]=(-2.12,y-.117,.948)
 box('Energy indicator',pivots[key],(.039,.169,.037),'Signal',.006,key)
ctrl(-3.519,-1.31,'wheel',.391,.957)
ctrl(3.519,-1.403,'selector',.297,.947)
