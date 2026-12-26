
bed(9.368,-2.137,.31,2.62)
group=collection('02 • Two sets of indexed seats')
for j in range(2):
 x=-3.25+3.002*j
 bank(x,.966,2.735,2.472,1.19)
 box('Inlay',(x,.936,.65),(2.509,2.232,.058),'Black',.056)
 text('LR'[j],(x,1.847,.713),.187,'Porcelain')
 for q in range(12):
  X=x-.746+.497*(q%4);Y=1.328-.55*(q//4)
  ring('Socket',(X,Y,.744),.161,.11,'Chrome',inner=.133,n=24)
  ring('ID',(X,Y,.738),.132,.102,'Iron',n=24)
  text(str(q+1),(X,Y+.217,.719),.091,'Ivory')
group=collection('03 • Logarithmic comparison')
bank(-1.753,-1.21,5.603,1.723,1.366)
for j,k in enumerate(['moveXways','moveXentropy']):
 y=-.91-.688*j
 box('Scale',(-1.713,y,.742),(5.242,.548,.061),'Porcelain',.024)
 ticks(-3.612,y-.18,.784,4.04,50 if not j else 35,.123)
 for i in range(6 if j==0 else 8):
  text(str(i if j else i*200),(-3.612+4.04*i/(7 if j else 5),y+.101,.793),.136,'Ink')
 text('S/k' if j else 'W',(-4.052,y,.788),.169,'Ink')
 cursor(k,-3.612,y-.125,.833,.039,.238)
group=collection('04 • Combinatorial wheel')
bank(2.885,-.045,3.237,4.148,1.204)
rim('Selections',2.884,.666,.689,1.378)
for j in range(12):
 a=j*pi/6
 text(str(j)+'/12',(2.884+.978*sin(a),.666+.978*cos(a),.801),.169,'Ink')
 ring('Gate',(2.884+.736*sin(a),.666+.736*cos(a),.821),.07,.05,'Black')
pivots['combinator']=(2.884,.666,.905)
box('Fraction index',(2.884,1.087,.902),(.066,.853,.059),'Signal',.019,'combinator')
ring('Centre',(2.884,.666,.931),.255,.128,'Steel',n=12)
ctrl(2.113,-1.431,'wheel',.439,.739)
ctrl(3.618,-1.434,'selector',.309,.729)

