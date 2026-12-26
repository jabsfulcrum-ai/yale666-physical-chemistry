
bed(9.345,-2.173,.319,2.643)
group=collection('02 • Three independent capillary outlets in a cutaway bath')
X=-1.531
surface=.734
lo=-.006
bank(X,-.664,5.612,3.014,.416,'Iron',-.672)
box('Bath wall',(X,-.587,-.407),(5.48,2.727,.072),'Ivory',.022)
box('Water line',(X,surface,0),(5.462,.021,.904),'Glass',.006)
box('Water horizon',(X,surface,.532),(5.472,.019,.029),'Steel',.007)
for sg in [-1,1]:
 x=X+sg*2.731
 bank(x,-.541,.145,3.218,1.212)
 barrel('Elevator',x,1.067,2.302,.057,'Chrome')
 box('Window foot',(X,-1.994,sg*.074),(5.464,.282,1.053),'Steel',.023)
silverRail(X-2.743,X+2.743,2.253,0)
k='moveYprobe'
pivots[k]=(X,lo,0)
for index,rmm in enumerate([1,.5,2]):
 x=-3.288+1.457*index
 r=.148*rmm
 # Each inlet slides into its own sealed pressure head.
 barrel('Telescopic sleeve',x,.498,2.076,r+.052,'Steel',bore=r+.031)
 barrel('Pressure inlet',x,1.96,2.46,r+.094,'Iron',bore=r+.039)
 barrel('Sliding seal',x,1.932,2.069,r+.125,'Brushed',bore=r+.033)
 barrel('Capillary',x,lo,2.057,r+.027,'Chrome',g=k,bore=r)
 barrel('Rim',x,lo,lo+.043,r+.037,'Iron',g=k,bore=r)
 barrel('Marker',x,lo+.21,lo+.263,r+.038,'Signal',g=k,bore=r)
 v=[];faces=[]
 for j in range(17):
  phi=j*pi/32
  for i in range(60):
   a=i*pi/30
   v.append(P(r*cos(phi)*cos(a),-r*sin(phi),r*cos(phi)*sin(a)))
   if j:
    t=60*j+i;w=j*60+(i+1)%60
    faces.append((t-60,w-60,w,t))
 mesh('Hemisphere at peak pressure',v,faces,'Brushed',(x,lo,0),0,k,range(len(faces)))
 plate('r '+format(rmm,'.1f')+' mm',(x,1.402,.494),1.198,.262)
 for sg in [-1,1]:
  ring('Strut',(x+.453*sg,1.402,-.007),.024,.989,'Steel','z')
box('Bridge',(X,1.401,-.453),(5.479,.069,.116),'Brushed',.011)
box('Immersion scale',(.812,-.392,.45),(.534,2.537,.042),'Ivory',.009)
ticks(.59,-1.486,.478,2.22,30,.127,True)
for j in range(4):text(str(j*5),(.922,surface-j*.74,.484),.131,'Ink')
box('Depth indicator',(.617,lo,.578),(.173,.041,.025),'Signal',.005,k)
# Main probe guide telescopes into a pressure head behind the viewing hood.
cursor('moveXchannel',-3.288,1.172,.572,.851,.051)
group=collection('03 • Gauge pressure and capillary overpressure')
bank(2.935,.032,3.073,4.409,1.493)
ranges[code]=((0,110),(0,350))
dial(0,2.434,1.142,.947,z=.934)
dial(1,3.462,-.986,.949,z=.934)
ctrl(3.891,1.031,'selector',.288,.906)
ctrl(1.989,-1.008,'wheel',.441,.898)
plate('h / mm',(1.98,-1.696,.798),.856,.206)
plate('300 K',(3.901,1.846,.793),.777,.206)

