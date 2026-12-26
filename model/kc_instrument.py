
bed(9.223,-2.154,.307,2.665)
group=collection('02 • Perforated strip-chart recorder')
bank(-1.603,.01,5.833,4.327,1.244)
for x in [-4.166,1.035]:
 barrel('Paper roller',x,-1.376,1.903,.152,'Chrome',.69)
 for y in [-1.372,1.847]:
  barrel('Knurl',x,y-.056,y+.152,.178,'Black',.69,n=16)
  screw(x,y,.866,r=.047)
box('Chart',(-1.562,.312,.741),(5.164,3.186,.087),'Porcelain',.038)
for i in range(22):
 for x in [-4.006,.888]:ring('Feed hole',(x,-1.171+.141*i,.79),.033,.009,'Ink',n=12)
for j in range(13):
 x=-3.829+j*4.572/12
 box('Time grid',(x,.439,.791),(.008,2.711,.007),'Brushed',.002)
 if j%2==0:text(str(10*j),(x,-1.034,.8),.163,'Ink')
for j in range(11):
 box('Y grid',(-1.543,-.669+2.212*j/10,.791),(4.582,.008,.009),'Brushed',.002)
text('t / min',(-1.519,-1.186,.804),.133,'Ink')
silverRail(-4.015,.931,-1.335,.977,.039)
pivots['moveXreader']=(-3.829,-1.335,.977)
ring('Bushing',pivots['moveXreader'],.082,.169,'Steel','x',.041,'moveXreader')
box('Time index',(-3.829,.448,.981),(.012,2.736,.014),'Ink',.003,'moveXreader')
box('Triangle tab',(-3.829,-1.242,1.018),(.046,.116,.026),'Signal',.001,'moveXreader')
box('Axis bank',(-1.536,-1.758,.697),(5.159,.516,.072),'Black',.036)
for j,word in enumerate(['pA','ln pA','1 / pA']):text(word,(-3.04+1.504*j,-1.699,.742),.175,'Ivory')
cursor('moveXaxis',-3.04,-1.914,.783,.765,.035)
group=collection('03 • Partial pressure readout and record transport')
bank(2.967,-.272,2.887,3.765,1.459)
ranges[code]=((0,120),(0,90))
dial(1,2.967,.365,1.088,z=.921)
ctrl(2.283,-1.401,'wheel',.443,.921)
ctrl(3.656,-1.471,'selector',.318,.921)

