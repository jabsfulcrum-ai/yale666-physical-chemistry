"""§7.10. Variable DC source, parallel terminal voltage indication,
series current indication and separate vented gas hoods in one Pt bath.
Table 7.10.1 uses sulfuric acid here, not hydrochloric acid."""
row=next(a for a in json.loads((root/'model/series.json').read_text()) if a[0]==code)
_,topic,name,title,en,sub,LL,RR,*extra=row
frames=json.loads((root/('artifacts/bench/'+code+'.json')).read_text())
right_cell=False
ranges={'ek':((0,2.5),(0,60))}
lib=(root/'model/heat_rigs.py').read_text()
exec(lib[lib.index('def barrel('):lib.index('def cell(')])
M['Glass'].node_tree.nodes.get('Principled BSDF').inputs['Alpha'].default_value=.052
bed(8.963,-1.886,.426,2.842)
group=collection('02 • Common acid bath / separate gas hoods')
box('Plinth',(0,-1.738,0),(3.726,.311,2.079),'Iron',.064)
box('Mat',(0,-1.554,0),(3.453,.119,1.844),'Rubber',.024)
box('Optical base',(0,-1.467,0),(3.251,.147,1.669),'Glass',.024)
box('Reflector',(0,-.203,-.854),(3.196,2.512,.097),'Porcelain',.041)
for sg in [-1,1]:
 box('Vessel side',(1.581*sg,-.248,0),(.091,2.449,1.641),'Glass',.022)
 box('Vessel wall',(0,-.248,.798*sg),(3.207,2.449,.078),'Glass',.018)
 box('Rolled side',(1.595*sg,.967,0),(.113,.064,1.735),'Chrome',.028)
 box('Rolled edge',(0,.967,.838*sg),(3.252,.057,.068),'Chrome',.026)
 box('Corner',(1.593*sg,-.251,.797),(.029,2.398,.032),'Steel',.008)
 box('Bath side meniscus',(1.541*sg,.753,0),(.018,.023,1.557),'Brushed',.006)
 box('Bath front meniscus',(0,.753,.764*sg),(3.063,.021,.018),'Brushed',.006)
box('Liquid surface',(0,.745,0),(3.091,.016,1.543),'Glass',.007)
plate('0.5 M   H2SO4',(0,-1.722,1.06),1.385,.218)
for sg in [-1,1]:
 x=sg*.811
 mat='Signal' if sg<0 else 'Rubber'
 for lo,hi,r,m,ri in [(-1.286,1.124,.551,'Glass',.505),(-1.327,-1.266,.586,'Chrome',.512),(1.063,1.145,.592,'Chrome',.474),(1.123,1.258,.54,'Iron',0),(1.248,1.309,.497,'Brushed',0)]:
  barrel('Open gas bell',x,lo,hi,r,m,bore=ri,n=80)
 for j in range(9):
  yy=-1.073+j*.209
  box('Gas path tick',(x+.301*sg,yy,.463),(.157 if j%4==0 else .091,.013,.011),'Steel',.002)
 box('Platinum sheet',(x,-.391,0),(.596,1.593,.125),'Brushed',.027)
 box('Electrode face',(x,-.405,.069),(.536,1.486,.025),'Porcelain',.014)
 for d in [-1,1]:box('Pt edge',(x+d*.288,-.391,.079),(.022,1.539,.022),'Chrome',.004)
 barrel('Pt lead',x,.351,1.607,.065,'Chrome')
 barrel('Ceramic feedthrough',x,1.299,1.536,.151,'Porcelain')
 barrel('Nut',x,1.522,1.647,.121,'Steel',n=6)
 barrel('Rubber boot',x,1.631,1.767,.092,mat)
 vent=x+sg*.319
 barrel('Vent ferrule',vent,1.299,1.453,.112,'Chrome')
 pipe('Individual vent',[(vent,1.351,0),(vent,1.862,0),(vent+.355*sg,1.862,0),(vent+.355*sg,1.862,-.348)],.062,'Brushed',radius=.129)
 ring('Vent tip',(vent+.355*sg,1.862,-.384),.099,.149,'Chrome',inner=.057)
 plate('O2   +' if sg<0 else 'H2   -',(x,1.175,.617),.997,.272)
 box('Back hanger',(x,.997,-.771),(.263,.623,.194),'Iron',.036)
 ring('Hood stay',(x,1.191,-.651),.069,.272,'Brushed')
group=collection('03 • Wound divider and output voltage')
X=-3.208
bank(X,-.053,1.943,3.687,1.263)
box('Scan carrier',(X,.367,.69),(1.683,2.57,.134),'Iron',.042)
box('Voltage scale',(X+.246,.367,.777),(.877,2.439,.065),'Porcelain',.027)
x=X-.451
barrel('Ceramic former',x,-.792,1.516,.196,'Ceramic',.904)
pipe('Resistance winding',[(x+.213*cos(j*pi/8),-.715+2.145*j/640,.904+.213*sin(j*pi/8)) for j in range(641)],.021,'Bronze',radius=.009)
for j in [-.735,1.459]:
 barrel('Ferrule',x,j-.082,j+.082,.232,'Chrome',.904)
 ring('Resistor socket',(x,j,.712),.141,.392,'Steel')
barrel('Collector rail',X-.077,-.767,1.47,.042,'Steel',.973)
for j in range(51):
 y=-.715+2.145*j/50
 h=.196 if j%10==0 else .114 if j%5==0 else .077
 box('Scale division',(X+.102+h/2,y,.817),(h,.017 if j%5==0 else .011,.012),'Ink',.002)
 if j%10==0:text(format(j/20,'.2g'),(X+.456,y,.827),.153,'Ink')
box('Onset fiducial',(X+.323,-.715+2.145*.668,.831),(.492,.016,.011),'Signal',.001)
text('1.67',(X+.492,-.622+2.145*.668,.829),.11,'Ink')
plate('V',(X+.205,1.684,.687),.62,.158)
key='moveYtap'
pivots[key]=(X-.077,-.715,.973)
barrel('Sliding shoe',X-.077,-.794,-.636,.092,'Iron',.973,key,.046)
box('Brush',(X-.26,-.715,1.101),(.543,.078,.126),'Chrome',.018,key)
box('Output index',(X+.088,-.715,1.119),(.419,.048,.042),'Signal',.008,key)
screw(X-.079,-.715,1.151,key,.048)
ctrl(X,-1.396,'wheel',.379,.811)
for sg in [-1,1]:
 for k in range(4):box('Cooling fin',(X+.661*sg,-1.238-.123*k,.679),(.169,.05,.029),'Ink',.006)
group=collection('04 • Series ammeter and effective-resistance control')
X=3.22
bank(X,-.934,1.784,1.891,1.42)
barrel('Stem',X,-.356,.356,.443,'Brushed')
barrel('Gland',X,-.084,.047,.503,'Iron')
dial(1,X,.996,1.077,'round',.829)
text('I',(X,.625,.852),.216,'Ink')
bank(X,-.972,1.538,1.492,.116,'Black',.732)
box('Selector surround',(X,-.948,.829),(1.357,1.129,.054),'Iron',.061)
ctrl(X,-1.061,'selector',.359,.961)
plate('R',(X,-1.567,.889),.579,.198)
for x,top,col,h in [(-.811,-2.721,'Signal',2.235),(.811,2.699,'Rubber',2.333)]:
 pipe('Measurement lead',[(x,1.707,0),(x,h,0),(top,h,0),(top,1.643,0)],.048,col,radius=.149)
 barrel('Binding post',top,1.701,1.929,.101,'Brushed')
 barrel('Connection',top,1.89,2.015,.077,col)
# Direct series return from ammeter to the sliding pickup behind the bath.
pipe('Series return',[(3.218,-.334,-.521),(3.218,-.334,-1.193),(-3.285,-.334,-1.193),(-3.285,-.334,-.521)],.049,'Rubber',radius=.09)
