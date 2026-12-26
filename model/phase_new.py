"""Phase equilibria and order parameter instruments. Axes here are web X/Y/Z.
Executed by series.py with the shared V2 machining and animation primitives.
"""
row=next(a for a in json.loads((root/'model/series.json').read_text()) if a[0]==code)
_,topic,name,title,en,sub,LL,RR,*extra=row
frames=json.loads((root/('artifacts/bench/'+code+'.json')).read_text())
cfg=json.loads((root/'model/phase-layout.json').read_text())[code]
X=cfg['axis'];right_cell=X>0
ranges={'va':((0,100),(0,1)), 'vc':((0,100),(0,100)), 'vd':((0,1600),(0,100)), 'xe':((0,100),(0,100)),'vf':((0,800),(0,100)),'vg':((0,1),(0,1)), 'xh':((0,400),(0,1))}
file=root/'model/heat_rigs.py'
module=ast.parse(file.read_text())
module.body=[v for v in module.body if isinstance(v,ast.FunctionDef) and v.name in ('barrel','bank','bed','foot','dial','ctrl','tube')]
exec(compile(module,str(file),'exec'))

def bolt(x,y,z):
 barrel('Washer',x,y-.015,y+.011,.088,'Chrome',z,n=28)
 barrel('Nut',x,y+.012,y+.082,.066,'Iron',z,n=6)
 barrel('Stud',x,y+.082,y+.10,.037,'Steel',z,n=18)

def flange(x,y,r,m='Brushed',z=0,n=12):
 barrel('Flange',x,y-.107,y,r,m,z,n=96)
 barrel('Gasket',x,y-.14,y-.107,r*.96,'Rubber',z,n=96)
 for i in range(n):
  a=i*pi*2/n
  bolt(x+(r-.128)*cos(a),y,z+(r-.128)*sin(a))

def lens(lo=-1.2,hi=1.01,r=1.002):
 barrel('Sight tube',X,lo,hi,r,'Glass',bore=r-.047,n=112)
 for y in (lo,hi):
  barrel('O ring',X,y-.031,y+.031,r+.045,'Rubber',bore=r-.052,n=96)
  barrel('Band',X,y-.022,y+.022,r+.057,'Chrome',bore=r+.041,n=96)

def split(r,level=0,g='line'):
 if g=='line':pivots[g]=(X,0,0)
 barrel('Phase index',X,level-.022,level+.022,r+.026,'Signal',g=g,bore=r,n=96)
 for j in [-1,1]:barrel('Face ring',X,level+j*.028-.006,level+j*.028+.006,r+.02,'Chrome',g=g,bore=r,n=96)

def xscale(x,y,z,w,labels,units,keys,mid=None):
 # Dual scales read against one shared ruler to compare coincident markers.
 bank(x,y,w+1.04,.746,.26,'Black',z-.13)
 for j in range(41):
  dx=x+w*(j/40-.5)
  for side in [-1,1]:
   h=.092 if j%10==0 else .062 if j%5==0 else .037
   box('Ruler',(dx,y+side*(.182-h/2),z+.036),(.013,h,.016),'Ivory',.001)
 for i,l in enumerate(units):text(l,(x+w*(i/(len(units)-1)-.5),y,z+.04),.095,'Ivory')
 for i,key in enumerate(keys):
  side=1-2*i;cy=y+.239*side;cx=x-w/2
  text(labels[i],(cx-.24,cy,z+.04),.126,'Ivory')
  box('Track',(x,cy,z+.04),(w+.194,.091,.046),'Black',.01)
  pivots[key]=(cx,cy,z+.079)
  box('Slider',(cx,cy,z+.08),(.139,.149,.067),'Signal' if i==0 else 'Porcelain',.011,key)
  box('Hairline',(cx,cy-side*.044,z+.119),(.013,.167,.01),'Ink',.002,key)
 if mid is not None:
  dx=x+w*(mid-.5)
  box('Arrest mark',(dx,y-.182,z+.065),(.021,.16,.047),'Signal',.004)
  text('364.6',(dx,y-.265,z+.04),.108,'Ivory')

def yruler(key,x,y,z,h,label,mat):
 bank(x,y+h/2,.412,h+.82,.24,'Iron',z-.12)
 for i in range(21):
  box('Division',(x+.074,y+h*i/20,z+.034),(.127 if i%5==0 else .066,.013,.013),'Porcelain',.002)
 text(label,(x,y+h+.196,z+.04),.114,'Ivory')
 text('0',(x+.102,y-.123,z+.04),.102,'Ivory')
 text('1',(x+.102,y+h+.076,z+.04),.102,'Ivory')
 box('Way',(x-.075,y+h/2-.074,z+.043),(.116,h+.28,.038),'Black',.008)
 pivots[key]=(x,y,z+.08)
 box('Index',(x-.08,y,z+.087),(.147,.111,.055),mat,.009,key)
 box('Line',(x+.024,y,z+.098),(.189,.018,.049),mat,.005,key)
 box('Pocket',(x,y-.214,z+.119),(.329,.178,.059),'Steel',.018)
 screw(x,y-.208,z+.165,r=.034)

def vle():
 bed(8.56,-1.96,.389,2.53)
 bank(-3.05,.012,2.317,4.013)
 for i,y in enumerate([1.007,-.972]):dial(i,-3.05,y,.922,'round',.707)
 bank(2.94,-.405,1.95,3.11,1.34,'Black')
 ctrl(2.94,.432,'selector',.365,.801);ctrl(2.94,-.918,'wheel',.662,.801)
 plate('VLE   /   B',(2.94,1.014,.711),1.27,.196)
 # Sealed reflux head. Two takeoffs at different heights return to comparison rails.
 barrel('Heating mantle',X,-1.96,-1.299,1.171,'Iron')
 for i in range(5):barrel('Fin',X,-1.872+i*.105,-1.84+i*.105,1.245,'Brushed',bore=1.144)
 flange(X,-1.197,1.22);lens();split(1.018,-.1,'frame')
 flange(X,1.153,1.215)
 barrel('Vapour dome',X,1.13,1.35,.753,'Chrome')
 for j in range(6):barrel('Condenser',X,1.346+j*.098,1.436+j*.098,.64-j*.055,'Bronze')
 barrel('Cap',X,1.912,2.042,.331,'Iron',n=8)
 for j in (-1,1):
  x=X+1.422*j
  barrel('Brace',x,-1.96,1.656,.066,'Chrome')
  barrel('Retainer',x,-1.95,-1.733,.145,'Steel',n=8)
  tube([(X+j*.939,-.1+.61*j,-.374),(x,-.1+.61*j,-.374),(x,1.741,-.374),(x,1.741,.955)],'Bronze',.057)
 xscale(X,1.84,1.087,2.58,('xB','yB'),['0','.25','.5','.75','1'],['moveXliquid','moveXvapour'])
 for j in [-1,1]:
  tube([(X+j*1.1,-1.567,-.44),(X+j*1.695,-1.567,-.44),(X+j*1.695,.13,-.44),(j*2.65,.13,-.44)],'Steel',.086)
 tube([(X,2.012,0),(X,2.38,0),(2.938,2.38,0),(2.938,1.14,0)],'Chrome',.095)
 for j in range(7):barrel('Return cooler',2.938,1.26+j*.121,1.323+j*.121,.284,'Iron')
if code=='va':vle()

def decanter():
 # Independent support saddle under the separator. Sampling taps at two heights.
 bed(8.66,-1.956,.42,2.45,'Steel')
 for j in (-1,1):
  x=X+1.376*j
  barrel('Guide',x,-1.96,1.52,.106,'Chrome',-.28)
  barrel('Clamp',x,-1.963,-1.645,.193,'Iron',-.28,n=8)
  barrel('Clamp',x,1.063,1.345,.164,'Iron',-.28,n=8)
  bolt(x,1.517,-.28)
  yruler('moveYlean' if j<0 else 'moveYrich',x,-1.211,.664,2.24,'w I' if j<0 else 'w II','Porcelain' if j<0 else 'Signal')
  for h in [-1.333,1.257]:
   box('Slide rail',(x,h,.142),(.165,.123,.883),'Steel',.011)
   box('Collar',(x-.178*j,h,-.27),(.534,.127,.23),'Brushed',.012)
  y=-.12-.66*j
  tube([(X+j*.693,y,-.62),(x+.37*j,y,-.62),(x+.37*j,-1.564,-.62),(x+.37*j,-1.564,.316)],'Chrome',.063)
  barrel('Outlet',x+.37*j,-1.446,-1.126,.119,'Iron',-.62,n=8)
  ring('Tap',(x+.37*j,-1.323,-.344),.057,.636,'Chrome')
  ring('Knob',(x+.37*j,-1.323,-.008),.108,.17,'Black',n=8)
 barrel('Drain receiver',X,-1.961,-1.332,.464,'Brushed')
 barrel('Bottom shield',X,-1.577,-1.2,1.169,'Iron')
 barrel('Ledge',X,-1.256,-1.213,1.202,'Chrome')
 plate('LLE   /   B',(X,-1.389,1.174),1.128,.199)
 lens();split(1.067)
 barrel('Collar',X,1.035,1.275,1.135,'Steel')
 for j in range(7):barrel('Head',X,1.271+j*.08,1.36+j*.08,1.033-.105*j,'Brushed')
 barrel('Fill',X,1.82,2.03,.262,'Chrome')
 barrel('Closure',X,2.03,2.234,.338,'Iron',n=8)
 # Instrument bridge with exposed pipework below the square meters.
 bank(1.84,.756,4.614,2.26,1.01,'Iron')
 bank(1.84,-1.165,4.61,1.587,1.51,'Brushed')
 for i,x in enumerate([.738,2.946]):
  dial(i,x,.746,.982,'rect',.816)
  ctrl(x,-1.158,['selector','wheel'][i],[.36,.612][i],.894)
 for j in range(6):
  box('Intake',(1.714,-1.58+.156*j,.799),(.71,.053,.069),'Ink',.008)
 tube([(X+.206,1.778,0),(-.333,1.778,0),(-.333,1.121,0)],'Bronze',.069)
 tube([(X+.212,1.917,-.16),(-.119,1.917,-.16),(-.119,1.635,-.16)],'Chrome',.052)

def furnace():
 # Split consoles with narrow lower bases and flared crucible in centre.
 bed(8.63,-1.938,.44,2.46)
 for j in [-1,1]:
  x=j*3.03
  bank(x,-1.119,1.835,1.631,1.412,'Iron')
  box('Round saddle',(x,-.426,-.156),(1.429,.616,1.32),'Brushed',.104)
  ring('Case',(x,.682,.018),1.167,1.273,'Steel',n=96,edge=.061)
  dial(int(j==1),x,.678,1.112,'round',.835)
  ctrl(x,-1.111,'selector' if j==-1 else 'wheel',.403 if j<0 else .654,.826)
  for a in [0,1]:
   # electrically insulated twin thermocouple leads
   x1=j*(.536+.29*a)
   barrel('Ceramic sheath',x1,1.33,1.953,.122,'Ivory',-.141,n=40)
   barrel('Socket',x1,1.769,1.93,.155,'Steel',-.141,n=8)
   tube([(x1,1.932,-.141),(x1,2.36-.173*a,-.141),(x-j*.414*a,2.36-.173*a,-.141),(x-j*.414*a,1.419,-.141)],'Bronze' if a else 'Chrome',.053)
  for i in range(9):
   box('Graphite fin',(j*(1.21+.033*i),-1.111+.244*i,0),(.493,.14,1.902),'Black',.026)
  box('Furnace wall',(j*1.147,-.105,0),(.354,2.245,2.037),'Iron',.035)
  for i in range(6):screw(j*1.143,-1.063+i*.389,1.033,r=.05)
 bank(0,-1.575,3.044,.735,1.976,'Black')
 for side in [-1,1]:
  box('Inspection window',(0,-.1,side*.932),(1.962,2.211,.055),'Glass',.024)
 box('Hearth',(0,-1.203,0),(3.527,.118,2.19),'Brushed')
 box('Refractory',(0,1.131,0),(3.612,.242,2.273),'Iron',.05)
 box('Heat shield',(0,1.294,0),(3.342,.12,2.14),'Brushed')
 for j in [-1,1]:
  for i in range(4):bolt(j*1.381,1.356,-.854+i*.574)
 pivots['line']=(0,0,0)
 box('Solidification front',(0,0,1.168),(1.935,.041,.031),'Signal',.008,'line')
 for j in (-1,1):box('Index shoe',(.954*j,0,1.168),(.096,.127,.048),'Chrome',.008,'line')
 xscale(0,1.747,1.118,2.56,('T',),['0','400','800','1200','1600'],['moveXcool'],364.6/1600)
if code=='vc':decanter()
if code=='vd':furnace()

def peritectic():
 # C-frame hot stage with separate high- and low-temperature heater blocks.
 bed(8.56,-1.954,.409,2.576,'Brushed')
 bank(-2.988,.092,2.291,4.082,1.419,'Black')
 for i,h in enumerate([1.092,-.912]):dial(i,-2.96,h,.915,'rect',.903)
 bank(-.988,-.343,1.635,3.234,1.107,'Steel')
 ctrl(-.981,.445,'selector',.342,.683);ctrl(-.981,-.914,'wheel',.637,.683)
 plate('L + B',( -.98,1.026,.603),1.035,.168)
 # Vertical translation marks amount formed during the 55 degree arrest only.
 yruler('moveYreaction',.262,-1.226,1.09,2.46,'C55','Signal')
 box('Stanchion',(.274,.044,-.021),(.637,3.994,1.705),'Iron',.069)
 box('Engraved rail',(.261,.037,.849),(.525,3.391,.28),'Black',.042)
 for i in range(6):box('Vent',(.268,-1.84+.037*i,.851),(.371,.018,.026),'Ink',.003)
 bank(1.989,-1.64,2.935,.626,2.232,'Iron')
 box('Headstock',(1.896,1.806,-.048),(3.854,.58,1.882),'Steel',.086)
 for i in range(11):
  box('Vent',(1.246+i*.214,1.792,.896),(.08,.279,.026),'Black',.012)
 plate('55 C',(.487,1.766,.917),.776,.222)
 for a in (-1,1):
  box('Jaw',(X,-.09+a*1.302,.014),(2.412,.231,2.19),'Black',.035)
  box('Face',(X,-.09+a*1.18,.014),(2.259,.118,2.062),'Chrome',.021)
  for j in (-1,1):
   for i in range(4):screw(X+j*(.419+i*.203),-.09+a*1.304,1.117,r=.044)
 barrel('Pressure pad',X,1.313,1.698,.669,'Iron')
 barrel('Retort',X,-1.21,1.04,.999,'Glass',bore=.95,n=112)
 split(1.011)
 for band in range(2):
  h=-.636+band*1.105
  for i in range(6):
   # Hood is cut away toward viewer, keeping the entire moving phase boundary visible.
   q=ring('Cutaway heater',(X,h-.423+.163*i,0),1.239,.123,'Brushed' if band else 'Bronze',axis='y',inner=1.071,n=64,span=pi*1.2)
   q.rotation_euler.z=pi*.4
  ring('Junction',(3.281,h,-.36),.193,.463,'Black',axis='x',n=8)
  tube([(3.472,h,-.36),(4.044,h,-.36),(4.044,1.831 if band else -1.658,-.36),(3.286,1.831 if band else -1.658,-.36)],'Bronze' if band else 'Chrome',.087)
  for i in range(4):
   y=h+(.304+.178*i)*(1 if band else -1)
   barrel('Insulator',4.044,y,y+.134,.136,'Ivory',-.36,n=28)
 for j in [-1,1]:bolt(X+j*1.475,2.097,.36)
if code=='xe':peritectic()

def solution():
 # Directional freezing on a finned chill, paired solid/liquid Bi readouts.
 bed(8.596,-1.976,.399,2.459,'Iron')
 barrel('Copper chill',X,-1.98,-1.231,1.097,'Bronze')
 for j in range(6):
  y=-1.943+.111*j
  box('Heat sink',(X,y,0),(3.339-j*.083,.069,2.334-j*.046),'Brushed',.019)
 barrel('Face',X,-1.287,-1.203,1.202,'Black')
 lens(r=.981);split(1.042)
 barrel('Heater',X,1.028,1.824,1.213,'Black')
 for j in range(7):
  y=1.092+j*.101
  barrel('Inductor',X,y,y+.078,1.256,'Bronze',bore=1.186,n=96)
 flange(X,1.897,1.306)
 barrel('Bushing',X,1.884,2.08,.677,'Steel')
 barrel('Cartridge',X,2.076,2.314,.486,'Chrome',n=12)
 barrel('Seal',X,2.301,2.405,.35,'Black',n=8)
 for j in [-1,1]:
  x=X+j*1.468
  barrel('Tie',x,-1.969,2.057,.097,'Steel',-.107)
  for y in [-1.506,1.602]:
   box('Yoke',(x-j*.205,y,-.104),(.624,.271,.368),'Iron',.023)
   box('Tongue',(x,y,.338),(.194,.123,1.069),'Iron',.014)
  yruler('moveYsolid' if j<0 else 'moveYliquid',x,-1.18,.964,2.28,'S Bi' if j<0 else 'L Bi','Porcelain' if j<0 else 'Signal')
  bolt(x,2.057,-.107)
  tube([(X+j*.65,1.19,-.876),(X+j*1.928,1.19,-.876),(X+j*1.928,-1.698,-.876),(X+j*1.266,-1.698,-.876)],'Bronze',.068)
 # Independent indicator pods on a common insulated carriage.
 bank(1.963,-1.175,4.291,1.61,1.319,'Black')
 for i,x in enumerate([.836,3.055]):
  ring('Pod',(x,.732,-.028),1.083,1.317,'Steel',n=88,edge=.076)
  ring('Collar',(x,.732,.42),1.092,.086,'Chrome',n=88)
  dial(i,x,.736,1.028,'round',.786)
  box('Rest',(x,-.355,-.108),(1.265,.374,1.018),'Iron',.051)
  ctrl(x,-1.134,['selector','wheel'][i],[.362,.645][i],.786)
  tube([(x,1.61,-.161),(x,2.013,-.161),(.083,2.013,-.161),(.083,-.97,-.161)],'Chrome',.067) if i else None
 for i in range(5):
  ring('Jack',(1.906,-1.526+.192*i,.711),.078,.114,'Chrome',n=8)
  ring('Jack hole',(1.906,-1.526+.192*i,.768),.051,.021,'Black')
if code=='vf':solution()

def extractor():
 # Three independent mass indicators above an extraction chamber with lower tap.
 bed(8.59,-1.982,.386,2.475,'Brushed')
 bank(-1.849,-.746,4.637,2.454,1.094,'Black')
 for j,x in enumerate([-2.979,-.718]):
  dial(j,x,-.689,1.027,'round',.757)
  bank(x,1.031,1.787,1.343,1.062,'Iron')
  ctrl(x,1.028,['selector','wheel'][j],[.337,.56][j],.662)
  ring('Flange',(x,1.738,0),.276,.132,'Chrome',axis='y')
  tube([(x,1.812,0),(x,1.998,0),(x+(-1 if j else 1)*1.132,1.998,0)],'Steel',.103)
 box('Manifold',(-1.855,.263,.64),(1.44,.212,.144),'Steel',.037)
 plate('MASS   /   ABC',(-1.855,.27,.715),1.369,.171)
 for i in range(6):box('Louver',(-1.855,.573+i*.153,.159),(.475,.063,.35),'Iron',.012)
 box('Backplane',(-1.855,1.008,-.139),(.556,1.319,.276),'Steel',.018)
 tube([(-.78,1.99,0),(.151,1.99,0),(.151,.361,0),(.718,.361,0),(.718,1.159,0),(1.319,1.159,0)],'Bronze',.078)
 # Sealed graduated fraction cylinders, not volumetric feed meters.
 for i,c in enumerate('ABC'):
  x=X+(i-1)*.883;k='moveY'+c
  barrel('Fraction guide',x,1.267,2.291,.286,'Glass',bore=.242,n=64)
  barrel('Indicator rod',x,1.229,2.335,.053,'Steel')
  barrel('Top cap',x,2.286,2.393,.329,'Iron')
  barrel('Bleed',x,2.387,2.47,.126,'Chrome',n=8)
  barrel('Valve body',x,1.142,1.293,.321,'Steel')
  pivots[k]=(x,1.355,0)
  barrel('Mass float',x,1.312,1.398,.219,['Black','Porcelain','Signal'][i],g=k,bore=.064)
  barrel('Float index',x,1.344,1.366,.231,'Chrome',g=k,bore=.198)
  for j in range(11):
   box('Fraction mark',(x-.16,1.355+.085*j,.27),(.177 if j%5==0 else .083,.015,.019),'Black',.002)
  plate(c,(x,1.135,.857),.483,.179)
 box('Header',(X,1.113,0),(3.11,.185,1.709),'Brushed',.029)
 for j in [-1,1]:
  x=X+j*1.432
  barrel('Rail',x,-1.986,1.216,.093,'Steel')
  barrel('Ferrule',x,-1.969,-1.693,.164,'Black',n=8)
  bolt(x,1.213,.0)
  tube([(x,-1.319,0),(x-.27*j,-1.319,0),(X,-1.319,0)],'Steel',.069)
 # Wide clear section; orange band hides in the full-radius lower collector.
 lens(r=1.178);split(1.245)
 barrel('Seat',X,-1.548,-1.2,1.317,'Iron')
 barrel('Bottom edge',X,-1.591,-1.529,1.264,'Chrome')
 barrel('Drain',X,-1.855,-1.574,.191,'Brushed',n=8)
 ring('Drain valve',(X,-1.756,.373),.121,.821,'Steel')
 ring('Ball valve',(X,-1.756,.825),.158,.136,'Black',n=8)
 box('Grip',(X,-1.765,.931),(.553,.086,.07),'Chrome',.018)
if code=='vg':extractor()

def magnetometer():
 # Passive zero-field pickup head. The scale overlays the set Curie point and
 # actual temperature while the animated finite lattice shows population imbalance.
 bed(8.411,-1.977,.409,2.288,'Iron')
 for j in (-1,1):
  x=j*3.067
  ring('Shield',(x,.119,0),1.118,1.356,'Black',n=112,edge=.081)
  ring('Guard',(x,.119,.315),1.148,.166,'Chrome',n=112)
  dial(int(j>0),x,.115,1.057,'round',.837)
  barrel('Meter stand',x,-1.976,-.816,.342,'Chrome')
  barrel('Base ferrule',x,-1.976,-1.778,.504,'Black',n=12)
  barrel('Saddle',x,-1.172,-.831,.489,'Steel')
  bank(j*1.737,-1.313,1.306,1.329,1.352,'Steel')
  ctrl(j*1.737,-1.319,'selector' if j<0 else 'wheel',.308 if j<0 else .515,.804)
  for i in range(2):
   x1=j*(1.887+.154*i)
   tube([(j*1.68,1.767-.121*i,-.209),(j*3.066,1.767-.121*i,-.209),(j*3.066,1.103,-.209)],'Brushed' if i else 'Bronze',.057)
   tube([(j*.773,(-1 if i else 1)*1.107,-.212),(x1,(-1 if i else 1)*1.107,-.212),(x1,.112,-.212),(j*2.432,.112,-.212)],'Chrome',.052)
  # independent opposed sensing windings along the specimen axis
  y=j*1.157+.034
  barrel('Coil former',0,y-.256,y+.256,.856,'Black')
  for a in [-1,1]:
   barrel('Bobbin cheek',0,y+.226*a-.045,y+.226*a+.045,.979,'Steel')
  for i in range(8):
   h=y-.1815+.046*i
   barrel('Pickup winding',0,h,h+.037,.921,'Bronze',bore=.814,n=96)
 barrel('Sample sheath',0,-.861,.914,.766,'Glass',bore=.701,n=96)
 for j in [-1,1]:
  x=1.184*j
  barrel('Guide',x,-.766,1.569,.068,'Chrome',-.317)
  barrel('Thermal standoff',x,.914,1.312,.141,'Ivory',-.317)
  box('Beam',(x,1.588,.036),(.141,.123,1.051),'Steel',.012)
 barrel('Heat stage',0,-1.976,-1.351,.656,'Iron')
 for i in range(4):barrel('Heat fin',0,-1.888+.111*i,-1.833+.111*i,.814,'Brushed')
 barrel('Top flange',0,1.389,1.62,.602,'Chrome')
 xscale(0,1.862,.812,2.78,('Tc','T'),['200','250','300','350','400'],['moveXcurie','moveXsample'])
 plate('M   /   M200',(0,-1.677,.834),1.154,.209)
if code=='xh':magnetometer()
