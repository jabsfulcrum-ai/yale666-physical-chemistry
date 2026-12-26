"""Machined fittings for the four solution/phase teaching instruments.
Executed from their Blender scripts after construction of the V2 material bank.
Coordinates in front elevation.  Depth increases towards the observer.
"""
# Two walls in front of the sample (four at the meniscus).
# Keep the optical path clear under the workshop soft boxes.
M['Glass'].node_tree.nodes.get('Principled BSDF').inputs['Alpha'].default_value=.09
pivots={}
def pad(x,y,z,r=.229):
 ring('Isolation pad',(x,y,z),r,.135,'Rubber','y')
 ring('Level screw',(x,y+.122,z),r*.82,.115,'Chrome','y',n=6)
def bezel(x,y,z,k,title,start=0,step=10,n=10,r=.83):
 # Movement sweep = 240 degrees, independent of scale.
 ring('Movement case',(x,y,z-.26),r,.45,'Iron',n=96,edge=.045)
 ring('Bezel',(x,y,z-.077),r*.994,.15,'Brushed',inner=r*.87,n=96,edge=.021)
 ring('Hairline',(x,y,z-.012),r*.906,.032,'Black',inner=r*.847,n=96)
 ring('Scale',(x,y,z-.032),r*.85,.065,'Porcelain',n=96)
 for j in range(8):screw(x+.938*r*sin(j*pi/4),y+.938*r*cos(j*pi/4),z+.003,r=.028*r)
 for j in range(n*5+1):
  a=(j/(n*5)-.5)*pi*4/3; h=.133 if j%5==0 else .068
  d=(.808-h*.5)*r
  o=box('Index',(x+d*sin(a),y+d*cos(a),z+.008),((.019 if j%5==0 else .010)*r,h*r,.009),'Ink',.002)
  o.rotation_euler.y=a
  if j%5==0:text(str(start+j//5*step),(x+.566*r*sin(a),y+.566*r*cos(a),z+.008),.127*r,'Ink')
 plate(title,(x,y-.542*r,z+.018),.985*r,.2*r)
 pivots[k]=(x,y,z+.086)
 box('Needle',(x,y+.284*r,z+.086),(.037*r,.988*r,.032),'Signal',.006,k)
 box('Tail',(x,y-.135*r,z+.086),(.078*r,.183*r,.037),'Ink',.009,k)
 ring('Adjuster',(x,y,z+.108),.109*r,.078,'Brushed',g=k)
 screw(x,y,z+.16,k,.047*r)
def crank(x,y,z,r=.51,n=4):
 pivots['wheel']=(x,y,z)
 ring('Bearing',(x,y,z-.128),r*.424,.181,'Steel')
 ring('Hand wheel',(x,y,z),r,.145,'Black',inner=r*.734,g='wheel',n=72,edge=.034)
 ring('Inlay',(x,y,z+.08),r*.922,.018,'Brushed',inner=r*.854,g='wheel',n=72)
 for j in range(n):
  a=j*pi*2/n
  o=box('Spoke',(x+.482*r*sin(a),y+.482*r*cos(a),z),(.096,.795*r,.095),'Brushed',.019,'wheel')
  o.rotation_euler.y=a
 ring('Boss',(x,y,z+.015),.176,.178,'Chrome',g='wheel',n=6)
 screw(x,y,z+.128,'wheel',.075)
 ring('Handle',(x,y+.86*r,z+.21),.072,.306,'Signal',g='wheel')
 screw(x,y+.86*r,z+.37,'wheel',.044)
def sw(x,y,z,labels,r=.315):
 pivots['selector']=(x,y,z)
 for j,l in enumerate(labels):
  a=(j-1)*pi/2
  plate(l,(x+(r+.26)*sin(a),y+(r+.149)*cos(a),z-.09),.382,.189)
 ring('Knob',(x,y,z),r,.204,'Chrome',g='selector')
 ring('Knob face',(x,y,z+.126),r*.86,.087,'Black',g='selector')
 for j in range(16):
  a=j*pi/8
  ring('Knurl',(x+r*cos(a),y+r*sin(a),z+.031),.016,.142,'Steel',g='selector',n=8)
 box('Pointer',(x,y+r*.493,z+.198),(.058,r*.75,.058),'Signal',.008,'selector')
 screw(x,y,z+.205,'selector')
def barrel(x,stem=True):
 # A moving seal inside a 94.6 mm bore, not an exposed rod through the lid.
 ring('Quartz',(x,.14,0),1.034,2.68,'Glass','y',.946,n=96,edge=.008)
 for y in (-1.205,1.478):
  ring('Seal ring',(x,y,0),1.085,.066,'Brushed','y',1.036,n=96)
  ring('Gasket',(x,y,0),1.096,.025,'Black','y',1.085,n=96)
 pivots['piston']=(x,.8,0)
 layers=[(.844,.934,.088,'Signal'),(.953,.932,.13,'Steel'),(1.048,.932,.060,'Black'),(1.11,.935,.064,'Chrome'),(1.1835,.425,.083,'Iron')]
 if stem:layers.extend([(1.8125,.209,1.175,'Chrome'),(2.43,.303,.06,'Steel')])
 for h,r,w,m in layers:
  ring('Piston / '+m,(x,h,0),r,w,m,'y',g='piston',n=96,edge=.009)
 ring('Cell / Signal',(x,2.05,0),.334,.064,'Signal','y',.237,n=80,edge=.006)
 ring('Shaft guide',(x,1.957,0),.391,.122,'Chrome','y',.245,n=80)
def rod(x,z,y1,y2,r=.1):
 ring('Post',(x,(y1+y2)/2,z),r,y2-y1,'Chrome','y')
 for y in (y1+.08,y2-.08):
  ring('End fitting',(x,y,z),r*1.35,.155,'Brushed','y',n=6)
def slot(x,y,z,k,h,w=.81):
 # 0→100 % calibrated channel with a sliding marker and a geared pickup.
 box('Meter bed',(x,y,z-.039),(w+.202,h+.351,.076),'Chrome',.024)
 box('Scale',(x,y,z+.011),(w+.122,h+.283,.03),'Porcelain',.012)
 box('Rail',(x-.24,y,z+.036),(.104,h+.14,.029),'Iron',.007)
 for j in range(51):
  a=y+h*(j/50-.5)
  box('Line',(x-.103,a,z+.034),(.16 if j%5==0 else .073,.013,.009),'Ink',.001)
  if j%5==0:text(str(2*j),(x+.19,a,z+.032),.161,'Ink')
 pivots[k]=(x-.24,y,z+.085)
 box('Traveller',(x-.24,y,z+.085),(.147,.14,.062),'Ink',.009,k)
 box('Fiducial',(x-.175,y,z+.128),(.283,.033,.032),'Signal',.005,k)
def pick_up(x,y,z,k):
 pivots[k]=(x,y,z)
 ring('Encoder',(x,y,z),.153,.046,'Black',g=k)
 ring('Knurled end',(x,y,z+.022),.106,.055,'Brushed',g=k,n=9)
 box('Index',(x,y+.055,z+.061),(.022,.095,.025),'Signal',.003,k)
