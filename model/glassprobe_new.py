"""§7.8. Two-electrode pH meter, figures 7.8.4–5. Left: an external
calomel reference, with its own salt junction. Right: Ag | AgCl in the
fixed internal filling solution, behind the spherical sensitive membrane.
The lower scale is the calculated membrane term only."""
row=next(a for a in json.loads((root/'model/series.json').read_text()) if a[0]==code)
_,topic,name,title,en,sub,LL,RR,*extra=row
frames=json.loads((root/('artifacts/bench/'+code+'.json')).read_text())
right_cell=False
ranges={}
lib=(root/'model/heat_rigs.py').read_text()
exec(lib[lib.index('def barrel('):lib.index('def cell(')])
M['Glass'].node_tree.nodes.get('Principled BSDF').inputs['Alpha'].default_value=.074
bed(9.04,-1.956,.388,3.876)
group=collection('02 • Open sample beaker / articulating holder')
c=-2.172
for lo,hi,r,m,bore in [(-1.956,-1.813,1.925,'Iron',0),(-1.813,-1.749,1.886,'Chrome',0),(-1.749,-1.689,1.808,'Rubber',0),(-1.689,-1.546,1.787,'Glass',0),(-1.552,.272,1.787,'Glass',1.724),(.245,.314,1.84,'Glass',1.736),(.281,.302,1.839,'Chrome',1.814),(.05,.067,1.72,'Glass',0),(.043,.078,1.718,'Steel',1.69)]:
 barrel('Beaker',c,lo,hi,r,m,bore=bore,n=100)
for j in range(15):
 y=-1.384+.098*j
 a=-.819
 w=.16 if j%5==0 else .088
 pipe('Volume gradation',[(c+1.797*sin(a+k*w/8),y,1.797*cos(a+k*w/8)) for k in range(9)],.008,'Ink',radius=.003)
xx=-4.048
for lo,hi,r,m in [(-1.947,-1.728,.239,'Iron'),(-1.731,-1.616,.192,'Chrome'),(-1.624,1.7,.083,'Chrome'),(1.204,1.561,.164,'Iron'),(1.659,1.77,.108,'Black')]:
 barrel('Support',xx,lo,hi,r,m,-.945)
ring('Support beam',(-2.52,1.379,-.945),.073,3.166,'Steel','x')
ring('Lock',(-4.044,1.382,-.703),.122,.258,'Black')
screw(-4.044,1.382,-.565,r=.077)
for x in [-3.112,-1.385]:
 box('Crosshead',(x,1.378,-.947),(.386,.27,.247),'Iron',.038)
 ring('Fork',(x,1.378,-.49),.076,.874,'Brushed')
 barrel('Clamp',x,1.289,1.463,.361,'Steel',bore=.292)
 screw(x-.247,1.209,-.853,r=.037)
group=collection('03 • Saturated calomel / salt junction / reference lead')
x=-3.112
for lo,hi,r,m,bore in [(.408,1.377,.277,'Glass',.235),(.398,.448,.244,'Chrome',0),(.448,.534,.221,'Chrome',0),(.528,.644,.226,'Porcelain',0),(.636,1.172,.224,'Glass',0),(1.149,1.174,.23,'Steel',.212),(1.235,1.577,.301,'Black',0),(1.571,1.635,.278,'Chrome',0),(1.632,1.763,.174,'Rubber',0)]:
 barrel('Calomel body',x,lo,hi,r,m,bore=bore)
barrel('Pt to Hg',x,.471,1.564,.026,'Steel')
barrel('Reference sheathing',x,.566,1.229,.053,'Glass',bore=.034)
for j in range(9):
 a=2*pi*j/9
 box('KCl excess solid',(x+.151*cos(a),.688+.018*cos(a*3),.151*sin(a)),(.071,.101,.07),'Ivory',.018)
pipe('Electrolyte side-arm',[(x+.206,.942,0),(x+.478,.942,0),(x+.478,-1.047,0)],.076,'Glass',radius=.117)
pipe('KCl lumen',[(x+.206,.942,0),(x+.478,.942,0),(x+.478,-1.047,0)],.028,'Brushed',radius=.117)
barrel('Frit',x+.478,-1.16,-1.018,.083,'Porcelain')
barrel('Frit collar',x+.478,-1.05,-.986,.101,'Chrome')
plate('REF',(x,1.419,.384),.654,.203)
group=collection('04 • Indicator / perforation-free bulb / internal reference')
x=-1.385
y=-.746
r=.606
neck=.202
phi=math.asin(neck/r)
n=96
# Open at the top only. The single continuous surface extends from the
# south pole, around the bulb and up the neck to the insulated holder.
v=[P(0,-r,0)]
faces=[]
profiles=[(r*sin(pi-(pi-phi)*i/56),r*cos(pi-(pi-phi)*i/56)) for i in range(1,57)]
profiles.append((neck,1.355-y))
for j,(rr,h) in enumerate(profiles):
 for i in range(n):
  a=i*2*pi/n
  v.append(P(rr*cos(a),h,rr*sin(a)))
  a0=1+j*n+i
  a1=1+j*n+(i+1)%n
  if j:faces.append((a0-n,a0,a1,a1-n))
  else:faces.append((0,a0,a1))
ob=mesh('Membrane',v,faces,'Glass',(x,y,0),0,'frame')
for poly in ob.data.polygons:poly.use_smooth=True
# Fine sectional edge in the observation plane makes the transparent
# membrane legible when immersed behind the second layer of beaker glass.
profile=[phi+(2*pi-2*phi)*k/128 for k in range(129)]
pipe('Bulb section edge',[(x+r*sin(a),y+r*cos(a),0) for a in profile],.012,'Steel',radius=.004)
for sg in [-1,1]:
 barrel('Stem section edge',x+sg*neck,-.177,1.16,.009,'Brushed',n=16)
# Thin optical edge highlights on the outside of the glass.
for yy,rr in [(-.175,.203),(.909,.186)]:
 barrel('Shoulder',x,yy-.011,yy+.011,rr,'Chrome',bore=rr-.014)
# The inner liquid surface is above the coated wire.
barrel('Internal meniscus',x,.901,.915,.181,'Glass')
barrel('Ag core',x,-.681,1.681,.047,'Chrome')
barrel('AgCl coating',x,-.703,.273,.089,'Porcelain')
for j in range(7):barrel('AgCl texture',x,-.662+j*.071,-.65+j*.071,.092,'Brushed')
for lo,hi,rr,m in [(1.114,1.226,.239,'Porcelain'),(1.212,1.573,.296,'Iron'),(1.569,1.657,.272,'Chrome'),(1.624,1.757,.181,'Black')]:
 barrel('Glass electrode head',x,lo,hi,rr,m)
plate('AgCl',(x,1.419,.395),.719,.203)
for j,xx in enumerate([-3.112,-1.385]):
 end=[.701,1.803][j]
 high=[2.493,2.245][j]
 mat='Rubber' if j==0 else 'Signal'
 for k in range(3):barrel('Sleeve',xx,1.682+.05*k,1.711+.05*k,.139,'Black')
 # Stagger the cable planes to avoid a crossing contact at the meter.
 dep=-.343 if not j else .171
 pipe('Measurement lead',[(xx,1.703,0),(xx,high,0),(xx+.229,high,dep),(end,high,dep),(end,1.913,dep)],.042,mat,radius=.134)
 barrel('Input bush',end,1.814,1.939,.119,'Brushed',dep)
 barrel('Plug',end,1.911,2.026,.081,mat,dep)
group=collection('05 • High impedance meter / sample pH and membrane term')
X=2.234
bank(X,.591,4.059,2.574,1.545)
for j in range(2):
 yy=1.209-j*1.213
 for zz,w,h,mat in [(.827,3.846,1.096,'Black'),(.864,3.764,1.016,'Chrome'),(.901,3.694,.936,'Iron'),(.939,3.616,.875,'Porcelain')]:
  box('Linear scale',(X,yy,zz),(w,h,.06),mat,.031)
 count=80 if not j else 60
 for k in range(count+1):
  xx=X-1.65+3.30*k/count
  major=k%10==0
  h=.163 if major else .108 if k%5==0 else .065
  box('Graduation',(xx,yy-.157+h*.5,.977),(.018 if major else .01,h,.009),'Ink',.001)
  if major:text(str(int(2+k/10) if not j else int(-600+20*k)),(xx,yy+.108,.983),.137,'Ink')
 text('pH' if not j else 'Em   /   mV',(X,yy+.296,.986),.156,'Ink')
 ring('Guide',(X,yy-.289,1.002),.029,3.481,'Steel','x')
 for sg in [-1,1]:ring('Bushing',(X+sg*1.744,yy-.289,1.002),.068,.113,'Black','x')
 key='moveXsample' if not j else 'moveXpotential'
 xx=X-1.65
 pivots[key]=(xx,yy-.289,1.002)
 ring('Guide shoe',pivots[key],.079,.143,'Iron','x',.033,key)
 box('Indicator',(xx,yy-.174,1.075),(.037,.333,.029),'Signal',.005,key)
group=collection('06 • Electrode selection and sample adjustment')
bank(X,-1.292,3.734,1.268,1.458,'Iron')
for i in [-1,1]:
 barrel('Spindle',X+i*1.467,-1.976,-1.855,.164,'Steel')
ctrl(X-1.167,-1.286,'wheel',.43,.88)
ctrl(X+1.164,-1.349,'selector',.292,.879)
box('Internal pH register',(X,-1.268,.771),(1.173,.709,.081),'Black',.026)
text('pH   IN',(X,-1.065,.823),.14,'Porcelain')
for i in range(3):text(str(1+i*3),(X+(i-1)*.341,-1.308,.824),.178,'Porcelain')
key='moveXinner'
pivots[key]=(X-.341,-1.498,.856)
box('Internal pH indicator',pivots[key],(.211,.049,.041),'Signal',.009,key)
