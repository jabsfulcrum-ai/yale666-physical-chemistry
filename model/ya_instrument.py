
bed(9.182,-2.151,.326,2.813)
group=collection('02 • U-frame, free cross-wire and two film surfaces')
X=-2.268
base=-1.639
lo=base+.487
for sg in [-1,1]:
 x=X+sg*2.049
 bank(x,-1.949,.41,.411,1.366)
 barrel('Steel column',x,-1.758,2.121,.087,'Brushed')
 barrel('Height lock',x,1.994,2.159,.151,'Iron',n=8)
 barrel('Foot',x,-1.846,-1.36,.129,'Steel',n=8)
 screw(x,2.089,.145,r=.059)
 x=X+sg*2.977/2
 barrel('Guide',x,base,2.013,.048,'Chrome')
 ring('Clamp',(X+sg*1.762,-1.516,0),.071,.554,'Steel','x')
 ring('Clamp',(X+sg*1.762,1.897,0),.071,.554,'Steel','x')
ring('Fixed wire',(X,base,0),.054,3.062,'Chrome','x')
silverRail(X-2.049,X+2.049,2.058,0)
pivots['dose']=(X,base,0)
box('Soap film',(X,base+.5,0),(2.977,1,.033),'Glass',.002,'dose')
for sg in [-1,1]:
 box('Boundary sheen',(X+sg*1.456,base+.5,.018),(.034,1,.008),'Porcelain',.001,'dose')
box('Zero line',(X,lo,-.112),(2.953,.013,.024),'Brushed',.002)
pivots['moveYwire']=(X,lo,0)
ring('Moving wire',(X,lo,0),.061,3.19,'Steel','x',g='moveYwire')
for sg in [-1,1]:
 x=X+sg*2.977/2
 barrel('Bush',x,lo-.104,lo+.104,.103,'Brushed',g='moveYwire',bore=.049)
 screw(x,lo,.102,'moveYwire',.067)
 # Force from the two film faces, pointing into the membrane.
 x=X+sg*.624
 box('Contraction',(x,lo-.188,.078),(.032,.271,.025),'Ink',.003,'moveYwire')
 for sign in [-1,1]:
  o=box('Tip',(x+sign*.047,lo-.296,.078),(.031,.138,.025),'Ink',.003,'moveYwire')
  o.rotation_euler.y=sign*.751
box('Pull',(X,lo+.25,.124),(.039,.486,.034),'Signal',.004,'moveYwire')
for sg in [-1,1]:
 o=box('Vector tip',(X+sg*.077,lo+.427,.124),(.038,.212,.034),'Signal',.004,'moveYwire')
 o.rotation_euler.y=-sg*.781
ring('Load link',(X,lo,.066),.114,.063,'Iron',g='moveYwire')
screw(X,lo,.115,'moveYwire')
box('Height scale',(X-1.827,.339,.114),(.411,3.304,.071),'Ivory',.019)
ticks(X-1.807,lo,.161,2.977,50,.129,True)
for j in range(6):text(str(10*j),(X-1.909,lo+j*2.977/5,.162),.123,'Ink')
box('Index',(X-1.655,lo,.207),(.193,.033,.041),'Signal',.004,'moveYwire')
box('Mount',(X,-1.971,.034),(.923,.373,.191),'Steel',.023)
plate('50 mm',(X,-1.94,.143),1.142,.231)
group=collection('03 • Work plotter and tension indicator')
bank(2.187,.053,4.198,4.409,1.458)
box('Plot frame',(2.191,1.167,.821),(3.955,1.991,.109),'Black',.044)
box('Work paper',(2.191,1.167,.899),(3.84,1.893,.069),'Ivory',.016)
for j in range(11):
 x=.878+j*3.162/10
 box('Distance list',(x,1.133,.939),(.008,1.394,.006),'Steel' if not j else 'Brushed',.001)
 if not j%2:text(str(j*5),(x,.328,.944),.134,'Ink')
for j in range(5):
 y=.436+j*1.394/4
 box('Work list',(2.459,y,.939),(3.162,.008,.007),'Steel' if not j else 'Brushed',.001)
 text(str(50*j),(.603,y,.944),.144,'Ink')
text('W / uJ',(.879,1.978,.944),.138,'Ink')
text('x / mm',(3.672,1.978,.944),.141,'Ink')
cursor('moveXpen',.878,1.133,1.003,.013,1.447)
cursor('moveYread',2.459,.436,1.054,3.237,.013)
ranges[code]=((0,4),(0,200))
dial(0,2.187,-.965,.934,z=.969)
ctrl(.788,-1.109,'wheel',.441,.891)
ctrl(3.608,-1.241,'selector',.337,.891)

