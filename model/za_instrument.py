
bed(9.29,-2.19,.278,2.5)
group=collection('02 • Addressable quantum state rack')
bank(-2.13,-.046,4.772,4.29,1.14)
for j in range(5):
 y=-1.339+.72*j
 box('Ceramic channel',(-2.13,y,.618),(4.42,.502,.045),'Ivory',.022)
 box('Inset',(-2.31,y,.65),(3.68,.36,.048),'Black',.025)
 for i in range(9):
  x=-3.89+.395*i
  ring('Port',(x,y,.70),.139,.062,'Chrome',n=40)
  ring('Window',(x,y,.738),.114,.019,'Iron',n=32)
 text(str(j),(-.2,y,.672),.205,'Ink')
for x in [-4.372,.101]:barrel('Rack guides',x,-1.73,1.947,.06,'Chrome',.80)
k='moveYgate'
pivots[k]=(-2.13,-1.339,.83)
for x in [-4.372,.101]:
 barrel('Lock',x,-1.512,-1.166,.105,'Steel',.80,k)
 screw(x,-1.339,.913,k)
for sign in [-1,1]:box('Level sight',(-2.135,-1.339+sign*.28,.895),(4.497,.043,.035),'Signal',.009,k)
group=collection('03 • Energy and multiplicity')
bank(2.45,-.044,3.98,4.29,1.154)
ranges[code]=((0,20),(0,10))
dial(0,1.501,.951,.914,z=.901)
dial(1,3.405,.951,.914,z=.901)
box('Slide insert',(2.46,-.285,.649),(3.636,.546,.064),'Black',.036)
for i,word in enumerate(['BOX','ROTOR','SPRING']):text(word,(.99+1.47*i,-.211,.704),.145,'Ivory')
cursor('moveXscale',.99,-.432,.738,.606,.064)
ctrl(1.656,-1.306,'wheel',.587,.735)
ctrl(3.37,-1.347,'selector',.366,.738)

