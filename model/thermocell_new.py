"""§7.6. Thermostatic bath. Ag/AgCl and chlorine/Pt in the same
electrolyte. The high impedance recorder has two independent input jacks;
the bath thermometer is separate, and no load is shown."""
row=next(a for a in json.loads((root/'model/series.json').read_text()) if a[0]==code)
_,topic,name,title,en,sub,LL,RR,*extra=row
frames=json.loads((root/('artifacts/bench/'+code+'.json')).read_text())
right_cell=False
ranges={}
lib=(root/'model/heat_rigs.py').read_text()
exec(lib[lib.index('def barrel('):lib.index('def cell(')])
M['Glass'].node_tree.nodes.get('Principled BSDF').inputs['Alpha'].default_value=.05
bed(9.09,-1.901,.431,3.323)
group=collection('02 • Thermostat / water jacket and probe')
x=-2.31
for lo,hi,r,m,bore in [(-1.912,-1.688,1.748,'Iron',0),(-1.713,-1.631,1.76,'Chrome',0),(-1.636,-1.532,1.689,'Rubber',0),(-1.562,-1.494,1.62,'Steel',0),(-1.508,1.11,1.6,'Glass',1.55),(1.059,1.178,1.661,'Brushed',1.51),(1.169,1.24,1.625,'Black',1.541)]:
 barrel('Circulating bath',x,lo,hi,r,m,bore=bore,n=100)
barrel('Bath level',x,.939,.957,1.544,'Glass',bore=.865,n=96)
barrel('Surface tension',x,.933,.956,1.545,'Chrome',bore=1.518,n=96)
for sg in [-1,1]:
 xx=x+sg*1.479
 barrel('Cage rod',xx,-1.63,1.294,.061,'Steel',-.662)
 for y in [-1.571,1.209]:barrel('Cage nut',xx,y-.085,y+.086,.117,'Chrome',-.662,n=6)
for j in range(5):
 y=-1.164+j*.451
 pipe('Heat exchanger',[(x+1.413*cos(i*pi/48),y,-1.413*sin(i*pi/48)) for i in range(49)],.043,'Bronze',radius=.014)
 if j:
  sg=1 if j%2==0 else -1
  pipe('Return',[(x+sg*1.413,y-.451,0),(x+sg*1.413,y,0)],.043,'Bronze',radius=.017)
xp=x-1.255
for lo,hi,r,m in [(-1.232,-.647,.114,'Chrome'),(-.647,1.41,.075,'Brushed'),(1.056,1.366,.152,'Porcelain'),(1.293,1.456,.182,'Steel'),(1.447,1.674,.139,'Iron')]:
 barrel('Resistance thermometer',xp,lo,hi,r,m,.481)
box('Probe clamp',(xp,1.158,.73),(.287,.117,.603),'Steel',.025)
for j in range(3):barrel('Cable strain relief',xp,1.497+j*.053,1.522+j*.053,.15,'Black',.481)
plate('T',(xp,.62,.697),.393,.209)
box('Probe tag clamp',(xp,.62,.586),(.137,.166,.183),'Chrome',.012)
group=collection('03 • Reference assembly / coating and gas bell')
for lo,hi,r,m,bore in [(-1.478,-1.382,.865,'Porcelain',0),(-1.397,1.362,.836,'Glass',.786),(.643,.659,.783,'Glass',0),(.646,.667,.784,'Chrome',.757),(1.303,1.433,.89,'Iron',0),(1.432,1.481,.877,'Chrome',0),(1.477,1.526,.806,'Brushed',0)]:
 barrel('Cell',x,lo,hi,r,m,bore=bore,n=76)
barrel('Cell boss',x,-1.519,-1.468,.588,'Iron')
for j in range(8):
 a=j*pi/4
 barrel('Lid bolt',x+.72*cos(a),1.513,1.578,.055,'Chrome',.72*sin(a),n=6)
for sg in [-1,1]:
 xx=x+sg*.36
 barrel('Current collector',xx,-.833,1.847,.064,'Chrome')
 barrel('Feedthrough',xx,1.522,1.729,.142,'Porcelain')
 barrel('Contact',xx,1.712,1.866,.108,'Signal' if sg>0 else 'Rubber',n=8)
 if sg<0:
  box('Ag strip',(xx,-.295,0),(.282,1.615,.142),'Chrome',.027)
  box('AgCl coating',(xx,-.428,.053),(.294,1.398,.079),'Porcelain',.021)
  text('AgCl',(xx,-.362,.109),.123,'Ink')
 else:
  barrel('Gas bell',xx,-.429,1.306,.291,'Glass',bore=.268)
  barrel('Bell edge',xx,-.449,-.404,.288,'Chrome',bore=.259)
  box('Platinized plate',(xx,-.355,0),(.333,1.094,.073),'Black',.017)
  text('Pt',(xx,-.362,.052),.154,'Ivory')
  for j in range(9):box('Pt ribs',(xx,-.881+j*.043,.044),(.284,.012,.017),'Steel',.002)
  barrel('Gas inlet',xx,.186,1.791,.038,'Steel',-.191)
  pipe('Gas feed',[(xx,1.786,-.191),(xx,1.788,-.966),(x+1.183,1.788,-.966),(x+1.183,1.086,-.966)],.038,'Steel',radius=.147)
  barrel('Gas regulator',x+1.183,1.111,1.463,.132,'Chrome',-.966)
plate('HCl',(x,-1.147,.813),.635,.193)
plate('T   /   BATH',(x,-1.798,1.726),1.334,.187)
group=collection('04 • X-Y null recorder / linear approximation')
X=2.11
bank(X,.021,4.44,3.863,1.391)
box('Recorder back',(X,.568,.755),(4.277,2.61,.114),'Black',.06)
box('Chart',(X,.575,.819),(4.146,2.49,.055),'Porcelain',.013)
cx=2.245
cy=.684
for i in range(21):
 px=.804+i*2.882/20
 box('Temperature division',(px,cy,.851),(.013 if i%5==0 else .006,2.023,.007),'Steel' if i%5==0 else 'Brushed',.001)
 if i%5==0:text('%.2f'%(288.15+i),(px,-.505,.858),.131,'Ink')
for i in range(13):
 py=cy-1+i/6
 box('EMF division',(cx,py,.851),(2.947,.013 if i%3==0 else .006,.008),'Steel' if i%3==0 else 'Brushed',.001)
 if i%3==0:text('%.3f'%(1.130+i*.001),(.404,py,.862),.149,'Ink')
text('E / V',(.409,1.374,.866),.111,'Ink')
text('K',(4.063,-.513,.865),.127,'Ink')
# The line is a local tangent. Sliders interpolate independently of elapsed time.
for yy in [-.361,1.744]:
 ring('Guide rail',(cx,yy,.891),.025,3.086,'Chrome','x',n=24)
for xx in [.741,3.784]:
 barrel('Guide rail',xx,-.401,1.781,.024,'Steel',.912)
for sx in [.741,3.784]:
 for sy in [-.361,1.744]:screw(sx,sy,.914,r=.043)
key='slope'
pivots[key]=(cx,cy,.929)
box('Tangent',pivots[key],(2.873,.034,.022),'Ink',.005,key)
key='moveXtemp'
pivots[key]=(.804,cy,.891)
for yy in [-.361,1.744]:
 ring('X shoe',(.804,yy,.891),.051,.121,'Iron','x',.027,key)
box('Vertical hairline',(.804,cy,.952),(.017,2.114,.018),'Signal',.004,key)
key='moveYemf'
pivots[key]=(cx,cy,.912)
for xx in [.741,3.784]:
 barrel('Y shoe',xx,cy-.075,cy+.075,.056,'Iron',.912,key,.026)
box('Horizontal hairline',(cx,cy,.959),(3.099,.017,.021),'Signal',.004,key)
group=collection('05 • Open circuit / potential leads and probe input')
for i,px in enumerate([.329,1.276,2.488]):
 c='Signal' if i==1 else 'Rubber'
 barrel('Socket',px,1.921,2.033,.111,'Steel')
 barrel('Lead boot',px,2.011,2.109,.087,c)
 if i<2:
  xx=x+(2*i-1)*.36
  high=2.397-.164*i
  pipe('Potential lead',[(xx,1.829,0),(xx,high,0),(px,high,0),(px,2.079,0)],.042,c,radius=.127)
 else:
  pipe('Probe lead',[(xp,1.628,.481),(xp,2.535,.481),(px,2.535,.481),(px,2.535,0),(px,2.081,0)],.036,'Rubber',radius=.142)
bank(X,-1.319,4.174,1.056,.131,'Iron',.784)
ctrl(.863,-1.34,'wheel',.403,.981)
ctrl(3.428,-1.393,'selector',.296,.981)
plate('E    /    I = 0',(X,-1.136,.891),1.21,.248)
for j in range(8):box('Recorder slots',(X-.439+j*.126,-1.527,.882),(.051,.248,.019),'Ink',.007)
