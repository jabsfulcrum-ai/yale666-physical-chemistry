
bed(9.341,-2.177,.321,2.542)
group=collection('02 • Concentric differential analyzer')
X=-1.849
Y=.148
bank(X,-.043,4.964,4.237,1.043)
rim('Carrier',X,Y,.611,2.297)
for r in [1.74,1.064]:ring('Annulus',(X,Y,.721),r+.068,.031,'Steel',inner=r-.068,n=168)
for j in range(101):
 a=(j/100-.5)*pi*1.45
 h=.156 if j%10==0 else .081 if j%5==0 else .047
 for rr in [1.981,1.319]:
  r=rr-h/2
  ob=box('Division',(X+r*sin(a),Y+r*cos(a),.717),(.012,h,.012),'Ink',.001)
  ob.rotation_euler.y=a
 if j%10==0:text(format(j/100,'.1f'),(X+1.497*sin(a),Y+1.497*cos(a),.722),.172,'Ink')
for key,r,z,mat in [('exact',1.957,.841,'Ink'),('estimate',1.298,.911,'Signal')]:
 pivots[key]=(X,Y,z)
 box('Hand',(X,Y+r/2,z),(.027,r,.021),mat,.004,key)
 box('Balance',(X,Y-.136,z),(.096,.335,.042),mat,.008,key)
ring('Pivot',(X,Y,.915),.161,.138,'Steel')
screw(X,Y,1.013,r=.084)
for j,label in enumerate(['B','B ss']):
 x=X-.508+1.016*j
 plate(label,(x,-.689,.742),.836,.253)
 box('Hand key',(x,-.914,.739),(.633,.042,.041),'Ink' if j==0 else 'Signal',.009)
group=collection('03 • Dwell timer')
bank(2.607,-.159,3.568,4.031,1.386)
box('Clock rail',(1.455,-.159,.774),(.836,3.791,.099),'Ivory',.037)
ticks(1.136,-1.823,.837,3.168,40,.165,True)
for j in range(9):text(format(j/2,'.1f'),(1.624,-1.823+.396*j,.848),.148,'Ink')
text('t / s',(1.456,1.546,.842),.154,'Ink')
cursor('moveYtime',1.222,-1.823,.895,.272,.041)
box('Selector strip',(3.067,1.382,.751),(2.068,.489,.036),'Black',.018)
for i,lab in enumerate(['20','5','1']):text(lab,(2.46+.607*i,1.445,.805),.181,'Ivory')
cursor('moveXk',2.46,1.233,.807,.382,.047)
ctrl(3.067,.286,'wheel',.572,.913)
ctrl(3.067,-1.222,'selector',.451,.913)

