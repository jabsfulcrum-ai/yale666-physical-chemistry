"""Dedicated gas instruments for series.py. Coordinates use x, height, depth.
All moving groups share the controls in runtime/series.js and the 24 fps bake.
"""
code=sys.argv[-1]
row=next(z for z in json.loads((root/'model/series.json').read_text()) if z[0]==code)
_,topic,name,title,en,sub,LL,RR,*extra=row
frames=json.loads((root/('artifacts/bench/'+code+'.json')).read_text())
ranges={'ia':(350,500),'ib':(225,225),'ic':(25,350),'id':(17,1.5),'ie':(22,3)}
layout=json.loads((root/'model/gas-layout.json').read_text())[code]
X=layout['axis']
right_cell=X>0
# Castings, collars and service hardware are shared machining primitives.
def turn(x,lo,hi,r,tag='Chrome',z=0,ri=0,part='frame',label='Lathe',n=56):
 return ring(label,(x,(lo+hi)/2,z),r,hi-lo,tag,'y',ri,g=part,n=n,edge=min(.018,(hi-lo)*.15))
def block(x,y,z,w,h,d,m='Iron',label='Casting',e=.045,g='frame'):
 return box(label,(x,y,z),(w,h,d),m,e,g)
def tag(x,y,z,txt,w=1.1,h=.22):
 plate(txt,(x,y,z),w,h)
def hexseal(x,y,z,r=.16):
 turn(x,y-.064,y+.064,r,'Brushed',z,n=6)
 turn(x,y+.064,y+.104,r*.68,'Black',z,n=24)
def column(x,z,h,r=.09,lo=-1.73):
 turn(x,lo,h,r,'Chrome',z)
 for y in (lo+.08,h-.08):turn(x,y-.07,y+.07,r*1.62,'Steel',z)
def plinth(x,w,d,lo=-2.23,hi=-1.79,tag='Iron'):
 block(x,(lo+hi)/2,0,w,hi-lo,d,tag,'Bedplate',.082)
 block(x,hi+.031,0,w-.058,.062,d-.052,'Brushed','Machined land',.018)
 for q in (-1,1):
  for j in (-1,1):
   u=x+q*(w*.5-.34)
   turn(u,-2.45,lo+.026,.227,'Rubber',j*(d/2-.28),n=32)
   turn(u,-2.34,lo+.018,.23,'Chrome',j*(d/2-.28),n=32)
def tube(pts,m='Bronze',r=.045):
 pipe('Service • '+m,pts,r,m,radius=.145)
def collar(y,ro,thick,tag,ri=1.005):
 turn(X,y-thick/2,y+thick/2,ro,tag,ri=ri,n=96)
def scale(x,z,lo,hi,n=40,w=.258,rev=False):
 block(x,(lo+hi)/2,z,w,hi-lo+.16,.083,'Ivory','Scale carrier',.015)
 for i in range(n+1):
  l=w*(.86 if i%5==0 else .47)
  block(x+(-1 if rev else 1)*(w-l)/2,lo+(hi-lo)*i/n,z+.048,l,.017 if i%5==0 else .009,.01,'Ink','Division',.001)
def cell(skin,shoe,cap,seal,style):
 # 1.892 clear bore; active domain begins exactly at the face of the bottom shoe.
 turn(X,-1.73,-1.405,shoe,'Iron',n=style)
 turn(X,-1.405,-1.238,shoe-.06,'Brushed',n=style)
 turn(X,-1.238,-1.2,1.004,'Black',n=96)
 turn(X,-1.2,1.258,1.002,'Glass',ri=.946,label='Working bore',n=128)
 turn(X,1.258,1.41,cap,skin,n=style)
 collar(-1.136,1.06,.11,seal);collar(1.208,1.057,.093,seal)
 pivots['piston']=(X,.8,0)
 for h,w,r,mat in [(0,.059,.932,'Signal'),(.059,.073,.936,'Brushed'),(.132,.045,.936,'Black'),(.177,.076,.932,skin),(.253,.031,.819,'Steel')]:
  turn(X,.8+h,.8+h+w,r,mat,part='piston',label='Floating piston',n=96)
 turn(X,1.084,1.128,.355,'Chrome',part='piston',label='Hydraulic seat',n=8)
def gauge(x,y,r,idx,case,shape='round',z=.705):
 key=['left','right'][idx]
 unit={'ia':('p / kPa','T / K'),'ib':('p / kPa','p O2 / kPa'),'ic':('p / MPa','T / K'),'id':('p / MPa','Z'),'ie':('p / MPa','p r')}[code][idx]
 if shape=='square':
  block(x,y,z-.365,2*r,2*r,.6,case,'Meter block',.087)
  block(x,y,z-.053,1.876*r,1.876*r,.056,'Rubber','Seal',.021)
  block(x,y,z-.023,1.778*r,1.778*r,.043,'Porcelain','Enamel',.023)
  for i in (-1,1):
   for j in (-1,1):screw(x+i*r*.934,y+j*r*.932,z-.039,r=.035)
 else:
  sides={'round':96,'oct':8,'dodec':12}[shape]
  ring('Gauge shell',(x,y,z-.394),r,.675,case,n=sides,edge=.032)
  ring('Gland',(x,y,z-.075),r*.956,.116,'Chrome',n=sides)
  ring('Black seal',(x,y,z-.027),r*.907,.049,'Black',n=96)
  ring('Enamel',(x,y,z-.012),r*.864,.024,'Porcelain',n=96)
  for j in range(6):
   a=j*pi/3;screw(x+r*.892*sin(a),y+r*.892*cos(a),z+.002,r=.025)
 for j in range(101):
  a=(j-50)*pi/75
  h=r*(.134 if j%10==0 else .087 if j%5==0 else .048)
  u=.807*r-h/2
  mat='Signal' if code=='id' and idx and 66<=j<=67 else 'Ink'
  o=block(x+u*sin(a),y+u*cos(a),z+.008,r*(.02 if j%10==0 else .01),h,.012,mat,'Graduation',.001)
  o.rotation_euler.y=a
  if j%10==0:
   text(format(j*ranges[code][idx]/100,'.3g'),(x+.566*r*sin(a),y+.566*r*cos(a),z+.012),.117*r,'Ink')
 if code=='id' and idx:
  a=pi*2/9
  o=block(x+.633*r*sin(a),y+.633*r*cos(a),z+.013,.031,.102,.011,'Signal','Unity datum',.002);o.rotation_euler.y=a
 tag(x,y-.54*r,z+.016,unit,1.077*r,.208*r)
 pivots[key]=(x,y,z+.067)
 block(x,y+.277*r,z+.067,.032*r,1.04*r,.036,'Signal','Bourdon index',.006,key)
 block(x,y-.135*r,z+.067,.094,.178*r,.048,'Ink','Counterweight',.008,key)
 ring('Hub',(x,y,z+.095),.113*r,.104,'Brushed',g=key)
 screw(x,y,z+.158,key,r=.05)
def control(x,y,select=False,z=.682,ratio=1):
 k='selector' if select else 'wheel'
 pivots[k]=(x,y,z+.141)
 ring('Drive bezel',(x,y,z),.69*ratio,.15,'Brushed',n=64)
 ring('Recess',(x,y,z+.078),.642*ratio,.038,'Black',n=64)
 if select:
  for j,l in enumerate(('I','II','III')):
   a=(j-1)*pi/2
   text(l,(x+.528*ratio*sin(a),y+.528*ratio*cos(a),z+.108),.165*ratio,'Porcelain')
  ring('Commutator',(x,y,z+.196),.361*ratio,.217,'Chrome',g=k)
  ring('Switch face',(x,y,z+.307),.318*ratio,.061,'Iron',g=k)
  for j in range(20):
   a=j*pi/10
   ring('Knurl',(x+.349*ratio*cos(a),y+.349*ratio*sin(a),z+.203),.019,.135,'Steel',g=k,n=8)
  block(x,y+.21*ratio,z+.349,.051,.304*ratio,.041,'Signal','Index',.008,k)
  screw(x,y,z+.354,k)
 else:
  ring('Rim',(x,y,z+.227),.595*ratio,.13,'Iron',inner=.464*ratio,g=k,n=72,edge=.03)
  ring('Inlay',(x,y,z+.295),.579*ratio,.017,'Brushed',inner=.537*ratio,g=k,n=72)
  count={'ia':5,'ib':3,'ic':6,'id':4,'ie':3}[code]
  for j in range(count):
   a=j*2*pi/count
   o=block(x+.298*ratio*sin(a),y+.298*ratio*cos(a),z+.23,.081,.438*ratio,.101,'Brushed','Spoke',.012,k);o.rotation_euler.y=a
  ring('Boss',(x,y,z+.181),.165,.234,'Chrome',g=k,n=6)
  screw(x,y,z+.312,k)
  ring('Grip',(x,y+.518*ratio,z+.373),.075,.283,'Signal',g=k)
  screw(x,y+.518*ratio,z+.517,k,r=.045)
def bottle(x,z,r,top,label,tint):
 turn(x,-1.73,-1.50,r+.045,'Black',z)
 turn(x,-1.52,top-.46,r,'Brushed',z)
 for j in range(6):
  y=top-.46+.042*j
  turn(x,y,y+.047,r*sqrt(1-(j/6)**2),'Brushed',z,n=48)
 turn(x,top-.225,top+.02,r*.437,'Bronze',z,n=6)
 turn(x,top-.04,top+.06,r*.632,'Steel',z)
 turn(x,top-.858,top-.566,r+.012,tint,z)
 for y in (-1.31,top-.973):turn(x,y,y+.081,r+.032,'Iron',z)
 tag(x,.022,z+r+.008,label,r*1.74,.266)
def mast(x,top,z=-.36,w=.25):
 block(x,(top-1.73)/2,z,w,top+1.73,.358,'Iron','Strut')
 block(x,-1.62,z,w+.32,.222,.775,'Steel','Shoe')
def index_at(x,z,part='piston',width=.27):
 block(x,.8 if code!='ib' else .81,z,width,.039,.063,'Signal','Travelling index',.006,part)
if code=='ia':
 group=collection('02 • Calibrated isothermal press')
 # A crosshead on two ground guide columns marks the change of volume.
 plinth(0,3.856,2.54,-2.31,-1.79,'Steel')
 tag(0,-2.043,1.286,'P.C.  01.01    /    ISOTHERM',2.744,.304)
 cell('Steel',1.38,1.159,'Bronze',64)
 for q in (-1,1):
  x=1.397*q
  column(x,0,1.93,.106)
  hexseal(x,2.084,0,.192)
  turn(x,.77,1.09,.188,'Brushed',ri=.114,part='piston',n=48)
  block(q*1.159,.92,0,.19,.132,.214,'Iron','Crosshead',.02,'piston')
  # Separate round meters supported by sponsons rather than a single cabinet.
  xp=3.027*q
  plinth(xp,2.205,1.681,-2.198,-1.79,'Iron')
  block(xp,-.999,.012,1.714,1.481,1.254,'Iron','Sponson',.134)
  turn(xp,-.327,.25,.171,'Brushed')
  gauge(xp,.771,1.018,int(q>0),'Black','round' if q<0 else 'oct')
  control(xp,-.999,q>0)
  tube([(xp,.667,-.23),(xp,.667,-.896),(x,.667,-.896),(x,-1.488,-.896),(q*.931,-1.488,-.896)],'Bronze',.061)
  for j in range(4):
   screw(xp+(.736 if j%2 else -.736),-.99+(.565 if j<2 else -.565),.64,r=.046)
 turn(X,.863,.996,1.096,'Iron',ri=1.018,part='piston',n=96)
 turn(X,.816,.863,1.106,'Signal',ri=1.019,part='piston',n=96)
 block(0,1.907,0,3.367,.286,.862,'Iron','Reaction bridge',.069)
 tag(0,1.912,.443,'V / L',1.065,.191)
 turn(0,1.396,1.767,.464,'Brushed')
 turn(0,2.019,2.129,.405,'Chrome')
 turn(0,2.126,2.437,.274,'Steel',n=8)
 # Jacket confined to the fixed lower dead volume. Upper cylinder remains visible.
 for i in range(5):collar(-.999+i*.117,1.095,.073,'Bronze')
 for q in (-1,1):
  tube([(q*1.01,-.981,.19),(q*1.27,-.981,.19),(q*1.27,-1.55,.19)],'Chrome')
 scale(1.395,.26,-.197,.803,20,.268)
 index_at(1.259,.375,width=.286)
 block(1.124,.84,.203,.151,.096,.335,'Iron','Cursor mount',.009,'piston')
 for v,h in [(24,.8),(18,.3),(12,-.2)]:text(str(v),(1.687,h,.275),.116,'Ink')
 block(1.675,.304,.245,.305,1.17,.051,'Ivory','Numerals',.011)
if code=='ib':
 group=collection('02 • Dual gas charging bank')
 plinth(-1.635,5.81,1.75,-2.191,-1.79,'Brushed')
 plinth(X,2.805,2.819)
 tag(-.683,-1.991,.89,'P.C.  01.02   /   MIXER',2.88,.268)
 cell('Iron',1.328,1.19,'Black',12)
 for i in range(2):
  q=i*2-1;x=-3.977+i*1.01
  bottle(x,.032,.427,1.66-.355*i,('O2','N2')[i],('Signal','Black')[i])
  z=(-.387,.022)[i];h=2.304-i*.299
  tube([(x,1.63-.355*i,.032),(x,h,.032),(x+.364,h,z),(X+q*.397,h,z),(X+q*.397,1.361,z)],['Bronze','Chrome'][i],.064)
  ring('Isolator',(x,1.738-.355*i,.032),.156,.127,'Black',n=8)
  ring('Stop wheel',(x,1.738-.355*i,.178),.143,.116,'Signal' if i==0 else 'Steel',inner=.093,n=32)
  hexseal(X+q*.397,1.463,z,.146)
  gx=-1.661+i*1.98
  gauge(gx,.694,.944,i,'Iron','square')
  control(gx,-1.046,i==1,ratio=.923)
  column(X+1.088*q,-.381,1.477,.068)
  hexseal(X+1.088*q,1.508,-.381)
 block(-.671,.46,-.243,3.926,2.623,.751,'Brushed','Instrument rack')
 block(-.671,-.971,-.117,3.942,1.518,1.467,'Steel','Gas feed selector',.116)
 for h in (0,1):
  for i in range(8):block(-.681+(i-3.5)*.066,-1.385+h*.868,.629,.025,.168,.012,'Black','Louvers',.004)
 for i in range(2):
  block(-3.477,-1.256+1.993*i,-.417,2.249,.161,.284,'Steel','Bottle retention bar')
  tube([(-4.38,-1.256+1.993*i,-.352),(-4.38,-1.256+1.993*i,-.645),(-4.38,-1.737,-.645)],'Steel')
 turn(X,1.399,1.569,.228,'Chrome')
 scale(X+.946,.501,-.201,.798,20,.198)
 turn(X,.849,.912,1.033,'Signal',ri=1.009,part='piston',n=96)
 index_at(X+.838,.585,width=.208)
if code=='ic':
 group=collection('02 • Critical opalescence sight glass')
 plinth(-1.991,4.698,2.88,-2.305,-1.79,'Iron')
 plinth(2.198,3.682,1.898,-2.259,-1.79,'Steel')
 tag(-1.977,-2.058,1.454,'P.C.  01.03    /    CRITICAL CELL',3.683,.289)
 cell('Black',1.388,1.324,'Brushed',96)
 pivots['line']=(X,0,0)
 turn(X,-.013,.013,1.095,'Signal',ri=1.072,part='line',label='Meniscus',n=96)
 # Rectangular optical frame with illuminated background and chamber profile.
 block(X,.087,-1.168,2.778,3.635,.227,'Iron','Optical rail',.091)
 block(X,.022,-1.048,1.874,2.554,.029,'Ivory','Diffuser')
 for q in (-1,1):
  x=X+q*1.237
  block(x,.087,0,.284,3.636,1.396,'Steel','Pressure casing')
  block(x,.087,.697,.23,3.562,.042,'Brushed','Facing')
  for j in range(7):screw(x,-1.375+j*.48,.728,r=.062)
  tube([(x,-.909,-.421),(x+.239*q,-.909,-.421),(x+.239*q,1.644,-.421),(x,1.644,-.421)],'Bronze',.052)
 for y in (-1.39,1.556):
  block(X,y,.884,2.849,.335,.58,'Iron','Window lintel',.04)
  for q in (-1,1):screw(X+q*1.201,y,1.188,r=.092)
  block(X,y,1.196,1.884,.042,.029,'Brushed','Optical datum')
 for y in (1.452,1.556,1.661):
  turn(X,y,y+.058,.94,'Chrome')
 turn(X,1.71,1.892,.7,'Iron')
 turn(X,1.892,2.051,.405,'Brushed',n=8)
 # Coolant condenser at the left, with upper supply and lower return.
 x=-3.767
 turn(x,-1.734,1.871,.258,'Steel')
 for i in range(22):
  turn(x,-1.435+i*.14,-1.39+i*.14,.465,'Brushed',ri=.257,n=56)
 for y in (-1.601,1.722):
  turn(x,y-.096,y+.096,.388,'Iron',n=8)
  tube([(x,y,.205),(x,y,.503),(-3.103,y,.503),(-3.103,y,.235),(-2.89,y,.235)],'Bronze',.078)
 tube([(x,1.813,0),(x,2.32,0),(X,2.32,0),(X,2.021,0)],'Chrome',.067)
 # Separate vertical pressure/temperature bridge and optical controls.
 for x,y in [(.97,.213),(2.944,.288)]:
  mast(x,1.818,-.38,.375)
 block(.97,.045,-.08,1.678,3.543,1.417,'Iron','Thermostat controls',.186)
 for y,sel in [(.875,False),(-.814,True)]:control(.97,y,sel,ratio=.973)
 for j in range(2):
  gauge(2.936,1.259-1.982*j,.935,j,'Steel','round')
  tube([(.931,1.226-j*1.947,-.488),(2.94,1.226-j*1.947,-.488),(2.94,1.226-j*1.947,-.034)],'Chrome',.081)
 tag(2.209,-2.007,.962,'CO2   /   p - T',2.043,.247)
if code=='id':
 group=collection('02 • Compressibility comparison frame')
 # Concentric expansion bands identify the reference free volume. A graduated
 # traveling shoe registers the piston face against a fixed reduced volume scale.
 plinth(-.172,8.72,2.346,-2.241,-1.79,'Black')
 tag(-2.198,-2.017,1.19,'P.C.  01.04    /    REAL GAS',3.284,.292)
 cell('Brushed',1.237,1.171,'Iron',8)
 for q in (-1,1):
  column(X+q*1.33,-.383,1.983,.127)
  hexseal(X+q*1.33,2.062,-.383,.201)
  turn(X+q*1.33,.703,1.115,.23,'Black',-.383,.139,'piston')
  turn(X+q*1.33,.818,.914,.237,'Brushed',-.383,.139,'piston')
  block(X+q*1.073,.889,-.383,.154,.11,.144,'Chrome','Shoe',.017,'piston')
  block(X+q*.917,1.727,-.383,.99,.319,.495,'Steel','Press arm')
 turn(X,.829,.954,1.075,'Brushed',ri=1.012,part='piston',n=96)
 turn(X,1.406,1.996,.626,'Iron',-.164)
 for i in range(5):turn(X,1.461+i*.1,1.498+i*.1,.698,'Chrome',-.164)
 turn(X,1.996,2.193,.395,'Steel',-.164,n=6)
 turn(X,2.193,2.31,.201,'Signal',-.164,n=8)
 # Correction models are selected from the cabinet. The ideal Z=1 datum
 # is explicitly marked on the right meter independently of the needle.
 for i,x in enumerate((-3.272,-1.177)):
  gauge(x,.653,.967,i,'Brushed' if i else 'Black','dodec' if not i else 'square')
  mast(x,.964,-.129,.419)
  block(x,-1.017,.145,1.963,1.419,.963,'Black','Comparator deck',.113)
  control(x,-1.021,i==1,ratio=.926)
  h=2.17-i*.205;z=-.916+i*.19;tap=.793-i*.383
  tube([(x,.622,-.024),(x,.622,z),(x,h,z),(tap,h,z),(tap,1.728,z),(tap,1.728,-.499)],'Bronze' if i else 'Chrome',.057)
 for q in (-1,1):block(-2.226,-1.107,q*.094,1.823,.459,.292,'Steel','Register')
 scale(3.123,.021,-.899,.801,34,.372)
 block(3.123,.089,-.134,.543,3.657,.211,'Iron','Set rule')
 block(3.123,1.241,-.017,.414,.292,.034,'Porcelain','Scale label')
 text('V',(3.123,1.241,.012),.193,'Ink')
 index_at(2.969,.118,width=.464)
 block(2.85,.805,-.07,.121,.098,.343,'Signal','Contact',.012,'piston')
 for j,mode in enumerate(('b','a + b','IDEAL')):
  y=1.331-.917*j
  block(3.786,y,0,.643,.726,.618,'Brushed','Model key',.086)
  tag(3.786,y,.323,mode,.603,.223)
  tube([(3.736,y,-.272),(3.736,y,-.73),(3.195,y,-.73),(3.195,y,-.227)],'Steel',.043)
 tag(1.432,-2.006,1.19,'CH4    /    203 K',2.437,.236)
if code=='ie':
 group=collection('02 • Three indexed reference cartridges')
 plinth(-2.017,4.695,2.416,-2.275,-1.79,'Brushed')
 plinth(2.384,4.116,1.587,-2.198,-1.79)
 tag(-2.017,-2.031,1.228,'P.C.  01.05    /    REDUCED STATE',3.85,.307)
 cell('Steel',1.208,1.147,'Chrome',12)
 # Three discrete critical scales are attached to three gas references.
 for j,(label,temp,pc) in enumerate([('CH4','190.6','4.600'),('CO2','304.2','7.375'),('N2','126.2','3.390')]):
  x=-3.958+j*.628
  height=1.023+[.245,.608,0][j]
  bottle(x,.112,.252,height,label,'Steel')
  for y,v in [(-.49,temp),(-.804,pc)]:tag(x,y,.372,v,.536,.208)
  stop=X-.503+j*.503
  u=2.355-.232*j
  tube([(x,height,.112),(x,u,.112),(stop,u,.112),(stop,1.42,.112)],['Chrome','Bronze','Steel'][j],.047)
  hexseal(stop,1.439,.112,.132)
 tag(-3.319,-1.443,.452,'Tc K    /    pc MPa',1.787,.245)
 for y in (-1.166,.409):
  block(-3.291,y,-.181,2.082,.108,.324,'Iron','Bank retention')
 for q in (-1,1):
  column(X+q*1.094,-.21,1.376,.057)
  hexseal(X+q*1.094,1.432,-.21,.112)
  for i in range(5):collar((.997 if q>0 else -.981)+.045*i,1.059,.025,'Brushed')
 # A three-window bank maps p to reduced pressure via pc, with a matching
 # pair of round scales and a physical three-position indexing knob.
 block(2.343,.136,-.369,4.038,3.717,.631,'Iron','Normaliser',.131)
 for i,x in enumerate((1.338,3.349)):
  gauge(x,.26,.944,i,'Brushed','round')
  control(x,-1.176,i==1,z=.647,ratio=.784)
  block(x,-1.165,.241,1.924,1.104,.741,'Brushed','Control block',.084)
 for j,txt in enumerate(('I   CH4','II   CO2','III   N2')):
  x=1.067+1.271*j
  block(x,1.631,.094,1.161,.516,.386,'Steel','Calibration cassette',.043)
  tag(x,1.639,.304,txt,1.052,.298)
  for i in (-1,1):screw(x+i*.492,1.449,.295,r=.037)
 tag(2.396,-1.996,.815,'Tr   =   1.25',1.953,.222)
