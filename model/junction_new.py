"""§7.7. Direct liquid contact / computed junction contribution.
An undivided rectangular cuvette. No KCl bridge and no suggestion that
electrode EMFs can be ignored in a real lead-to-lead measurement."""
row=next(a for a in json.loads((root/'model/series.json').read_text()) if a[0]==code)
_,topic,name,title,en,sub,LL,RR,*extra=row
frames=json.loads((root/('artifacts/bench/'+code+'.json')).read_text())
right_cell=False
ranges={}
lib=(root/'model/heat_rigs.py').read_text()
exec(lib[lib.index('def barrel('):lib.index('def cell(')])
M['Glass'].node_tree.nodes.get('Principled BSDF').inputs['Alpha'].default_value=.052
bed(8.841,-1.932,.396,2.295)
X=-1.115
group=collection('02 • Optical flow cell / direct common window')
bank(X,-1.278,6.248,1.306,1.603)
box('Rear reflector',(X,.302,-.653),(5.719,1.83,.169),'Porcelain',.061)
box('Optical quartz',(X,.302,.621),(5.739,1.842,.101),'Glass',.033)
for sg in [-1,1]:
 x=X+sg*2.936
 box('End closure',(x,.302,0),(.231,1.816,1.617),'Iron',.053)
 box('End seal',(x,.302,.793),(.175,1.796,.079),'Brushed',.021)
 box('Seal',(X+sg*2.826,.302,.691),(.055,1.763,.078),'Black',.011)
 for j in range(5):screw(x,.31+(j-2)*.377,.846,r=.054)
 y=.301+sg*.92
 box('Horizontal retainer',(X,y,0),(6.167,.192,1.692),'Iron',.051)
 box('Retainer',(X,y,.827),(6.033,.138,.074),'Steel',.022)
 for j in range(6):screw(X+(j-2.5)*1.105,y,.867,r=.044)
 for j in range(17):
  xx=X+(j-8)*.134
  box('Window fiducial',(xx,y-sg*.106,.677),(.021,.153 if j%4==0 else .068,.01),'Ink',.002)
 box('Contact plane index',(X,y-sg*.088,.871),(.059,.204,.017),'Signal',.004)
# No membrane or vertical strip between the two solutions.
for j in range(15):
 y=-.27+j*.083
 box('Midline reticle',(X,y,-.562),(.015,.036,.009),'Brushed',.001)
group=collection('03 • Two filling ports and isolation valves')
for sg in [-1,1]:
 xx=X+sg*2.023
 for lo,hi,r,m,bore in [(1.307,1.395,.611,'Chrome',.287),(1.394,1.475,.548,'Rubber',.287),(1.446,1.899,.483,'Glass',.429),(1.847,1.931,.514,'Brushed',.39),(1.921,2.028,.457,'Iron',0),(2.018,2.082,.277,'Steel',0),(2.059,2.235,.097,'Chrome',0)]:
  barrel('Fill port',xx,lo,hi,r,m,bore=bore)
 barrel('Surface',xx,1.749,1.765,.424,'Glass')
 barrel('Meniscus',xx,1.745,1.769,.425,'Chrome',bore=.405)
 for j in range(12):
  a=j*pi/6
  barrel('Cap flute',xx+.455*cos(a),1.932,2.012,.027,'Chrome',.455*sin(a),n=12)
 ring('Stopcock',(xx,2.211,0),.075,.591,'Iron','x')
 for d in [-1,1]:ring('Valve end',(xx+d*.265,2.211,0),.091,.062,'Brushed','x')
 for d in [-1,1]:
  barrel('Stay',xx+.397*d,1.374,1.928,.031,'Steel',-.31)
  barrel('Stay nut',xx+.397*d,1.322,1.412,.069,'Chrome',-.31,n=6)
 plate('a1' if sg<0 else 'a2',(xx,1.226,.895),.676,.221)
box('Contact marker mount',(X,1.464,0),(1.824,.315,.449),'Iron',.045)
plate('1    |    2',(X,1.469,.234),1.611,.263)
group=collection('04 • Log activity control / direct ratio indication')
bank(X,-1.292,5.984,1.083,.111,'Iron',.842)
ctrl(X-2.232,-1.299,'wheel',.411,1.004)
ctrl(X+2.213,-1.364,'selector',.291,1.004)
box('Slider frame',(X,-1.274,.942),(3.169,.851,.086),'Black',.053)
box('Slider',(X,-1.166,1.002),(3.022,.521,.056),'Porcelain',.026)
for j in range(51):
 x=X-1.363+2.726*j/50
 h=.149 if j%5==0 else .064
 box('Activity graduation',(x,-1.408+h*.5,1.039),(.019 if j%5==0 else .011,h,.011),'Ink',.001)
 if j%5==0:text(format(j/50,'.1g'),(x,-1.087,1.045),.146,'Ink')
ring('Travel rail',(X,-1.514,.995),.047,2.853,'Chrome','x')
for sg in [-1,1]:ring('Travel stop',(X+sg*1.449,-1.514,.994),.069,.091,'Steel','x')
key='moveXactivity'
pivots[key]=(X-1.363,-1.514,.995)
ring('Slide',pivots[key],.077,.177,'Steel','x',.048,key)
box('Index',(X-1.363,-1.394,1.095),(.044,.357,.044),'Signal',.006,key)
text('a1 / a2',(X,-1.763,.931),.144,'Porcelain')
group=collection('05 • Computed junction offset / signed mirror scale')
cx=3.115
cy=.09
bank(cx,.037,2.022,3.932,1.39)
for m,z,w,h in [('Black',.749,1.825,3.73),('Chrome',.797,1.723,3.609),('Iron',.841,1.664,3.567),('Porcelain',.884,1.551,3.481)]:
 box('Linear gauge',(cx,cy,z),(w,h,.063),m,.029)
box('Mirror strip',(cx+.384,cy,.926),(.134,3.254,.016),'Steel',.008)
for j in range(-40,41):
 yy=cy+j*.0385
 h=.423 if j%10==0 else .282 if j%5==0 else .178
 box('mV division',(cx+.287-h*.5,yy,.924),(h,.021 if j%10==0 else .012,.011),'Ink',.001)
 if j%10==0:
  text(('+' if j>0 else '')+str(j//10),(cx-.421,yy,.928),.218,'Ink')
for sg in [-1,1]:
 barrel('Rail stop',cx+.63,cy+1.602*sg-.05,cy+1.602*sg+.05,.092,'Steel',.973,n=8)
barrel('Rail',cx+.63,cy-1.612,cy+1.612,.042,'Chrome',.973)
key='moveYoffset'
pivots[key]=(cx+.63,cy,.973)
barrel('Bearing',cx+.63,cy-.063,cy+.063,.083,'Iron',.973,key,.043)
box('Indicating arm',(cx+.264,cy,1.017),(.793,.051,.06),'Signal',.011,key)
screw(cx+.618,cy,1.066,key,.046)
plate('CALC   /   mV',(cx,-1.763,.789),1.48,.219)
for sg in [-1,1]:
 for yy in [.661,1.241,-1.247]:
  if sg<0:ring('Coupling',(1.982,yy,-.128),.132,.381,'Steel','x')
  ring('Shoulder',(1.983+sg*.09,yy,-.128),.169,.047,'Chrome','x')
