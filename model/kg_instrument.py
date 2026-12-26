
bed(9.471,-2.157,.32,2.722)
group=collection('02 • Single and branching relay networks')
bank(-1.342,.076,6.256,4.468,1.292)
box('Optical breadboard',(-1.342,-.25,.715),(5.932,3.416,.066),'Black',.044)
box('Straight relay',(-1.342,1.658,.72),(5.917,.412,.07),'Black',.022)
box('Primary channel',(-1.342,1.658,.769),(5.08,.029,.012),'Steel',.003)
for i in range(6):
 x=-3.882+i*1.016
 text(str(i),(x,2.096,.683),.178,'Ivory')
 ring('Primary port',(x,1.658,.793),.112,.044,'Brushed',inner=.081,n=20)
 for j in range(2**i):
  y=-.259+3.044*((j+.5)/2**i-.5)
  ring('Port',(x,y,.796),.045,.023,'Steel',inner=.034,n=16,edge=.002)
  if i>0:
   y0=-.259+3.044*((j//2+.5)/2**(i-1)-.5)
   ob=box('Transfer line',(x-.508,(y+y0)/2,.756),(math.hypot(1.016,y-y0),.011,.011),'Steel',.001)
   ob.rotation_euler.y=-math.atan2(y-y0,1.016)
cursor('moveXgeneration',-3.882,1.926,.819,.415,.044)
cursor('moveYstop',-1.342,1.658,.871,.046,.289)
group=collection('03 • Carrier count')
bank(3.145,-.163,2.575,3.987,1.352)
box('Ruler',(2.493,-.132,.737),(.804,3.698,.075),'Ivory',.02)
ticks(2.16,-1.808,.789,3.35,32,.169,True)
for i in range(9):text(str(4*i),(2.706,-1.808+3.35*i/8,.8),.137,'Ink')
cursor('moveYcount',2.245,-1.808,.87,.259,.026)
plate('N',(3.555,1.447,.73),.743,.251)
ctrl(3.594,.426,'wheel',.48,.819)
ctrl(3.627,-1.127,'selector',.334,.825)

