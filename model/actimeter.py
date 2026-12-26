"""§4.8 Differential activity bridge. Independent 0.8-pitch screws, one coaxial pressure dial."""
from pathlib import Path
src=Path(__file__).with_name('liquid_instruments.py')
exec(compile(src.read_text(),str(src),'exec'))
kind='actimeter'
travel=(3.2,0,0)
labels=['Raoult reference','Twin carriages','Pointers','Acetone x = 0.6','Partial pressure','Pure B','Return']
def law(t):
 x=progress(t)
 a=x*math.exp(math.log(23.3/27.78)*((1-x)/.4)**2)
 p=46.3*a
 assert 0<=x<=1 and 0<=a<=1 and abs(p-46.3*a)<1e-8
 return x,a,p
group=collection('01 • Split castings')
for x,w,stamp in [(-2.17,3.998,'ACTIVITY   /   04.08'),(1.975,4.144,'35 C    /   46.3 kPa')]:
 box('Lower casting',(x,-2.099,-.086),(w,.373,2.126),'Iron',.061)
 box('Nickel facing',(x,-1.908,-.086),(w-.109,.079,2.028),'Brushed',.021)
 plate(stamp,(x,-2.103,.986),2.24,.29)
 for d in [-1,1]:
  screw(x+d*1.65,-2.091,.997)
  for z in [-.761,.627]:
   ring('Foot',(x+d*1.473,-2.381,z),.26,.203,'Rubber','y')
   ring('Seat',(x+d*1.473,-2.293,z),.291,.071,'Chrome','y')
group=collection('02 • Pressure difference / double pointer')
X=-2.245
for sign in [-1,1]:
 x=X+sign*1.299
 box('Base shoe',(x,-1.784,-.278),(.639,.182,1.005),'Black',.018)
 pipe('Fork',[(x,-1.76,-.243),(x,-1.391,-.243),(X+.853*sign,-.827,-.243)],.172,'Brushed')
 ring('Bearing holder',(x,-1.5,-.26),.16,.489,'Steel','y',n=6)
dial(X,.143,.205,1.714,'P B / kPa',15,True)
for j in range(30):
 a=(j-14.5)*pi/19
 ring('Peripheral knurl',(X+1.691*sin(a),.143+1.691*cos(a),-.168),.048,.439,'Brushed',n=14)
for sign,lab,mat in [(-1,'IDEAL','Ink'),(1,'MODEL','Signal')]:
 plate(lab,(X+sign*.517,-1.732,.218),.828,.218)
 box('Reading key',(X+sign*.517,-1.733,.193),(.863,.287,.042),'Chrome',.014)
 box('Legend stroke',(X+sign*.788,-1.733,.249),(.047,.125,.018),mat,.006)
group=collection('03 • Twin screw comparator')
for x in [.222,3.923]:
 ring('Column',(x,-.126,-.338),.121,3.528,'Chrome','y')
 for y in [-1.76,-.858,1.217,1.665]:union(x,y,-.338,.159)
for y,key,lead,lab,tag in [(1.223,'liquid','leadX','x B    /    100','Black'),(-.905,'gas','leadA','a B    /    100','Signal')]:
 center=2.072
 box('Open beam',(center,y+.228,-.163),(4.19,.851,.325),'Iron',.06)
 box('Scale carrier',(center,y+.233,.043),(4.046,.759,.125),'Chrome',.034)
 box('Graduated scale',(center,y+.228,.12),(3.888,.65,.049),'Porcelain',.018)
 text(lab.replace('/    100','x    100'),(center,y+.443,.159),.148,'Ink')
 for j in range(51):
  x=.472+.064*j
  box('Fiducial',(x,y+.042,.155),(.012 if j%5 else .019,.082 if j%5 else .173,.008),'Ink',.002)
  if j%10==0:text(str(j*2),(x,y+.247,.158),.125,'Ink')
 for x in [.259,3.885]:
  screw(x,y+.437,.168)
  box('Bearing block',(x,y-.204,.136),(.169,.479,.477),'Steel',.029)
  screw(x,y-.203,.386)
  ring('Bearing race',(x,y-.279,.169),.14,.192,'Iron','x')
  ring('Drive stop',(x,y-.279,.169),.107,.22,'Chrome','x')
 pivots[lead]=(center,y-.279,.169)
 ring('Lead screw core',(center,y-.279,.169),.067,3.479,'Brushed','x',g=lead)
 pts=[]
 for j in range(161):
  t=(j-80)/38
  a=-2*pi*t
  pts.append((center+t*.8,y-.279+.073*cos(a),.169+.073*sin(a)))
 pipe('Ball screw helix',pts,.022,'Bronze',lead,radius=.003)
 ring('Thumb drum',(4.087,y-.279,.169),.193,.218,'Iron','x',g=lead,n=68)
 ring('Stem',(3.972,y-.279,.169),.067,.105,'Chrome','x',g=lead)
 for j in range(15):
  a=j*pi*2/15
  ring('Roller knurl',(4.089,y-.279+.193*cos(a),.169+.193*sin(a)),.018,.204,'Brushed' if j else 'Signal','x',g=lead,n=10)
 pivots[key]=(.472,y-.279,.169)
 ring('Travelling nut',(.472,y-.279,.169),.141,.193,'Black','x',inner=.104,g=key,n=36)
 box('Pointer blade',(.472,y-.099,.322),(.039,.467,.038),tag,.007,key)
 screw(.472,y-.279,.354,key,r=.051)
for j in [-1,1]:
 pipe('Mechanical takeoff',[(.197,.141+.366*j,-.35),(-.278,.141+.366*j,-.35),(-.861,.141+.366*j,-.35)],.071,'Bronze')
 pipe('Extension',[(.197,.141+.366*j,-.35),(.197,.141+.744*j,-.35)],.071,'Bronze')
for x,tag in [(1.131,'Ink'),(3.006,'Signal')]:
 for y in [-.38,.46]:
  ring('Coupler',(x,y,-.114),.262,.156,'Steel','y')
  ring('Seal',(x,y,-.114),.235,.182,'Chrome','y')
 ring('Transmission',(x,.04,-.114),.167,.812,'Glass','y',inner=.133)
 ring('Torsion rod',(x,.04,-.114),.083,.812,tag,'y')
 for j in range(5):ring('Compression collar',(x,-.17+j*.102,-.114),.098,.036,'Brushed','y')
for y in [-.458,.545]:
 box('Tie bar',(2.072,y,-.22),(3.726,.119,.304),'Brushed',.022)
native()
verify()
render((-6.071,3.872,19.219),-.165,58.4)
