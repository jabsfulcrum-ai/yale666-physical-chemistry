
bed(9.257,-2.068,.354,2.611)
group=collection('02 • Open Langmuir trough and micrometer drive')
bank(0,-.943,8.793,2.263,1.702)
box('Optical backing',(0,1.088,-.773),(8.056,1.944,.143),'Iron',.063)
box('Air space',(0,1.492,-.683),(7.826,1.019,.051),'Ivory',.018)
box('Bath',(0,.585,-.683),(7.826,.798,.051),'Liner',.016)
box('Water',(0,.559,-.182),(7.697,.843,.863),'Glass',.011)
box('Surface',(0,.99,.351),(7.727,.025,.053),'Chrome',.004)
box('Sight edge',(0,.247,.814),(7.997,.182,.088),'Steel',.025)
for sign in [-1,1]:
 x=4.019*sign
 bank(x,1.041,.369,1.786,1.827)
 barrel('Nut',x,1.931,2.331,.111,'Steel',n=8)
 screw(x,2.168,.132,r=.071)
silverRail(-4.153,4.153,2.125,.137,.061)
for i in range(57):ring('Screw pitch',(-3.777+i*.135,2.125,.137),.074,.047,'Steel','x',.058,n=16)
box('Fixed blade',(-3.755,1.172,.047),(.109,.842,1.644),'Black',.015)
k='moveXblade'
pivots[k]=(-3.7,1.421,.083)
box('Pressure barrier',(-3.643,1.231,.029),(.114,.906,1.659),'Steel',.015,k)
box('Sight line',(-3.681,1.231,.879),(.037,.922,.024),'Signal',.004,k)
barrel('Carrier',-3.643,1.627,2.151,.054,'Chrome',.137,k)
ring('Travel nut',(-3.643,2.125,.137),.135,.278,'Iron','x',.076,k,n=8)
screw(-3.643,2.125,.296,k,.071)
plate('AIR',(3.314,1.807,-.603),.736,.199)
plate('H2O',(3.306,.473,.388),.744,.185)
group=collection('03 • Film area and molecular footprint')
box('Readout case',(-1.668,-.933,.971),(5.143,1.896,.111),'Iron',.057)
for k,y,lbl in [('moveXarea',-.517,'A / cm2'),('moveXmean',-1.362,'nm2')]:
 X=-3.78
 box('Panel',(-1.668,y,1.057),(4.966,.784,.062),'Ivory',.022)
 upper=k=='moveXarea'
 count=40 if upper else 35
 ticks(X,y-.188,1.104,4.182,count,.12)
 for i in range(count//5+1):
  text(str(i*50) if upper else format(i/10,'.1f'),(X+4.182*i*5/count,y+.048,1.103),.136,'Ink')
 text(lbl,(-1.695,y+.244,1.104),.159,'Ink')
 silverRail(X-.156,X+4.338,y-.279,1.143,.023)
 ring('Shoe',(X,y-.279,1.143),.058,.146,'Steel','x',.024,k)
 cursor(k,X,y-.171,1.217,.038,.217)
box('Limit strip',(2.614,-.477,.947),(2.898,.663,.079),'Black',.031)
for j,nm in enumerate(['0.205','0.220','0.216']):text(nm,(1.884+.745*j,-.364,1.004),.161,'Ivory')
cursor('moveXhead',1.884,-.622,1.037,.474,.051)
ctrl(1.889,-1.434,'wheel',.455,1.056)
ctrl(3.442,-1.489,'selector',.348,1.062)

