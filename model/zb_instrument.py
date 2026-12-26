
bed(9.07,-2.13,.29,2.69)
group=collection('02 • Three local sites')
for i in range(3):
 x=-3.595+1.71*i
 bank(x,-.022,1.426,4.172,.71,'Steel',-.273)
 box('Channel',(x,-.064,.12),(.73,3.48,.122),'Black',.049)
 for j in (-1,1):barrel('Guide post',x+j*.307,-1.754,1.636,.05,'Chrome',.243)
 for y in [-1.632,1.537]:
  box('Cross rail',(x,y,.30),(.849,.193,.38),'Brushed',.055)
  for j in [-1,1]:screw(x+.304*j,y,.504,r=.054)
 text('ABC'[i],(x,1.837,.151),.199,'Ivory')
 for j in range(4):
  y=-1.366+.864*j
  text(str(j),(x+.529,y,.155),.176,'Ivory')
  box('Reference',(x-.539,y,.159),(.15,.021,.012),'Ivory',.002)
 key='moveY'+'abc'[i]
 cursor(key,x,-1.366,.516,.93,.078)
 for j in [-1,1]:barrel('Travelling collar',x+j*.307,-1.496,-1.236,.107,'Steel',.243,key)
 ring('Locator',(x,-1.366,.548),.152,.107,'Chrome',g=key)
 ring('Indicator',(x,-1.366,.613),.11,.055,'Signal',g=key)
group=collection('03 • Six stop register')
bank(2.82,-.035,3.137,4.188,1.072)
rim('Permutation disc',2.82,.717,.598,1.28)
for i in range(6):
 a=i*pi/3
 ring('Detent',(2.82+.89*sin(a),.717+.89*cos(a),.723),.127,.079,'Black')
 text(str(i+1),(2.82+.608*sin(a),.717+.608*cos(a),.719),.189,'Ink')
pivots['counter']=(2.82,.717,.821)
box('Pointer',(2.82,.956,.818),(.035,.637,.034),'Signal',.006,'counter')
ring('Boss',(2.82,.717,.855),.135,.106,'Chrome',g='counter')
ctrl(2.206,-1.37,'wheel',.486,.71)
ctrl(3.558,-1.37,'selector',.342,.71)

