
bed(9.338,-2.157,.321,2.627)
group=collection('02 • Suspended dialysis bag and rinse plumbing')
X=-2.15
bank(X,-1.908,4.773,.489,1.731)
box('Bath back',(X,-.133,-.52),(4.284,3.121,.106),'Steel',.045)
box('Bath',(X,-.308,-.134),(4.273,2.653,.587),'Glass',.038)
for sign in [-1,1]:
 x=X+2.125*sign
 barrel('Pillar',x,-1.78,1.983,.061,'Chrome')
 barrel('Lock',x,1.688,1.972,.11,'Iron',n=8)
 x=X+1.177*sign
 barrel('Hanger',x,1.118,1.888,.042,'Steel')
 barrel('Seam',x,-1.347,1.335,.052,'Chrome',.211)
 ring('Clip',(x,1.298,.225),.114,.157,'Black',n=8)
 screw(x,1.298,.311,r=.063)
silverRail(X-2.165,X+2.165,1.821,0)
box('Membrane',(X,-.041,.199),(2.337,2.576,.056),'Ivory',.026)
for i in range(17):
 for sg in [-1,1]:ring('Pore',(X+sg*1.064,-1.202+i*.14,.233),.023,.007,'Steel',n=10)
for y in [-1.324,1.238]:ring('Closure',(X,y,.231),.054,2.341,'Steel','x')
pipe('Inlet',[(-4.452,2.166,-.018),(-3.817,2.166,-.018),(-3.817,.906,-.018)],.069,'Chrome')
pipe('Drain',[(-.361,-1.326,0),(-.361,-1.331,.912),(-.361,-1.996,.912)],.064,'Steel')
pivots['drain']=(-.361,-1.334,1.019)
ring('Drain knob',pivots['drain'],.177,.178,'Black',n=12,g='drain')
box('Index',(-.361,-1.245,1.128),(.028,.146,.031),'Signal',.003,'drain')
plate('DIALYSIS BAG',(X,-1.911,.899),1.994,.246)
group=collection('03 • Exchange counter and assay')
bank(2.673,-.216,3.786,3.881,1.493)
ranges[code]=((0,4),(0,100))
dial(1,2.673,.599,.99,z=.954)
box('Exchange bank',(2.673,-.695,.803),(3.329,.545,.062),'Ivory',.026)
for i in range(5):text(str(i),(1.321+.676*i,-.617,.846),.184,'Ink')
cursor('moveXcount',1.321,-.847,.872,.315,.054)
ctrl(1.782,-1.532,'wheel',.417,.911)
ctrl(3.536,-1.582,'selector',.334,.911)

