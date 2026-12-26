
bed(9.19,-2.154,.307,2.678)
group=collection('02 • Twin activation-energy gates')
bank(-2.286,-1.865,4.074,.576,1.642)
box('Energy scale',(-2.283,.156,.116),(.892,3.975,.219),'Ivory',.037)
for j in range(51):
 y=-1.435+.066*j
 for sg in [-1,1]:
  box('Division',(-2.285+sg*.331,y,.239),(.201 if j%5==0 else .089,.011,.012),'Ink',.002)
 if j%5==0:text(str(j),(-2.284,y,.239),.143,'Ink')
plate('kJ/mol',(-2.285,2.018,.271),.837,.192)
for j in range(2):
 x=-3.396+2.223*j
 for sg in [-1,1]:
  barrel('Column',x+sg*.412,-1.62,2.197,.053,'Chrome')
  barrel('Seal',x+sg*.412,2.084,2.249,.104,'Iron',n=8)
 box('Light channel',(x,.215,.124),(.406,3.423,.371),'Steel',.039)
 box('Window',(x,.215,.319),(.188,3.352,.03),'Black',.011)
 key='frame' if not j else 'moveYbarrier'
 if j:pivots[key]=(x,1.865,.459)
 box('Barrier',(x,1.865,.459),(1.279,.054,.044),'Signal',.009,key)
 for sg in [-1,1]:
  barrel('Gate lock',x+sg*.412,1.753,1.987,.099,'Steel',g=key,n=8)
  screw(x+sg*.412,1.865,.127,key,.051)
 plate('Ea '+str(j+1),(x,-1.868,.867),1.229,.286)
silverRail(-3.85,-.732,2.16,0)
group=collection('03 • Thermal carriage and rate-constant ratio')
bank(2.034,-.191,4.293,3.919,1.628)
ranges[code]=((300,400),(0,60))
dial(1,2.034,.558,1.108,z=.968)
box('Temperature scale',(2.034,-.919,.891),(3.412,.555,.064),'Ivory',.011)
ticks(.621,-1.061,.936,2.826,50,.14)
for i in range(6):text(str(300+20*i),(.621+2.826*i/5,-.785,.946),.15,'Ink')
cursor('moveXtemp',.621,-1.06,.981,.043,.161)
plate('T / K',(2.034,-1.681,.875),1.346,.253)
ctrl(.569,-1.639,'wheel',.388,.995)
ctrl(3.5,-1.664,'selector',.281,.995)

