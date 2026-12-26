
bed(9.066,-2.259,.285,2.478)
group=collection('02 • Thermal bath, 80 indexed copies')
x,y=-.477,.109
for r,d,z,m,b in [(2.299,.797,.014,'Steel',0),(2.27,.196,.47,'Chrome',2.054),(2.132,.145,.507,'Black',0),(2.023,.074,.584,'Brushed',1.974),(.747,.148,.631,'Steel',0)]:
 ring('Bath',(x,y,z),r,d,m,inner=b,n=136)
for i in range(80):
 a=pi*(i%20)/10+(i//20)*pi/20;r=.923+.311*(i//20)
 X=x+r*sin(a);Y=y+r*cos(a)
 ring('Replica seat',(X,Y,.622),.113,.104,'Chrome',inner=.085,n=28)
 ring('Cavity',(X,Y,.643),.086,.069,'Black',n=24)
for i in range(60):
 a=i*pi/30
 o=box('Vane',(x+2.148*sin(a),y+2.148*cos(a),.592),(.017,.112 if i%5==0 else .061,.023),'Ink',.002)
 o.rotation_euler.y=a
pivots['bath']=(x,y,.733)
for i in range(6):
 a=i*pi/3
 o=box('Impeller',(x+.368*sin(a),y+.368*cos(a),.737),(.139,.532,.092),'Chrome',.026,'bath')
 o.rotation_euler.y=a
ring('Centre',(x,y,.813),.264,.134,'Black',g='bath')
screw(x,y,.891,'bath',.127)
group=collection('03 • Thermal control')
for i,X in enumerate((-3.592,2.604)):
 bank(X,-.056,1.28,4.287,1.217)
 box('Scale',(X,.008,.658),(.939,3.986,.088),'Ivory',.029)
 text(['T / K','P'][i],(X,1.823,.747),.159,'Ink')
 ticks(X-.311,-1.694,.738,3.316,50,.142,True)
 for j in range(11):text(str(j*100 if not i else round(j/20,2)),(X+.131,-1.694+.3316*j,.749),.145,'Ink')
 cursor(['moveYT','moveYp'][i],X-.274,-1.694,.807,.294,.055)
bank(3.991,-.367,1.162,3.761,1.293)
ctrl(3.984,.78,'wheel',.438,.81)
ctrl(3.983,-1.255,'selector',.31,.822)

