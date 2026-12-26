"""§7.5. Slide-wire compensation. A: common low end. C: high end.
Two electrically separate contact shoes select both poles of N, X1 or X2.
The null detector has its own scale, not a second slide-wire voltmeter.
"""
row=next(a for a in json.loads((root/'model/series.json').read_text()) if a[0]==code)
_,topic,name,title,en,sub,LL,RR,*extra=row
frames=json.loads((root/('artifacts/bench/'+code+'.json')).read_text())
right_cell=False
ranges={}
lib=(root/'model/heat_rigs.py').read_text()
exec(lib[lib.index('def barrel('):lib.index('def cell(')])
bed(8.99,-1.921,.382,2.66)
group=collection('02 • Differential galvanometer / center zero')
bank(0,.888,3.36,2.518,1.24)
for z,w,h,mat in [(.686,3.231,2.301,'Black'),(.724,3.157,2.238,'Chrome'),(.758,3.077,2.172,'Iron'),(.793,2.992,2.074,'Porcelain')]:
 box('Detector bezel',(0,.949,z),(w,h,.091),mat,.044)
for sg in [-1,1]:
 for d in [-1,1]:screw(1.423*sg,.952+.897*d,.855,r=.051)
y=.316
for i in range(-30,31):
 a=pi*i/90
 h=.164 if i%5==0 else .077
 r=1.355-h/2
 ob=box('Null graduation',(r*sin(a),y+r*cos(a),.85),(.035 if not i else .018,h,.012),'Signal' if not i else 'Ink',.002)
 ob.rotation_euler.y=a
for i,l in [(-1,'-'),(0,'0'),(1,'+')]:
 a=i*pi/3
 text(l,(1.514*sin(a),y+1.514*cos(a),.858),.237,'Ink')
pipe('Scale rim',[(1.362*sin(i*pi/90),y+1.362*cos(i*pi/90),.853) for i in range(-30,31)],.009,'Ink',radius=.008)
text('G',(-1.081,.432,.855),.416,'Ink')
text('NULL',(1.045,.426,.855),.156,'Ink')
ring('Gimbal',(0,y,.877),.245,.071,'Iron')
ring('Gimbal bearing',(0,y,.919),.197,.051,'Chrome')
key='needle'
pivots[key]=(0,y,.952)
box('Needle shaft',(0,y+.529,.952),(.039,1.579,.028),'Signal',.009,key)
box('Counterweight',(0,y-.159,.955),(.097,.153,.047),'Black',.011,key)
ring('Zero adjust',(0,y,.972),.124,.083,'Black',g=key)
screw(0,y,1.024,key,.072)
for sg in [-1,1]:
 ring('G terminal',(sg*1.718,.82,.771),.108,.29,'Rubber','x')
 ring('G terminal ferrule',(sg*1.831,.82,.771),.076,.098,'Bronze','x')
group=collection('03 • Three-cell reference block / two-pole carriage')
X=-3.125
bank(X,.446,2.054,2.565,1.089)
plate('E     /     CELL',(X,1.535,.589),1.45,.208)
for j,label in enumerate(['N','X1','X2']):
 x=X+.625*(j-1)
 for lo,hi,r,m in [(.485,.563,.229,'Rubber'),(.56,.655,.206,'Chrome'),(.634,1.219,.202,'Iron'),(1.169,1.238,.221,'Chrome'),(1.235,1.289,.183,'Rubber'),(1.282,1.347,.125,'Bronze')]:
  barrel('Sealed cell',x,lo,hi,r,m,.701)
 for k in range(4):barrel('Cell groove',x,1.025+k*.028,1.042+k*.028,.205,'Steel',.701)
 text(label,(x,.838,.904),.152,'Porcelain')
 for cy in [.354,.071]:
  ring('Cell contact',(x,cy,.704),.106,.277,'Rubber')
  ring('Pole',(x,cy,.85),.082,.083,'Bronze')
for cy,ty in [(.354,.239),(.071,-.056)]:
 ring('Switch bus',(X,ty,.913),.028,1.655,'Chrome','x')
 text('+' if cy>.3 else '-',(-3.971,cy,.663),.172,'Porcelain')
 for sg in [-1,1]:
  ring('Bus mount',(X+sg*.829,ty,.731),.058,.429,'Steel')
key='moveXpair'
x=X-.625
pivots[key]=(x,.153,1.042)
box('Porcelain yoke',(x,.153,1.024),(.138,.637,.079),'Porcelain',.013,key)
for cy in [.303,.009]:
 box('Knife',(x,cy,.924),(.134,.192,.084),'Bronze',.011,key)
 screw(x,cy,1.078,key,r=.042)
box('Switch handle',(x,-.158,1.101),(.291,.153,.176),'Signal',.023,key)
for j in range(5):box('Switch knurl',(x-.102+j*.051,-.158,1.189),(.019,.105,.019),'Iron',.004,key)
pipe('Selected positive to G',[(-2.305,.239,.913),(-1.928,.239,.913),(-1.928,.82,.771),(-1.837,.82,.771)],.041,'Rubber',radius=.077)
pipe('Selected negative to A',[(-3.949,-.056,.913),(-4.112,-.056,.913),(-4.112,-1.18,.983),(-3.8,-1.18,1.016)],.036,'Rubber',radius=.078)
group=collection('04 • Working source / constant potential gradient')
X=3.125
bank(X,.416,2.059,2.614,1.069)
plate('D C    /    1.70 V',(X,1.529,.599),1.542,.233)
for sg in [-1,1]:
 x=X+.699*sg
 ring('Resistor mount',(x,1.067,.694),.159,.316,'Ceramic','x')
 ring('Resistor stud',(x+sg*.159,1.067,.694),.113,.105,'Bronze','x',n=6)
 text('+' if sg>0 else '-',(x,1.284,.599),.179,'Ivory')
ring('Working rheostat',(X,1.067,.694),.112,1.19,'Black','x')
pipe('Rheostat winding',[(X-.585+j*1.17/336,1.067+.139*cos(j*pi/8),.694+.139*sin(j*pi/8)) for j in range(337)],.021,'Bronze',radius=.009)
box('Fixed setting',(X+.127,1.067,.864),(.098,.347,.057),'Chrome',.009)
screw(X+.127,1.069,.902)
box('Black dial mount',(X,.125,.58),(1.773,1.317,.081),'Iron',.067)
ctrl(X,.118,'wheel',.508,.733)
for sg in [-1,1]:
 for j in range(5):box('Vent',(X+sg*.731,.426-j*.136,.628),(.184,.049,.019),'Black',.009)
pipe('Feed to C',[(3.962,1.067,.694),(4.247,1.067,.694),(4.247,-1.18,.936),(3.8,-1.18,1.016)],.041,'Signal',radius=.091)
pipe('Working return to A',[(2.296,1.068,.694),(2.049,1.068,.694),(2.049,1.069,-.776),(2.049,1.814,-.776),(-4.292,1.814,-.776),(-4.292,-1.18,-.776),(-4.292,-1.18,.903),(-3.8,-1.18,1.016)],.042,'Rubber',radius=.124)
group=collection('05 • Metre wire and sliding tap')
bank(0,-1.129,8.184,1.57,1.239)
box('Scale bezel',(0,-1.509,.711),(8.015,.595,.115),'Black',.045)
box('Metre rule',(0,-1.498,.777),(7.939,.463,.021),'Porcelain',.008)
for i in range(101):
 x=-3.8+7.6*i/100
 h=.156 if i%10==0 else .112 if i%5==0 else .076
 box('Centimetres',(x,-1.278-h/2,.795),(.019 if i%5==0 else .012,h,.009),'Ink',.001)
 if i%10==0:text(str(i),(x,-1.595,.802),.161,'Ink')
text('cm',(.389,-1.596,.802),.137,'Ink')
box('Wire trough',(0,-1.039,.717),(7.82,.364,.116),'Ink',.018)
for sg in [-1,1]:
 x=sg*3.8
 ring('Wire insulator',(x,-1.18,.834),.127,.314,'Black')
 ring('Wire lug',(x,-1.18,.978),.091,.137,'Bronze')
 screw(x,-1.18,1.069)
 text('A  -' if sg<0 else 'C  +',(x,-.907,.804),.164,'Ivory')
 box('Shoe guide support',(x,-.603,.753),(.102,.372,.209),'Iron',.013)
ring('Uniform wire',(0,-1.18,1.016),.032,7.60,'Bronze','x')
ring('Collector',(0,-.532,.771),.048,7.809,'Chrome','x')
pipe('G to tap shoe',[(1.834,.82,.771),(1.89,.82,.771),(1.89,-.532,.771)],.037,'Rubber',radius=.031)
key='moveXtap'
x=-3.80
pivots[key]=(x,-.532,.771)
ring('Pickup shoe',(x,-.532,.771),.109,.243,'Bronze','x',.049,key)
box('Carriage',(x,-.688,.978),(.309,.449,.247),'Steel',.039,key)
box('Thumb rest',(x,-.676,1.112),(.291,.311,.109),'Black',.018,key)
text('B',(x,-.676,1.173),.207,'Porcelain',key)
box('Blade',(x,-1.041,1.093),(.065,.381,.093),'Chrome',.008,key)
box('Vernier',(x,-1.231,1.122),(.039,.302,.039),'Signal',.008,key)
