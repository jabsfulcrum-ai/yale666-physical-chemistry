
bed(9.28,-2.091,.265,2.87)
group=collection('02 • Cutaway solvent shell')
cx=-2.22
for y,r,mat in [(-1.89,.859,'Black'),(-1.73,.654,'Chrome'),(-1.55,.424,'Steel')]:
 barrel('Stem',cx,y-.205,y+.112,r,mat)
for r,w,mat in [(1.715,.28,'Iron'),(1.62,.36,'Chrome'),(1.531,.44,'Black')]:
 ring('Shell',(cx,.096,0),r,w,mat,inner=r-.102,n=128)
for j in range(12):
 a=(j+.5)*pi/6
 x=cx+1.32*cos(a);y=.096+1.32*sin(a)
 ring('Solvent seat',(x,y,.031),.265,.396,'Brushed')
 ring('Solvent disc',(x,y,.238),.217,.106,'Ivory')
 ring('Centre',(x,y,.302),.053,.047,'Steel')
for sg,key in [(1,'moveYjaw'),(-1,'moveYbase')]:
 y=.096+sg*.383
 cursor(key,-.556,y,.44,.604,.11)
 ring('Slider',(-.555,y,.502),.146,.097,'Chrome',g=key)
 barrel('Guide',-.556,-1.01,1.2,.052,'Steel',.305)
bank(2.427,-.038,3.924,4.106,.818)
group=collection('03 • Branch meter')
ring('Half-circle',(2.427,.074,.442),1.779,.08,'Ivory',span=pi,n=108)
ring('Lamp channel',(2.427,.074,.506),1.48,.051,'Black',inner=1.282,span=pi,n=96)
for j in range(5):
 a=pi*(1-j/4)
 text(str(j*25),(2.427+1.073*cos(a),.074+1.073*sin(a),.527),.169,'Ink')
pivots['yieldNeedle']=(2.427,.074,.637)
box('Needle',(2.427,.851,.637),(.038,1.598,.044),'Signal',.009,'yieldNeedle')
ring('Pivot',(2.427,.074,.67),.219,.176,'Chrome',g='yieldNeedle')
text('REACTION   /   %',(2.427,-.408,.46),.148,'Ivory')
ctrl(1.527,-1.231,'wheel',.565,.598)
ctrl(3.386,-1.231,'selector',.423,.598)

