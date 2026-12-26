
bed(9.341,-2.169,.311,2.623)
group=collection('02 • Backlit profile comparator')
X=-2.229
Y=.149
bank(-1.782,1.037,5.274,2.681,1.046)
box('Screen bezel',(-1.782,1.055,.592),(5.071,2.431,.102),'Iron',.049)
box('Backlight',(-1.782,1.055,.674),(4.98,2.346,.062),'Porcelain',.027)
box('Substrate',(-1.782,Y-.019,.727),(4.777,.036,.021),'Ink',.003)
for i in range(1,60):
 a=i*pi/60
 w=.138 if i%10==0 else .083 if i%5==0 else .039
 r=1.717-w/2
 ob=box('Protractor',(X+r*cos(a),Y+r*sin(a),.72),(w,.013,.012),'Steel',.002)
 ob.rotation_euler.y=-a
 if i%10==0:text(str(3*i),(X+1.873*cos(a),Y+1.873*sin(a),.726),.141,'Ink')
text('180',(X-1.86,Y+.094,.728),.131,'Ink')
pivots['tangent']=(X,Y,.812)
box('Tangent',(X+.841,Y,.812),(1.682,.023,.019),'Signal',.004,'tangent')
ring('Contact point',pivots['tangent'],.053,.047,'Signal')
group=collection('03 • Drop dosing, optical axis and specimen mount')
for x in [-4.123,.516]:
 barrel('Support',x,-2.172,-.222,.113,'Chrome',-.262)
 barrel('Lock',x,-2.172,-1.801,.179,'Steel',-.262,n=8)
bank(-1.772,-1.957,2.118,.394,1.627)
barrel('Stage',-1.772,-1.798,-1.541,.291,'Chrome')
box('Specimen tray',(-1.772,-1.496,0),(1.522,.103,.853),'Steel',.017)
box('Specimen',(-1.772,-1.415,0),(1.34,.058,.755),'Ivory',.011)
barrel('Dosing collar',-1.772,-.513,-.197,.18,'Steel')
barrel('Syringe',-1.772,-.929,-.415,.095,'Glass')
barrel('Metering tip',-1.772,-1.2,-.812,.019,'Chrome')
for sg in [-1,1]:
 x=-1.772+1.845*sg
 bank(x,-1.211,.659,.677,.81)
 box('Stand',(x,-1.841,0),(.24,.674,.349),'Steel',.031)
 ring('Objective',(x-sg*.507,-1.21,0),.225,.424,'Black','x')
 for j in range(4):ring('Focus collar',(x-sg*(.401+.059*j),-1.21,0),.242,.026,'Brushed','x')
 ring('Lens',(x-sg*.721,-1.21,0),.197,.036,'Glass','x')
 plate('LED' if sg<0 else 'CCD',(x,-1.203,.451),.453,.196)
group=collection('04 • Symmetric immersion-work scale')
bank(2.753,-.137,3.396,4.056,1.576)
box('Index housing',(2.014,.368,.873),(1.296,2.731,.12),'Black',.049)
box('Immersion ruler',(2.014,.368,.953),(1.147,2.638,.062),'Ivory',.018)
for j in range(29):
 y=-.843+2.262*j/28
 w=.272 if j%2==0 else .137
 box('Tick',(1.521+w/2,y,.994),(w,.014,.011),'Ink',.002)
 if j%2==0:text(str(5*j-70),(2.191,y,1.001),.148,'Ink')
text('Wi / mJ m-2',(2.011,1.567,1),.157,'Ink')
cursor('moveYwork',1.646,-.843,1.04,.367,.042)
ctrl(3.516,.766,'wheel',.589,.967)
ctrl(3.512,-.521,'selector',.374,.95)
box('Register',(2.759,-1.592,.86),(2.689,.72,.061),'Black',.021)
for j in range(3):text(str(30+20*j),(2.016+.646*j,-1.498,.907),.182,'Ivory')
text('mN/m',(3.821,-1.611,.907),.141,'Ivory')
cursor('moveXsurface',2.016,-1.767,.931,.353,.042)

