"""§8.7. Absorption spectrum / gas cell and indexed dual-scale plotter"""
row=next(a for a in json.loads((root/'model/series.json').read_text()) if a[0]==code)
_,topic,name,title,en,sub,LL,RR,*extra=row
frames=json.loads((root/('artifacts/bench/'+code+'.json')).read_text())
right_cell=False
ranges={}
lib=(root/'model/heat_rigs.py').read_text()
exec(lib[lib.index('def barrel('):lib.index('def cell(')])
# Optical train: source, slits, gas sample on twin rail, sealed detector.
bed(9.359,-2.131,.356,2.586)
bank(0,-.724,8.955,2.814,1.884)
group=collection('02 • Gas absorption path and detector')
Y=1.518
for sg in [-1,1]:
 ring('Optical rail',(0,.82,sg*.417),.058,8.176,'Chrome','x')
 for x in [-3.94,-2.26,2.26,3.94]:
  box('V-block',(x,.762,sg*.417),(.26,.179,.204),'Iron',.027)
  screw(x,.778,sg*.417+.124,r=.049)
 x=sg*3.57
 bank(x,1.455,1.234,1.22,1.24)
 plate('SRC' if sg<0 else 'DET',(x,1.472,.673),.858,.247)
 for j in range(7):
  box('Vent',(x+(j-3)*.117,1.832,.653),(.054,.239,.022),'Ink',.009)
 ring('Optic barrel',(sg*2.838,Y,0),.334,.464,'Iron','x',.187)
 for j in range(6):
  ring('Helicoid',(sg*(2.643+j*.049),Y,0),.347,.02,'Brushed','x',.329)
 ring('Window',(sg*2.611,Y,0),.211,.039,'Glass','x')
 x=sg*2.271
 box('Slit holder',(x,1.208,.001),(.157,.618,.369),'Steel',.037)
 ring('Slit body',(x,Y,0),.437,.184,'Black','x',.132)
 ring('Slit trim',(x,Y,0),.453,.051,'Chrome','x',.432)
 screw(x,Y,.453,r=.065)
 x=sg*1.638
 box('Cell support',(x,1.04,0),(.296,.279,.909),'Iron',.043)
 ring('Flange',(x,Y,0),.541,.265,'Steel','x',.311)
 for j in [-1,1]:
  ring('Sealing ring',(x+j*.098,Y,0),.554,.046,'Chrome','x',.536)
 ring('Crystal',(x,Y,0),.325,.063,'Glass','x')
 screw(x,Y,.562,r=.069)
 x=sg*1.069
 barrel('Gas line',x,1.887,2.346,.061,'Brushed')
 barrel('Port',x,1.948,2.093,.126,'Iron',n=8)
 barrel('Valve',x,2.202,2.319,.168,'Steel',n=12)
 ring('Valve stem',(x,2.26,0),.047,.473,'Chrome','x')
 ring('Safety cap',(x+sg*.226,2.26,0),.078,.091,'Black','x')
ring('Gas cell',(0,Y,0),.464,3.163,'Glass','x',.429,n=96)
ring('Beam line',(0,Y,0),.022,5.214,'Signal','x')
for sign in [-1,1]:
 ring('Tube tie',(0,Y+sign*.411,-.314),.025,3.591,'Chrome','x')
plate('GAS',(0,.818,.497),1.194,.229)
group=collection('03 • Indexed lower-state selector')
box('Ladder frame',(-3.536,-.744,.998),(1.279,2.399,.074),'Black',.036)
text('J',(-3.535,.24,1.049),.195,'Ivory')
for j in range(8):
 y=-1.668+1.592*j/7
 text(str(j+1),(-3.923,y,1.039),.154,'Ivory')
 box('State window',(-3.491,y,1.02),(.505,.126,.041),'Steel',.024)
pivots['moveYlevel']=(-3.11,-1.668,1.055)
box('State index',pivots['moveYlevel'],(.141,.051,.041),'Signal',.008,'moveYlevel')
ctrl(-2.272,-.187,'wheel',.416,1.113)
ctrl(-2.272,-1.49,'selector',.327,1.113)
group=collection('04 • Wavenumber selector / two calibrated scales')
X=1.2225
A=-1.364
W=5.173
box('Plot bezel',(X,-.697,1.001),(6.003,2.436,.103),'Iron',.046)
box('Plot field',(X,-.699,1.088),(5.832,2.276,.081),'Ivory',.028)
for isIR,key in enumerate(['curveRot','curveIR']):
 pivots[key]=(X,-.717,1.141)
 if isIR:
  for x,lab in [(X-W*.25,'P'),(X+W*.25,'R')]:
   text(lab,(x,.233,1.149),.183,'Ink',key)
  text('3000',(X,.238,1.15),.172,'Ink',key)
 else:text('ROT',(X,.239,1.143),.176,'Ink',key)
 for i in range(21):
  x=A+i*W/20
  if (isIR and i!=10) or (not isIR and i%2==0 and i>0):
   box('Allowed line',(x,-.593,1.148),(.023,1.083,.012),'Black',.003,key)
  h=.136 if i%4==0 else .076
  box('Division',(x,-1.187-h/2,1.143),(.014,h,.015),'Ink',.003,key)
  if i%4==0:text(str(2800+20*i if isIR else i*10),(x,-1.492,1.154),.159,'Ink',key)
 text('cm-1',(3.708,.237,1.148),.143,'Ink',key)
for y in [.047,-1.19]:
 box('Baseline',(X,y,1.158),(5.473,.014,.014),'Steel',.003)
ring('Linear rail',(X,-1.713,1.186),.031,5.521,'Chrome','x')
pivots['moveXline']=(A,-.607,1.201)
ring('Follower',(A,-1.713,1.186),.057,.182,'Iron','x',.032,'moveXline')
box('Selected transition',(A,-.593,1.185),(.049,1.11,.023),'Signal',.007,'moveXline')
box('Pointer',(A,-1.185,1.191),(.126,.054,.027),'Signal',.007,'moveXline')
