
bed(9.363,-2.199,.284,2.494)
group=collection('02 • Isovolumetric membrane chambers')
X=-1.996
bank(X,-1.738,5.222,.912,1.485)
for sign in [-1,1]:
 x=X+sign*1.229
 bank(x,.423,2.382,3.422,.504,'Steel',-.413)
 box('Ionic layer',(x,.147,-.061),(2.135,2.624,.092),'Liner',.041)
 plate('P / NaCl' if sign<0 else 'NaCl',(x,1.832,-.072),1.247,.272)
 for i in [-1,1]:
  barrel('Tie rod',x+i*1.132,-1.271,2.174,.039,'Chrome',.297)
  barrel('Nut',x+i*1.132,2.09,2.234,.088,'Iron',.297,n=8)
 for y in [-1.184,1.587]:silverRail(x-1.094,x+1.094,y,.258,.035)
box('Membrane',(X,.159,.287),(.166,2.788,.227),'Ivory',.016)
for j in range(17):ring('Membrane pore',(X,-1.07+j*.154,.405),.042,.011,'Iron',n=12)
box('Initial salinity',(X,-1.718,.793),(4.864,.601,.062),'Ivory',.023)
ticks(-4.212,-1.832,.845,4.432,50,.098)
for i in range(11):text(str(i),(-4.212+.4432*i,-1.623,.857),.156,'Ink')
cursor('moveXsalt',-4.212,-1.848,.903,.046,.201)
group=collection('03 • Osmotic pressure and fixed ion charge')
bank(2.761,-.132,3.534,4.127,1.448)
ranges[code]=((0,10),(0,13))
dial(1,2.761,.704,1.104,z=.985)
box('Charge selector',(2.761,-.791,.799),(2.737,.579,.064),'Black',.018)
for j in range(3):text('P '+str(2**j)+'-',(2.043+.718*j,-.685,.851),.153,'Ivory')
cursor('moveXz',2.043,-.946,.89,.461,.043)
ctrl(1.978,-1.637,'wheel',.407,.933)
ctrl(3.513,-1.651,'selector',.318,.941)

