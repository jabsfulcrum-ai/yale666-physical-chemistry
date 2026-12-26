"""Introductory metrology. Optical conversion cell, calorimeter and constant-volume bulb."""
row=next(a for a in json.loads((root/'model/series.json').read_text()) if a[0]==code)
_,topic,name,title,en,sub,LL,RR,*extra=row
frames=json.loads((root/('artifacts/bench/'+code+'.json')).read_text())
right_cell=code!='oa'
ranges={'oa':((0,100),(0,1)),'ob':((0,600),(0,6)),'oc':((0,150),(0,40))}
# Shared V2 machined parts, no vessel or scene code.
lib=(root/'model/heat_rigs.py').read_text()
exec(lib[lib.index('def barrel('):lib.index('def cell(')])
def rule(x,y,L,n,div,unit,k):
 box('Graduated rail',(x,y+L/2,.784),(.404,L+.36,.11),'Brushed',.033)
 for j in range(n+1):
  major=j%div==0
  box('Index',(x+(.118 if major else .153),y+j*L/n,.845),(.145 if major else .073,.013,.015),'Ink')
  if major:text(format(unit*j,'.2g'),(x-.075,y+j*L/n,.85),.118,'Ink')
 pivots[k]=(x,y,.9)
 box('Gib',(x+.255,y,.79),(.089,.146,.301),'Black',.015,k)
 box('Hairline',(x+.112,y,.923),(.38,.027,.026),'Signal',.005,k)
 screw(x+.25,y,.939,k,.035)
if code=='oa':
 bed(8.35,-1.91,.42)
 x,y=-1.94,.23
 group=collection('02 • Thermostatic optical cell')
 for i in (-1,1):
  box('Trunnion foot',(x+i*1.06,-1.62,0),(.52,.62,.93),'Iron',.076)
  box('Toe',(x+i*1.06,-1.85,0),(.77,.12,1.24),'Chrome',.022)
 for r,inner,z,d,m in [(1.78,0,-.47,.42,'Iron'),(1.68,0,-.218,.122,'Porcelain'),(1.685,1.26,.19,.891,'Steel'),(1.75,1.26,.542,.214,'Brushed'),(1.31,1.24,.651,.046,'Black'),(1.245,0,.617,.039,'Glass'),(1.82,1.75,.529,.175,'Iron')]:
  ring('Optical flange',(x,y,z),r,d,m,inner=inner,n=120,edge=.018)
 for j in range(16):
  a=pi*j/8
  screw(x+1.561*cos(a),y+1.561*sin(a),.664,r=.087)
 for i in [-1,1]:
  for dx,r,d,m in [(1.69,.29,.27,'Iron'),(1.84,.237,.125,'Chrome'),(1.93,.182,.136,'Black')]:
   ring('Photometer',(x+i*dx,y,.09),r,d,m,'x')
  pipe('Bath return',[(x+i*.51,1.69,0),(x+i*.51,2.28,0),(x+i*1.15,2.28,0),(x+i*1.15,.31,-.89),(x+i*1.15,-1.92,-.89)],.061,'Bronze')
  barrel('Gland',x+i*.51,1.88,2.1,.127,'Chrome',n=6)
 group=collection('03 • Fraction recorder')
 bank(1.97,.16,3.747,4.15,1.34)
 rule(.48,-1.06,2.54,50,10,.02,'moveYfraction')
 plate('x B',(.48,1.84,.746),.53,.217)
 for i in range(2):dial(i,2.85,1.219-i*2.042,.922,z=1.011)
 ctrl(1.307,.94,'selector',.304,.833)
 ctrl(1.326,-.552,'wheel',.447,.812)
 plate('RATE',(1.31,.29,.746),.716,.21)
 plate('TIME',(1.31,-1.26,.746),.716,.21)
elif code=='ob':
 bed(8.44,-1.884,.45,2.77)
 x=1.85
 group=collection('02 • Insulated well / exposed resistance winding')
 for lo,hi,r,m in [(-1.91,-1.62,1.407,'Iron'),(-1.64,-1.54,1.263,'Brushed'),(-1.54,-1.17,1.037,'Porcelain'),(1.29,1.4,1.246,'Brushed'),(1.4,1.66,1.356,'Iron'),(1.656,1.724,1.262,'Chrome')]:
  barrel('Calorimeter',x,lo,hi,r,m,n=100)
 barrel('Quartz',x,-1.24,1.306,.978,'Glass',bore=.941,n=96)
 for r,inner,m in [(1.311,1.218,'Steel'),(1.212,1.086,'Ivory'),(1.08,1.02,'Chrome')]:
  ring('Dewar cutaway',(x,-.118,0),r,2.85,m,'y',inner,n=80,span=pi).rotation_euler.z=pi/2
 # Resistance embedded just outside the quartz cup, below the viewing area.
 coil=[(x+1.011*sin(i*pi/30),-1.327+.566*i/360,1.011*cos(i*pi/30)) for i in range(361)]
 pipe('Joule element',coil,.032,'Bronze',radius=.016)
 for i in (-1,1):
  xx=x+.718*i
  barrel('Ceramic standoff',xx,1.674,1.99,.152,'Porcelain')
  barrel('Terminal',xx,1.977,2.126,.116,'Bronze',n=6)
  pipe('Supply',[(xx,2.07,0),(xx,2.32,-.04),(xx,2.32,-1.31-.153*i),(-.92+i*.23,2.32,-1.31-.153*i),(-.92+i*.23,.69,-1.31-.153*i),(-.92+i*.23,.69,-.19)],.038,'Black' if i<0 else 'Signal')
  for j in range(3):barrel('Rib',xx,1.738+j*.08,1.77+j*.08,.19,'Ivory')
 barrel('Thermowell',x,1.69,2.299,.118,'Chrome')
 barrel('Probe head',x,2.186,2.346,.215,'Black')
 pipe('Probe lead',[(x,2.293,0),(x,2.56,0),(3.644,2.56,0),(3.644,1.501,0)],.044,'Steel')
 group=collection('03 • Thermometry and energy input')
 bank(3.648,-.09,.67,3.64,1.365)
 rule(3.55,-1.204,2.4,30,5,.2,'moveYrise')
 plate('K',(3.64,1.498,.742),.468,.201)
 bank(-2.04,.08,4.116,3.94,1.247)
 for i in range(2):dial(i,-3.014+1.965*i,.979,.891,'square',.921)
 bank(-2.04,-1.002,3.836,1.533,.28,'Black',.714)
 ctrl(-3,-1.07,'wheel',.525,.984)
 ctrl(-1.11,-1.105,'selector',.341,.984)
 for j in range(6):box('Vent',(-2.023,-.709-j*.124,.898),(.54,.056,.022),'Ink',.014)
elif code=='oc':
 x,y=2.05,.26
 bed(8.521,-1.885,.417,2.516)
 group=collection('02 • Fixed-volume manifold')
 for r,m in [(1.404,'Glass')]:
  ball=bmesh.new()
  bmesh.ops.create_uvsphere(ball,u_segments=96,v_segments=64,radius=r)
  data=B.data.meshes.new('Bulb');ball.to_mesh(data);ball.free()
  ob=place('Constant volume',data,m,'frame');ob.location=P(x,y,0)
  for p in data.polygons:p.use_smooth=True
 for j in [-1,1]:
  for a,b,r,m in [(1.295,1.57,.538,'Steel'),(1.503,1.586,.592,'Chrome'),(1.56,1.706,.374,'Iron')]:
   barrel('Compression seat',x,*sorted((y+j*a,y+j*b)),r,m)
  xx=x+j*1.59
  barrel('Guard post',xx,-1.894,2.09,.079,'Chrome')
  for h in [-1.855,1.953]:barrel('Locknut',xx,h,h+.197,.172,'Black',n=6)
 box('Tie beam',(x,1.95,0),(3.684,.266,.371),'Brushed',.052)
 barrel('Stem',x,-1.93,-1.396,.248,'Chrome')
 barrel('Gland',x,2.03,2.285,.241,'Iron',n=6)
 pipe('Fill manifold',[(-.96,-1.03,0),(-.96,-1.03,-.917),(-.2,-1.03,-.917),(-.2,2.39,-.917),(x,2.39,-.917),(x,2.39,0),(x,2.124,0)],.078,'Bronze')
 for h in [.02,.564,1.129]:barrel('Ferrule',-.2,h,h+.154,.132,'Chrome',-.917,n=6)
 for j in range(2):
  for h in range(3):box('Slot',(x+(j-.5)*1.88+(h-1)*.196,1.953,.189),(.112,.086,.023),'Ink',.007)
 group=collection('03 • Transfer standard and unit carriage')
 bank(-2.128,-1.179,3.99,1.425,1.305)
 for i in range(2):
  xx=-3.099+i*2.093
  barrel('Bourdon stem',xx,-.565,.214,.164,'Chrome')
  barrel('Union nut',xx,-.55,-.297,.254,'Iron',n=6)
  dial(i,xx,.669,.998,z=.52)
  plate(['kPa','L/mol'][i],(xx,.299,.544),.536,.146)
 ctrl(-3.54,-1.207,'wheel',.433,.816)
 ctrl(-.753,-1.221,'selector',.29,.816)
 for i,lab in enumerate(['kPa','Pa','bar']):text(lab,(-2.895+i*.78,-1.036,.697),.186,'Ivory')
 ring('Unit slide',(-2.115,-1.39,.8),.041,1.921,'Chrome','x')
 k='moveXunits';pivots[k]=(-2.895,-1.39,.8)
 box('Index shoe',(-2.895,-1.39,.8),(.293,.156,.165),'Black',.032,k)
 box('Cursor',(-2.895,-1.308,.892),(.052,.25,.038),'Signal',.006,k)
 for j in [-1,1]:box('Slide bracket',(-2.115+.958*j,-1.39,.74),(.086,.196,.203),'Brushed',.025)
