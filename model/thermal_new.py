"""Constant-volume calorimeter, melting bath, bomb calorimeter, pressure servo.
Evaluated inside series.py. All coordinates and pivots use the web Y-up basis.
"""
row=next(a for a in json.loads((root/'model/series.json').read_text()) if a[0]==code)
_,topic,name,title,en,sub,LL,RR,*extra=row
frames=json.loads((root/('artifacts/bench/'+code+'.json')).read_text())
X=json.loads((root/'model/thermal-layout.json').read_text())[code]['axis']
right_cell=code in ('hd','hj')
ranges={'hd':((300,380),(0,900)), 'he':((0,13.34),(0,100)), 'hh':((0,3),(0,4.2)), 'hj':((0,3),(0,1.2))}
source=root/'model/heat_rigs.py'
tree=ast.parse(source.read_text())
tree.body=[n for n in tree.body if isinstance(n,ast.FunctionDef)]
exec(compile(tree,str(source),'exec'))
def side_scale(x,y,z,key,span,divs,label):
 box('Gauge back',(x,y+span/2+.09,z),(.393,span+.43,.1),'Iron',.029)
 box('Rule',(x,y+span/2,z+.055),(.301,span+.18,.022),'Porcelain',.008)
 for j in range(divs+1):
  w=.122 if j%5==0 else .068
  box('Etch',(x-.144+w*.5,y+j*span/divs,z+.073),(w,.011,.012),'Ink',.002)
 pivots[key]=(x,y,z+.091)
 box('Cursor',(x-.099,y,z+.091),(.184,.037,.028),'Signal',.007,key)
 box('Sleeve',(x-.189,y,z+.045),(.043,.13,.119),'Steel',.009,key)
 plate(label,(x,y+span+.235,z+.069),.646,.193)
def hexbolt(x,y,z,r=.067):
 barrel('Washer',x,y-.008,y+.019,r*1.36,'Steel',z,n=24)
 barrel('Cap screw',x,y+.018,y+.089,r,'Chrome',z,n=6)
def cooler(x,y,z,n=6):
 for j in range(n):box('Louvre',(x-.095*(n-1)+.19*j,y,z),(.096,.241,.057),'Ink',.023)
group=collection('02 • '+en+' / transducer')
if code=='hd':
 LL,RR='T / K','Q / J'
 bed(8.65,-1.71,.43,2.65)
 # Horizontal fixed-volume glass tube. Both clamped endcaps rest on fixed saddles.
 Y=-.23
 ring('Sight barrel',(X,Y,0),.988,3.56,'Glass','x',.934,n=128)
 for side in (-1,1):
  L=X+side*1.943
  box('Saddle',(L,-1.285,0),(.39,.87,1.297),'Iron',.06)
  box('Saddle flange',(L,-1.614,0),(.576,.192,1.92),'Steel',.03)
  for sg in (-1,1):hexbolt(L,-1.521,.811*sg)
  for d,r,w,m in [(1.77,1.012,.064,'Rubber'),(1.835,1.114,.12,'Chrome'),(1.978,1.105,.192,'Iron'),(2.083,.975,.062,'Steel'),(2.168,.829,.142,'Brushed')]:
   ring('Blind flange',(X+d*side,Y,0),r,w,m,'x',n=96,edge=.019)
  for j in range(16):
   a=2*pi*j/16
   ring('Stud',(X+2.134*side,Y+.947*cos(a),.947*sin(a)),.067,.089,'Chrome','x',n=6)
  for j in range(4):
   ring('Heater tape',(X+side*(1.314+.11*j),Y,0),1.044,.074,'Bronze','x',.989,n=96)
  for j in range(2):
   x=X+side*(1.314+.33*j)
   barrel('Terminal insulator',x,.784,1.056,.091,'Porcelain')
   barrel('Binding nut',x,1.039,1.103,.068,'Chrome',n=6)
   tube([(x,1.103,0),(x,1.242,0),(x,1.242,-1.191),(x,-1.722,-1.191)],'Black' if j else 'Bronze',.031)
  barrel('Readout stand',L,.804,1.865,.08,'Brushed')
  barrel('Clamping collar',L,.838,.968,.146,'Steel',n=6)
 box('Linear readout',(X,1.714,0),(4.358,.674,.388),'Iron',.064)
 box('Readout recess',(X,1.715,.207),(4.142,.487,.054),'Chrome',.019)
 box('Readout ceramic',(X,1.715,.243),(4.038,.423,.029),'Porcelain',.009)
 for j in range(81):
  x=X-1.6+.04*j
  box('Kelvin scale',(x,1.575+(.043 if j%10==0 else 0),.263),(.012,.164 if j%10==0 else .078,.014),'Ink',.001)
  if j%10==0:text(str(300+j),(x,1.802,.266),.131,'Ink')
 text('K',(X+1.87,1.71,.266),.175,'Ink')
 pivots['moveXTemp']=(X-1.6,1.58,.3)
 box('Thermal index',(X-1.6,1.58,.3),(.046,.322,.051),'Signal',.007,'moveXTemp')
 box('Index foot',(X-1.6,1.406,.236),(.166,.088,.192),'Steel',.014,'moveXTemp')
 # Independent rear tie-bars leave the front sightline clear.
 for sgn in (-1,1):
  ring('Tie bar',(X,Y+sgn*.525,-.973),.045,3.688,'Steel','x')
 bank(-2.59,.023,3.186,3.47,1.423,'Iron')
 for j in range(2):dial(j,-3.33+1.48*j,.876,.683,'square',.94)
 ctrl(-3.31,-.88,'selector',.337,.851);ctrl(-1.91,-.885,'wheel',.469,.851)
 plate('C v',( -3.31,-.257,.765),.82,.205)
 plate('HEAT',(-1.91,-.257,.765),.82,.205)
 cooler(-2.59,1.667,.743,11)
elif code=='he':
 LL,RR='Q / kJ','ICE / g'
 # The ten-division decimals collided near the top of the Q dial. Keep all
 # 100 tick marks, engraving one value every 20 divisions on this dial only.
 engrave=text
 def text(label,xyz,size,tag,g='frame'):
  if xyz[0]<-2 and label.replace('.','').isdigit():
   j=round(100*float(label)/13.34)
   if j%20: return
   label=format(13.34*j/100,'.5g')
   size*=.91
  engrave(label,xyz,size,tag,g)
 bed(8.61,-1.734,.396,2.714,'Steel')
 # An open rectangular tank with a fitted floating raft. No driven piston.
 box('Heater tray',(0,-1.506,0),(4.174,.447,2.299),'Iron',.079)
 box('Insulating board',(0,-1.246,0),(3.963,.092,2.145),'Porcelain',.023)
 for j in range(13):
  x=(j-6)*.294
  ring('Heater hairpin',(x,-1.348,1.145),.04,.115,'Bronze',n=16)
  if j%2==0 and j<12:tube([(x,-1.348,1.181),(x,-1.348,1.265),(x+.294,-1.348,1.265),(x+.294,-1.348,1.181)],'Bronze',.033)
 for sg in (-1,1):
  box('Sight window',(0,-.022,sg*.976),(3.804,2.361,.05),'Glass',.011)
  box('End window',(sg*1.93,-.022,0),(.056,2.361,2.014),'Glass',.011)
  for i in (-1,1):
   box('End stile',(sg*1.961,-.011,i*1.006),(.125,2.406,.132),'Chrome',.024)
   box('Hinge',(sg*1.961,1.16,i*1.006),(.206,.177,.208),'Steel',.027)
   hexbolt(sg*1.961,1.237,i*1.006,.051)
  box('Rolled lip',(0,1.12,sg*.979),(3.91,.098,.128),'Brushed',.026)
  box('Rolled return',(sg*1.931,1.12,0),(.088,.098,1.921),'Brushed',.022)
  for j in range(21):
   w=.218 if j%5==0 else .087
   box('Graduation',(sg*(1.89-w/2),-1.2+.1*j,1.019),(w,.015,.016),'Ivory',.003)
 pivots['core']=(0,0,0)
 # Recessed seams distinguish the ice from a seamless polished metal head.
 for x,w in [(-1.42,.932),(-.463,.956),(.533,1.018),(1.47,.83)]:
  for j in (0,1):
   box('Floating ice',(x,0,.474 if j else -.474),(w,1,.939),'Porcelain' if j else 'Ivory',.048,'core')
 pivots['moveYWater']=(0,-1.2,1.048)
 for sg in (-1,1):
  box('Ice underside index',(sg*1.682,-1.2,1.048),(.428,.042,.037),'Signal',.007,'moveYWater')
 # The constant water line is the displaced volume of the entire 100 g charge.
 box('Water level',(0,-1.2+2/1.072,1.023),(3.757,.014,.016),'Steel',.003)
 for j,sg in enumerate((-1,1)):
  x=sg*3.206
  bank(x,-.189,1.876,3.106,1.199,'Iron')
  dial(j,x,.775,.808,z=.851)
  ctrl(x,-.935,'wheel' if j==0 else 'selector',.516 if j==0 else .391,.734)
  plate('Q IN' if j==0 else 'ICE LOAD',(x,-.224,.649),1.016,.202)
  barrel('Display post',sg*1.371,-1.734,2.019,.089,'Steel',-1.191)
  barrel('Display collar',sg*1.371,1.383,1.539,.124,'Brushed',-1.191)
 box('Temperature display',(0,1.85,-1.184),(3.212,.67,.305),'Iron',.049)
 box('Thermometer border',(0,1.85,-1.011),(3.039,.531,.086),'Chrome',.023)
 box('Thermometer inset',(0,1.85,-.961),(2.958,.452,.027),'Black',.014)
 text('273.15  K',(0,1.852,-.942),.394,'Porcelain')
 for sg in (-1,1):screw(1.329*sg,1.852,-.939,r=.053)
 tube([(-1.373,1.914,-1.187),(-1.715,1.914,-1.187),(-1.715,-1.419,-1.187),(-1.715,-1.419,-1.045)],'Black',.038)
elif code=='hh':
 LL,RR='n / mmol','Q / kJ'
 bed(8.37,-1.759,.431,3.48)
 # Steel oxygen bomb carried by the lid, inside a wider jacket of stirred water.
 barrel('Bath pedestal',X,-1.765,-1.473,1.712,'Iron',n=112)
 barrel('Insulating base',X,-1.475,-1.198,1.638,'Brushed',n=112)
 barrel('Bath wall',X,-1.2,.82,1.684,'Glass',bore=1.627,n=128)
 for y in (-1.223,.768):
  barrel('Seal',X,y-.055,y+.055,1.695,'Rubber',bore=1.624,n=112)
  barrel('Band',X,y-.023,y+.023,1.712,'Chrome',bore=1.692,n=112)
 barrel('Bath surface',X,.608,.627,1.621,'Glass',bore=.793,n=112)
 barrel('Oxygen bomb',X,-.978,.911,.771,'Steel',n=112)
 for y in (-.855,.35,.5):barrel('Reinforcement',X,y-.048,y+.048,.797,'Chrome',n=112)
 barrel('Bottom plug',X,-1.039,-.97,.703,'Iron',n=112)
 plate('O2',(X,-.247,.782),.409,.234)
 barrel('Lid',X,.809,1.034,1.72,'Iron',n=128)
 barrel('Rim',X,.819,.886,1.737,'Brushed',bore=1.711,n=112)
 for j in range(14):
  a=2*pi*(j+.5)/14
  hexbolt(X+1.576*cos(a),1.024,1.576*sin(a))
 for y,h,r,m in [(1.03,.118,.91,'Brushed'),(1.14,.222,.864,'Iron'),(1.334,.076,.892,'Chrome'),(1.389,.109,.66,'Steel')]:
  barrel('Pressure closure',X,y,y+h,r,m,n=96)
 for j in range(28):barrel('Lock lug',X+.868*cos(j*pi/14),1.14,1.339,.032,'Brushed',.868*sin(j*pi/14),n=10)
 # Two separate insulated feedthroughs route ignition leads behind the vessel.
 for j in (-1,1):
  x=X+.391*j
  barrel('Ignition nut',x,1.47,1.585,.162,'Chrome',.083,n=6)
  barrel('Ignition ceramic',x,1.579,1.936,.11,'Porcelain',.083)
  for l in range(4):barrel('Rib',x,1.629+l*.072,1.657+l*.072,.131,'Porcelain',.083)
  barrel('Cap',x,1.924,2.01,.095,'Signal' if j>0 else 'Black',.083)
  z=-1.837+j*.067
  tube([(x,2.01,.083),(x,2.253,.083),(x,2.253,z),(x,-.531,z),(1+j*.133,-.531,z),(1+j*.133,-.531,-.453)],'Black' if j<0 else 'Bronze',.043)
 # Stirring motor has its own off-centre spindle. Blades sweep r=0.293.
 A=X+1.197
 pivots['rotor']=(A,0,0)
 barrel('Impeller spindle',A,-1.028,1.237,.064,'Chrome',g='rotor')
 for y in (-.906,-.398):
  barrel('Hub',A,y-.116,y+.116,.126,'Steel',g='rotor')
  for d in (-1,1):
   blade=box('Pitched vane',(A+d*.18,y,0),(.219,.177,.055),'Bronze',.011,'rotor')
   blade.rotation_euler.x=d*.5
 for y,h,r,m in [(1.03,.076,.288,'Chrome'),(1.091,.684,.261,'Iron'),(1.765,.074,.277,'Steel')]:barrel('Stirrer motor',A,y,y+h,r,m)
 for j in range(16):barrel('Motor fin',A+.267*cos(j*pi/8),1.177,1.702,.022,'Brushed',.267*sin(j*pi/8),n=10)
 barrel('Drive witness',A,1.835,1.917,.146,'Steel',g='rotor')
 box('Index',(A,1.921,.046),(.025,.018,.174),'Signal',.004,'rotor')
 barrel('Probe',X-1.208,-.895,1.575,.073,'Chrome')
 barrel('RTD housing',X-1.208,1.01,1.184,.154,'Brushed',n=6)
 barrel('RTD cap',X-1.208,1.405,1.736,.106,'Black')
 bank(2.167,.588,3.837,1.987,1.197,'Steel')
 bank(2.167,-1.098,3.715,1.388,1.484,'Iron')
 for j in range(2):dial(j,1.26+1.813*j,.627,.814,z=.868)
 ctrl(1.064,-1.111,'selector',.354,.887)
 ctrl(3.213,-1.097,'wheel',.469,.887)
 side_scale(2.177,-1.577,1.019,'moveYHeat',.911,20,'Q OUT')
 box('Gauge socket',(2.177,-.973,.871),(.436,1.303,.29),'Steel',.053)
elif code=='hj':
 LL,RR='p / p0','W / RT'
 bed(8.446,-1.814,.431,2.756)
 # Isothermal cylinder with constant-temperature jacket and servo press.
 piston(1.212)
 barrel('Thermostat',X,-1.829,-1.207,1.193,'Iron',n=96)
 for j in range(4):
  y=-1.727+j*.111
  barrel('Heat sink',X,y,y+.053,1.284,'Brushed' if j%2==0 else 'Steel',bore=1.189,n=96)
 for sg in (-1,1):
  x=X+sg*1.337
  barrel('Press column',x,-1.823,1.574,.119,'Chrome')
  for y in (-1.79,1.079):
   barrel('Column seat',x,y,y+.205,.197,'Iron')
   barrel('Retainer',x,y+.141,y+.196,.204,'Brushed')
  barrel('Stud',x,1.553,1.742,.146,'Chrome',n=6)
  # Forked crosshead leaves an actual central bore around the ram.
  box('Crosshead',(X+sg*.946,1.451,0),(1.195,.337,.749),'Iron',.041)
  for z in (-.38,.38):
   for x1 in (.616,1.32):screw(X+sg*x1,1.445,z)
 barrel('Crosshead hub',X,1.284,1.631,.535,'Iron',bore=.184)
 barrel('Linear bearing',X,1.209,1.307,.339,'Bronze',bore=.181)
 barrel('Chrome ram',X,1.086,2.595,.153,'Chrome',g='piston')
 barrel('Clevis',X,1.094,1.182,.263,'Steel',g='piston',n=8)
 barrel('Servo barrel',X,1.578,2.655,.364,'Steel',bore=.182,n=96)
 for y in (1.619,2.513):
  barrel('Collar',X,y,y+.116,.433,'Brushed',bore=.356)
 barrel('End plug',X,2.651,2.725,.366,'Iron')
 for j in range(10):hexbolt(X+.273*cos(j*pi/5),2.72,.273*sin(j*pi/5),.041)
 # Separate receiver with a moving external-pressure index, calibrated in p0.
 A=3.714
 barrel('Receiver',A,-1.726,1.81,.434,'Brushed',n=96)
 for y in (-1.811,1.717):
  barrel('Receiver collar',A,y,y+.166,.472,'Iron')
  barrel('Trim',A,y+.056,y+.094,.48,'Chrome',bore=.469)
 barrel('Regulator',A,1.864,2.11,.279,'Steel',n=8)
 barrel('Nipple',A,2.093,2.213,.155,'Bronze',n=6)
 tube([(A,2.139,0),(A,2.347,0),(X+.346,2.347,0)],'Bronze',.071)
 ring('Seal',(X+.431,2.347,0),.152,.184,'Chrome','x',n=6)
 side_scale(A,-.742,.476,'moveYLoad',1.44,30,'p / p0')
 for j in range(4):text(str(j),(A+.08,-.742+.48*j,.556),.118,'Ink')
 tube([(A,-1.383,-.382),(A,-1.383,-1.173),(-1.28,-1.383,-1.173),(-1.28,-1.383,-.453)],'Bronze',.059)
 # A separate stroke ruler on the left column.
 for j in range(21):
  y=-1.2+.06666667*(j+10)
  box('Stroke graduation',(X-1.336,y,.125),(.171 if j%5==0 else .096,.013,.018),'Ink',.002)
 bank(-2.474,-.824,3.263,1.982,1.296,'Steel')
 for j in range(2):
  x=-3.328+j*1.715
  barrel('Meter stand',x,.138,.8,.179,'Steel')
  barrel('Meter ferrule',x,.142,.274,.236,'Chrome')
  dial(j,x,1.029,.821,z=.642)
  ctrl(x,-.839,'wheel' if j==0 else 'selector',.552 if j==0 else .38,.788)
  plate('STROKE' if j==0 else 'STEPS',(x,-1.56,.692),.943,.217)
 cooler(-2.485,-.041,.671,9)
