
bed(9.147,-2.07,.291,2.814)
group=collection('02 • Flow channel and wall')
bank(-1.478,-.054,5.911,3.944,.71,'Steel',-.341)
box('Flow cell',(-1.476,.174,.217),(5.124,2.516,.276),'Black',.088)
for j in range(6):
 y=-.846+2.13*j/5
 box('Grid',(-1.473,y,.375),(4.912,.014,.008),'Steel',.003)
 text(str(j*20),(-4.212,y,.411),.129,'Ivory')
for j in range(9):
 x=-3.94+.615*j
 box('Crossline',(x,.219,.371),(.009,2.13,.008),'Steel',.002)
for y in [-1.095,1.53]:silverRail(-4.065,1.1,y,.474,.072)
box('Reactive slab',(-4.004,.209,.504),(.117,2.397,.184),'Brushed',.017)
for j in range(14):ring('Surface site',(-4.004,-.831+.16*j,.613),.056,.089,'Chrome')
cursor('moveXedge',-3.94,.216,.724,.031,2.611,'Ivory')
for y in [-1.095,1.53]:ring('Sleeve',(-3.94,y,.475),.141,.174,'Brushed','x',.079,'moveXedge')
cursor('moveYsurface',-4.029,-.846,.871,.273,.083)
box('Film scale',(-1.48,-1.583,.243),(5.35,.481,.148),'Ivory',.024)
ticks(-3.94,-1.575,.334,4.92,50,.161)
for j in range(6):text(str(j*100),(-3.94+.984*j,-1.703,.34),.14,'Ink')
group=collection('03 • Overall coefficient')
bank(3.094,-.031,2.548,4.037,1.32)
box('Meter',(3.067,.413,.712),(.974,2.869,.088),'Ivory',.034)
ticks(2.652,-.821,.776,2.45,20,.23,True)
for j in range(5):text(str(5*j),(3.203,-.821+2.45*j/4,.784),.172,'Ink')
cursor('moveYK',2.794,-.821,.803,.524,.064)
text('K    /    um s-1',(3.081,-1.148,.704),.136,'Ivory')
ctrl(2.58,-1.629,'wheel',.326,.847)
ctrl(3.676,-1.629,'selector',.268,.847)

