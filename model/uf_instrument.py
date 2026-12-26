
bed(9.422,-2.158,.31,2.677)
group=collection('02 • Rotor-stator homogenizer')
x=-3.766
barrel('Reactor foot',x,-2.166,-1.943,.601,'Iron')
barrel('Reactor',x,-1.967,.379,.568,'Glass',bore=.537)
for y in [-1.902,.26]:
 barrel('Flange',x,y-.06,y+.08,.624,'Chrome')
barrel('Motor',x,.912,1.923,.452,'Steel')
for j in range(6):
 y=1.196+j*.104
 barrel('Cooling fin',x,y,y+.046,.494,'Iron')
barrel('Coupling',x,.321,1.163,.189,'Chrome',n=8)
pivots['turnYmix']=(x,-1.404,0)
barrel('Spindle',x,-1.614,.397,.058,'Chrome',g='turnYmix')
for j in range(3):
 a=2*pi*j/3
 ob=box('Blade',(x+.236*cos(a),-1.404,.236*sin(a)),(.474,.19,.064),'Signal' if not j else 'Steel',.008,'turnYmix')
 ob.rotation_euler.z=-a
group=collection('03 • Calibrated drop image')
X=-1.164
Y=.279
bank(X,-1.761,2.943,.789,1.342)
rim('Observation port',X,Y,.271,1.821)
ring('Screen',(X,Y,.388),1.565,.054,'Black',n=128)
box('Radius baseline',(X+.6925,Y,.443),(1.385,.015,.011),'Ivory',.003)
for i in range(6):
 box('Micron division',(X+.277*i,-1.72,.703),(.014,.114,.011),'Ivory',.002)
 text(str(i),(X+.277*i,-1.909,.714),.138,'Ivory')
cursor('moveXR',X,-1.665,.765,.031,.167)
plate('r / um',(X-.824,-1.764,.704),.958,.212)
group=collection('04 • Total area and interfacial term')
bank(2.681,-.234,3.719,3.844,1.385)
for k,Y,n,lab in [('moveXA',1.063,30,'A / m2'),('moveXG',.238,25,'G / mJ')]:
 box('Linear scale',(2.681,Y,.776),(3.464,.767,.061),'Porcelain',.027)
 ticks(1.167,Y-.263,.826,3.027,n,.129)
 for j in range(n//5+1):
  text(format(j*.5,'.1f') if n==30 else str(j*25),(1.167+j*3.027*5/n,Y+.024,.83),.141,'Ink')
 text(lab,(2.681,Y+.235,.83),.143,'Ink')
 cursor(k,1.167,Y-.209,.871,.036,.216)
box('Tension bank',(2.682,-.512,.771),(3.216,.504,.073),'Black',.018)
for j,vv in enumerate(['40.6','31.05','7.2']):text(vv,(1.728+.871*j,-.456,.824),.149,'Ivory')
text('mN/m',(3.931,-.507,.824),.119,'Ivory')
cursor('moveXg',1.728,-.672,.85,.478,.047)
ctrl(1.822,-1.469,'wheel',.509,.851)
ctrl(3.548,-1.536,'selector',.359,.851)

