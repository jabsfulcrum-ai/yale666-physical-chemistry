
bed(9.411,-2.067,.367,2.59)
group=collection('02 • Sample carousel')
bank(-1.952,.054,5.158,4.182,1.033)
for j,tag in enumerate(['NO','Cl2','I2']):
 x=-3.341+1.417*j
 barrel('Quartz specimen',x,-.032,1.438,.381,'Glass',.578,bore=.346)
 for y in [-.096,1.444]:
  barrel('Joint',x,y,y+.146,.415,'Chrome',.578)
  barrel('Clamp',x,y+.059,y+.113,.437,'Black',.578)
 for i in range(2):
  y=.452+i*.526
  ring('Sample', (x,y,.591),.181+.033*j,.386,'Signal' if i==1 and j==0 else 'Brushed',n=64)
 barrel('Link',x,.47,.976,.052,'Steel',.616)
 text(tag,(x,1.83,.582),.171,'Ivory')
silverRail(-3.891,-.024,-.356,.812)
cursor('moveXprobe',-3.341,-.356,.915,.704,.077)
box('Thermometer',(-1.943,-.768,.569),(4.23,.479,.058),'Porcelain',.028)
ticks(-3.81,-.91,.613,3.72,40,.109)
for i in range(5):text(str(200+i*100),(-3.81+.93*i,-.679,.618),.118,'Ink')
cursor('moveXtemp',-3.81,-.87,.631,.029,.208)
ctrl(-2.933,-1.512,'wheel',.408,.766)
ctrl(-1.036,-1.501,'selector',.265,.749)
group=collection('03 • Paired zero references')
for i,k in enumerate(['moveYq','moveYqZero']):
 x=1.735+i*1.838
 bank(x,0,1.495,4.131,1.38)
 box('Scale',(x,.006,.729),(1.271,3.744,.05),'Porcelain',.025)
 box('Read bar',(x-.016,-.02,.765),(.134,3.192,.026),'Steel',.011)
 for j in range(27):
  y=-1.541+3.042*j/26
  box('Index',(x-.215,y,.776),(.19 if j%2==0 else .069,.011,.009),'Ink',.001)
  if j%2==0:text(str(j/10),(x+.29,y,.774),.133,'Ink')
 cursor(k,x-.27,-1.541,.837,.36,.048)
 text(['q','q0'][i],(x,1.719,.774),.149,'Ink')

