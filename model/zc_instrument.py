
bed(9.31,-2.183,.329,2.782)
group=collection('02 • Probability trace and indexed cursor')
bank(2.364,0,4.975,4.311,.924)
box('Plot glass',(2.36,.316,.532),(4.711,3.057,.09),'Black',.045)
for j in range(11):
 x=.316+.436*j
 box('Engraved grid',(x,.275,.592),(.006,2.35,.004),'Steel',.001)
 if j%2==0:text(str(round(j/10,1)),(x,-1.07,.608),.12,'Ivory')
for j in range(6):
 y=-.9+.47*j
 box('Level grid',(2.496,y,.592),(4.36,.009,.004),'Steel',.001)
 text(str(round(j/5,1)),(.018,y,.608),.14,'Ivory')
silverRail(.195,4.788,1.698,.687)
cursor('moveXread',.316,.337,.694,.018,2.718)
ring('Eye',(.316,1.698,.687),.091,.237,'Chrome','x',.053,'moveXread')
cursor('moveYmarker',.164,-.9,.694,.203,.041)
text('P / B',(.248,1.665,.607),.142,'Ivory')
text('M / N',(2.417,-1.511,.568),.196,'Ivory')
for o in list(group.objects):o.location.x-=.31
for k in ['moveXread','moveYmarker']:
 x,y,z=pivots[k];pivots[k]=(x-.31,y,z)
group=collection('03 • Combination indexing drum')
rim('Combination wheel',-2.45,.428,.252,1.784)
for j in range(100):
 a=j*pi/50
 b=box('Division',(-2.45+1.434*sin(a),.428+1.434*cos(a),.35),(.021,.184 if j%5==0 else .066,.011),'Ink',.002)
 b.rotation_euler.y=a
 if j%10==0:text(str(j),(-2.45+1.173*sin(a),.428+1.173*cos(a),.358),.161,'Ink')
pivots['disc']=(-2.45,.428,.411)
ring('Spoked index',pivots['disc'],.981,.212,'Brushed',inner=.732,g='disc')
for j in range(6):
 a=j*pi/3
 b=box('Radial arm',(-2.45+.45*sin(a),.428+.45*cos(a),.437),(.137,.922,.126),'Steel',.031,'disc')
 b.rotation_euler.y=a
box('Reading edge',(-2.45,1.392,.59),(.036,1.146,.054),'Signal',.004,'disc')
ring('Hub',(-2.45,.428,.52),.273,.274,'Chrome',g='disc',n=8)
bank(-2.45,-1.67,3.984,.899,1.1)
ctrl(-3.274,-1.68,'wheel',.36,.667)
ctrl(-1.528,-1.68,'selector',.248,.679)

