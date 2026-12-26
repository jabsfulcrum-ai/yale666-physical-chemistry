
bed(9.327,-2.153,.311,2.479)
group=collection('02 • Three synchronous stoichiometric racks')
bank(-1.973,-.057,5.077,4.188,1.245)
for i,ch in enumerate('NHA'):
 y=1.249-1.27*i
 label=['N2','H2','NH3'][i]
 box('Counter',(-1.482,y,.698),(3.932,.238,.091),'Black',.024)
 plate(label,(-3.982,y+.391,.699),.746,.212)
 box('Unit scale',(-1.482,y-.311,.692),(3.944,.313,.09),'Porcelain',.016)
 ticks(-3.327,y-.266,.746,3.69,30,.092)
 for j in range(4):text(str(j),(-3.327+j*1.23,y-.379,.75),.126,'Ink')
 silverRail(-3.467,.501,y+.212,.783,.028)
 key='moveX'+ch
 ring('Rack rider',(-3.327,y+.212,.783),.057,.113,'Steel','x',.029,key)
 cursor(key,-3.327,y+.121,.838,.031,.217)
 key='gear'+ch
 x=-3.997
 pivots[key]=(x,y-.088,.812)
 ring('Pinion',(x,y-.088,.812),.26,.131,'Brushed',g=key)
 for j in range(16):
  a=j*pi/8
  o=box('Tooth',(x+.269*cos(a),y-.088+.269*sin(a),.813),(.067,.055,.118),'Brushed',.007,key)
  o.rotation_euler.y=-a
 ring('Spindle',(x,y-.088,.914),.144,.086,'Black',n=8)
 box('Rotation mark',(x,y+.104,.895),(.046,.107,.027),'Signal',.003,key)
 screw(x,y-.088,.967,r=.084)
cursor('moveYselect',-3.993,1.481,.748,.441,.053)
group=collection('03 • Reaction rate per extent and per species')
bank(2.561,-.057,3.888,4.188,1.371)
ranges[code]=((0,.3),(0,.1))
dial(0,1.629,.941,.881,z=.953)
dial(1,3.495,.941,.881,z=.953)
box('Time scale',(2.55,-.382,.758),(3.445,.641,.084),'Ivory',.017)
ticks(1.118,-.563,.811,2.873,50,.096)
for i in range(6):text(str(2*i),(1.118+i*2.873/5,-.332,.814),.144,'Ink')
text('t / s',(2.552,-.174,.811),.144,'Ink')
cursor('moveXtime',1.118,-.572,.863,.039,.207)
ctrl(1.654,-1.379,'wheel',.489,.925)
ctrl(3.523,-1.481,'selector',.365,.925)

