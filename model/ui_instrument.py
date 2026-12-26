
bed(9.316,-2.163,.292,2.723)
group=collection('02 • Sectional Cottrell precipitator')
X=-2.255
for sg in [-1,1]:
 x=X+1.139*sg
 barrel('Collector support',x,-2.174,1.715,.088,'Steel')
 barrel('Shoe',x,-2.172,-1.996,.165,'Iron',n=8)
 box('Collector plate',(x,.461,0),(.104,2.097,1.455),'Chrome',.017)
 for y in [-.587,1.524]:ring('Grounded lug',(x,y,.729),.113,.122,'Iron',n=8)
 for j in range(13):
  y=-.429+j*.146
  ring('Deposit',(x-sg*(.146+.041*sin(j*12.44)),y,.272),.053+.019*cos(14*j),.084,'Bore',n=16)
 plate('+',(x-sg*.269,1.289,.246),.39,.235)
box('Housing',(X,.486,-.742),(2.419,2.193,.163),'Steel',.071)
barrel('Discharge wire',X,-.471,2.357,.024,'Ink')
for j in range(5):
 barrel('Insulator',X,1.677+j*.109,1.744+j*.109,.222,'Ivory')
plate('-', (X,1.324,.121),.381,.238)
for y in [-.526,1.568]:barrel('Flange',X,y-.059,y+.104,1.213,'Brushed')
v=[];faces=[]
for j in range(65):
 a=pi*j/32
 for y,r in [(-1.479,.339),(-.585,1.129)]:v.append(P(r*cos(a),y,r*sin(a)))
 if j:faces.append((j*2-2,j*2-1,j*2+1,j*2))
mesh('Dust hopper',v,faces,'Steel',(X,0,0),0,'frame',range(64))
barrel('Valve',X,-1.684,-1.45,.372,'Black',n=8)
barrel('Bin',X,-2.174,-1.674,.594,'Brushed')
plate('DUST',(X,-1.909,.624),.914,.223)
for y,sg,lab in [(-.223,-1,'IN'),(1.021,1,'OUT')]:
 x=X+sg*1.579
 ring('Duct',(x,y,-.343),.233,1.048,'Steel','x',.164)
 ring('Flange',(x+.381*sg,y,-.343),.32,.106,'Chrome','x',.164)
 plate(lab,(x+.107*sg,y,.015),.501,.192)
group=collection('03 • Paired mass registers')
bank(2.39,-.013,4.394,4.291,1.623)
for j,key in enumerate(['moveXcaught','moveXout']):
 y=1.299-j*1.166
 box('Register',(2.418,y,.893),(4.131,.951,.105),'Ivory',.036)
 box('Lights',(2.485,y+.33,.923),(3.765,.131,.069),'Black',.011)
 ticks(.679,y-.323,.956,3.613,50,.092)
 for i in range(6):text(str(20*i),(.679+i*3.613/5,y-.121,.964),.136,'Ink')
 text(['CAPTURE / mg','OUT / mg'][j],(2.462,y+.107,.965),.135,'Ink')
 cursor(key,.679,y-.301,1.023,.026,.184)
for j,pct in enumerate(['70%','95%','99%']):text(pct,(1.348+1.022*j,-.604,.871),.179,'Ivory')
cursor('moveXeff',1.348,-.773,.891,.56,.051)
ctrl(1.459,-1.483,'wheel',.446,1.062)
ctrl(3.421,-1.564,'selector',.366,1.062)

