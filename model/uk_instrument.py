
bed(9.343,-2.176,.312,2.716)
group=collection('02 • Fixed cross-section dilatometer')
X=-2.5675
base=-1.54
bank(-2.139,-1.89,4.238,.578,1.835)
box('Cell back',(X,.133,-.302),(2.812,3.668,.114),'Liner',.035)
for sign in [-1,1]:
 x=X+sign*1.322
 box('Sight wall',(x,.139,.198),(.092,3.581,1.178),'Glass',.021)
 barrel('Guide bolt',x,-1.773,2.145,.053,'Chrome',.793)
 barrel('Top seal',x,1.992,2.155,.113,'Steel',.793,n=8)
silverRail(X-1.326,X+1.326,2.063,.786)
box('Porous foot',(X,base-.044,.239),(2.66,.088,1.11),'Steel',.016)
pivots['dose']=(X,base,0)
box('Gel phase',(X,base+.5,.068),(2.526,1,.62),'Glass',.009,'dose')
for j in range(10):
 x=-3.598+j*.229
 for k in range(7):
  sign=(-1)**(j+k)
  pts=[(x,base+(k+.5)/8,.469),(x+sign*.031,base+(k+1)/8,.469),(x,base+(k+1.5)/8,.469)]
  pipe('Link',pts,.006,'Black','dose',radius=.014)
for i in range(8):box('Crosslink',(X,base+(i+.5)/8,.47),(2.061,.008,.025),'Ink',.001,'dose')
cursor('moveYsurface',X+.235,base,.824,3.178,.027)
box('Scale',(-.731,.104,.655),(.796,3.653,.096),'Ivory',.026)
ticks(-1.054,base,.726,3.18,60,.169,True)
for j in range(7):text(str(j*10),(-.564,base+.53*j,.731),.162,'Ink')
text('cm3',(-.755,1.792,.73),.155,'Ink')
cursor('moveYlimit',-.384,base,.805,.105,.047,'Black')
group=collection('03 • Solvent supply and ratio indicator')
bank(2.777,-.319,3.324,3.711,1.489)
barrel('Inlet',.561,-2.167,2.015,.127,'Brushed')
barrel('Valve',.561,.914,1.338,.234,'Iron')
ring('Grip',(.561,1.143,.28),.216,.091,'Steel',n=12)
screw(.561,1.143,.336,r=.092)
pipe('Feed',[(.561,1.983,0),(.561,2.289,0),(X,2.289,0),(X,1.791,0)],.074,'Chrome')
ranges[code]=((0,60),(0,6))
dial(1,2.777,.354,1.043,z=.99)
plate('2 x      4 x      6 x',(2.78,-.87,.812),2.141,.229)
ctrl(2.02,-1.592,'wheel',.412,.963)
ctrl(3.565,-1.626,'selector',.325,.962)

