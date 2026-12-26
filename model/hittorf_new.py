"""§7.2. Visual model of Fig 7.2.1 with two imaginary section planes.
No septum, salt bridge or soluble Ag anode. The longitudinal front view
keeps the displacement of either species readable against the same rule.
"""
row=next(a for a in json.loads((root/'model/series.json').read_text()) if a[0]==code)
_,topic,name,title,en,sub,LL,RR,*extra=row
frames=json.loads((root/('artifacts/bench/'+code+'.json')).read_text())
right_cell=False
ranges={'eb':((0,6),(0,6))}
lib=(root/'model/heat_rigs.py').read_text()
exec(lib[lib.index('def barrel('):lib.index('def cell(')])
M['Glass'].node_tree.nodes.get('Principled BSDF').inputs['Alpha'].default_value=.056
bed(8.84,-1.944,.414,2.14)
group=collection('02 • Three observation zones / one continuous electrolyte')
y=.522
ring('Axial quartz tube',(0,y,0),.824,6.96,'Glass','x',.774,n=96,edge=.013)
# Reflective rear shield leaves both inspection directions open.
box('Diffuser',(0,y,-.871),(6.98,1.41,.067),'Porcelain',.036)
for sg in (-1,1):
 xx=sg*3.64
 box('Yoke pillar',(xx,-1.109,-.114),(.568,1.651,1.18),'Steel',.072)
 box('Pillar foot',(xx,-1.839,-.114),(.872,.21,1.549),'Iron',.042)
 for dx in (-1,1):
  screw(xx+dx*.235,-1.837,.678)
 for j in range(7):box('Cooling vane',(xx,-.699-.126*j,.486),(.352,.046,.029),'Black',.009)
 for pos,r,w,inner,m in [(3.475,.721,.1,0,'Steel'),(3.508,.847,.134,.763,'Rubber'),(3.548,.921,.102,.681,'Brushed'),(3.671,.948,.146,0,'Iron'),(3.793,.811,.106,0,'Porcelain'),(3.923,.702,.21,0,'Brushed'),(4.111,.426,.182,0,'Steel'),(4.202,.194,.202,0,'Chrome')]:
  ring('Inert electrode and backing',(pos*sg,y,0),r,w,m,'x',inner,n=88,edge=.009)
 for j in range(12):
  a=j*pi/6
  ring('Hex bolt',(sg*3.746,y+.862*sin(a),.862*cos(a)),.058,.082,'Chrome','x',n=6,edge=.005)
 # The top and bottom boundary signs are index marks on the outside, not partitions.
 for j in range(7):
  hy=y+.167*(j-3)
  box('Section dash',(sg*1.125,hy,sqrt(.829**2-(hy-y)**2)),(.023,.088,.011),'Ink',.002).rotation_euler.x=-math.asin((hy-y)/.829)
 for side in (-1,1):
  box('Section cursor',(sg*1.125,y+.665*side,.845),(.056,.123,.027),'Steel',.007)
  box('Graduated bar',(sg*1.71,y+.72*side,.819),(3.448,.058,.076),'Brushed',.01)
 for j in range(1,19):
  x=sg*(j-.5)*.1875
  box('Displacement index',(x,y-.684,.871),(.018,.073 if j%2 else .039,.011),'Ink',.002)
 # Insulated feed-throughs.
 for lo,hi,r,m in [(1.378,1.566,.154,'Chrome'),(1.56,1.804,.134,'Porcelain'),(1.812,1.937,.111,'Black' if sg<0 else 'Signal')]:
  barrel('Axial electrode contact',xx,lo,hi,r,m,n=36)
 for j in range(3):barrel('Insulation ridge',xx,1.582+j*.086,1.636+j*.086,.185,'Ivory')
 barrel('Terminal stud',xx,1.727,2.013,.087,'Bronze',n=6)
 box('Polarity',(sg*3.665,.513,.96),(.336,.352,.093),'Signal' if sg>0 else 'Black',.022)
 text('+' if sg>0 else '-',(sg*3.665,.513,1.012),.35,'Porcelain')
 pipe('Polarisation supply',[(xx,1.962,0),(xx,2.345,0),(.52*sg,2.345,0),(.52*sg,2.055,0)],.047,'Signal' if sg>0 else 'Black',radius=.19)
 # Header support and trough braces
 box('Guide post',(3.163*sg,1.43,-.939),(.146,.906,.145),'Steel',.023)
 box('Header brace',(3.163*sg,1.728,-.311),(.182,.264,1.369),'Iron',.025)
 box('Back support',(3.163*sg,-.401,-.974),(.131,3.014,.127),'Iron')
box('Power block',(0,2.066,.05),(1.437,.386,.582),'Iron',.061)
plate('D C',(0,2.062,.368),.961,.22)
for i in [-1,1]:barrel('Supply gland',.52*i,2.191,2.276,.102,'Steel',n=6)
group=collection('03 • Two migration indicators / one displacement scale')
box('Calibrated rule',(0,1.697,.391),(6.646,.54,.274),'Steel',.046)
box('Ivory scale',(0,1.70,.541),(6.31,.432,.06),'Porcelain',.02)
for j in (-1,1):screw(j*3.225,1.714,.539,r=.061)
ring('Slider guide',(0,1.448,.593),.038,6.261,'Chrome','x',n=28)
for j in (-1,1):
 for k in range(31):
  x=j*(.301+.06875*k)
  box('Ruler tick',(x,1.581+(.034 if k%10==0 else 0),.583),(.017,.151 if k%10==0 else .076,.01),'Ink',.002)
  if k%10==0:text(str(k//10),(x,1.785,.584),.157,'Ink')
 plate('n+' if j<0 else 'n-',(2.761*j,1.696,.593),.452,.265)
 key='moveXplus' if j<0 else 'moveXminus'
 x=j*.301
 pivots[key]=(x,1.448,.593)
 ring('Gib',(x,1.448,.593),.089,.221,'Black','x',.042,key,n=28)
 box('Indicator',(x,1.558,.716),(.056,.262,.037),'Signal' if j<0 else 'Black',.012,key)
 screw(x,1.441,.697,key,.04)
text('mol',(0,1.734,.584),.137,'Ink')
group=collection('04 • Cathode and anode balances / current integration')
bank(0,-1.143,6.265,1.584,.76,'Iron',-.107)
for j in [-1,1]:
 x=2.258*j
 dial(int(j>0),x,-1.128,.723,'square',.774)
 text('mol',(x,-1.375,.787),.11,'Ink')
 box('Skirt',(x,-1.839,.169),(1.297,.183,.861),'Rubber',.034)
bank(0,-1.146,2.793,1.403,.772,'Black',.256)
ctrl(-.673,-1.257,'selector',.319,.776)
ctrl(.667,-1.204,'wheel',.481,.798)
plate('v+ / v-',(-.68,-.568,.695),.983,.194)
plate('Q / F',(.66,-.568,.695),.996,.194)

