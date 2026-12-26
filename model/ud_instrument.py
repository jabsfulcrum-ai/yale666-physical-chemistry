
bed(9.213,-2.176,.306,2.658)
group=collection('02 • U-cell front cutaway')
X=-2.148
Y=-.574
R=1.167
bank(X,-.083,3.867,4.179,.436,'Steel',-.557)
for rr,w,mat in [(R,.221,'Ivory'),(R-.25,.028,'Chrome'),(R+.25,.028,'Chrome')]:
 pts=[(X-rr,1.596,.008)]+[(X+rr*sin(j*pi/40),Y-rr*cos(j*pi/40),.008) for j in range(-20,21)]+[(X+rr,1.596,.008)]
 pipe('U channel',pts,w,mat,radius=.06)
for i,sg in enumerate([-1,1]):
 x=X+sg*R
 ring('Cap',(x,1.623,0),.326,.154,'Iron','y',.151,n=12)
 barrel('Platinum',x,1.187,2.251,.041,'Chrome',.186)
 barrel('Clamp',x,1.926,2.09,.131,'Black',.186,n=8)
 plate('+' if i==0 else '-',(x-sg*.544,1.665,.127),.503,.324)
 k='moveYL' if i==0 else 'moveYR'
 cursor(k,x,.36,.438,.589,.043,'Brushed')
 box('Zero',(x-sg*.372,.36,.272),(.115,.016,.02),'Ivory',.002)
plate('100 V/m',(X,-.912,-.264),1.158,.246)
box('Displacement scale',(X,.357,-.181),(.904,1.901,.181),'Ivory',.029)
ticks(X+.09,-.336,-.073,1.392,12,.223,True)
for i in range(7):
 text(format((i-3)*.2,'.1f'),(X-.173,-.336+i*.232,-.045),.144,'Ink')
text('mm',(X,1.177,-.044),.157,'Ink')
cursor('moveYindex',X+.552,.36,.281,.711,.031)
group=collection('03 • Timer and polarity')
bank(2.316,-.335,3.904,3.679,1.403)
box('Elapsed',(2.311,.957,.777),(3.479,.617,.103),'Ivory',.024)
ticks(.947,.784,.846,2.729,40,.153)
for i in range(5):text(str(i*50),(.947+i*2.729/4,1.05,.849),.165,'Ink')
cursor('moveXtime',.947,.769,.893,.041,.186)
plate('TIME  /  s',(2.311,.414,.754),1.531,.242)
ctrl(1.47,-.791,'wheel',.688,.877)
ctrl(3.183,-.897,'selector',.438,.891)
plate('+       -       0',(3.158,-1.702,.767),1.469,.242)
for x in [-3.315,-.981]:
 y=2.452 if x<-2 else 2.194
 tx=3.231 if x<-2 else 1.422
 z=-.893 if x<-2 else -.337
 pipe('Lead',[(x,2.094,.186),(x,y,.186),(x,y,z),(tx,y,z),(tx,1.377,-.514)],.024,'Black')
 barrel('Terminal',tx,1.432,1.604,.074,'Steel',-.541)

