
bed(9.251,-2.16,.292,2.739)
group=collection('02 • Paired ratio scales')
bank(0,-.067,8.854,4.159,1.234)
for i,k in enumerate(['ratio','composition']):
 x=-2.56+5.12*i;y=.563
 rim('Calibrated drum',x,y,.713,1.531)
 for j in range(101):
  a=(.01*j-.5)*pi*1.5
  h=.132 if j%10==0 else .058
  ob=box('Ratio scale',(x+1.221*sin(a),y+1.221*cos(a),.815),(.016,h,.01),'Ink',.001)
  ob.rotation_euler.y=a
  if j%10==0:text(str(round(j*(.01 if i else .025),2)),(x+.989*sin(a),y+.989*cos(a),.83),.127,'Ink')
 text('B / TOTAL' if i else 'K',(x,y-.626,.835),.152,'Ink')
 pivots[k]=(x,y,.905)
 box('Lance',(x,y+.491,.916),(.059,1.412,.035),'Signal',.012,k)
 ring('Rolling hub',(x,y,.963),.426,.175,'Black',g=k)
 for j in range(24):
  o=box('Gear',(x+.442*sin(j*pi/12),y+.442*cos(j*pi/12),.965),(.072,.088,.136),'Brushed',.005,k)
  o.rotation_euler.y=j*pi/12
 ring('Boss',(x,y,1.037),.286,.094,'Chrome',g=k)
 screw(x,y,1.119,k,.107)
group=collection('03 • Balance of populations')
box('Balance slot',(0,-1.42,.725),(8.02,.698,.193),'Black',.054)
silverRail(-3.963,3.963,-1.692,.885)
cursor('moveXcut',-3.845,-1.414,.951,.031,.51)
text('B',(-4.17,-1.398,.721),.218,'Signal')
text('A',(4.17,-1.398,.721),.218,'Ivory')
ctrl(0,1.126,'wheel',.631,.775)
ctrl(0,-.402,'selector',.407,.778)

