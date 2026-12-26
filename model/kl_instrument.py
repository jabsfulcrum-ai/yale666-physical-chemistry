
bed(9.46,-2.028,.29,2.84)
group=collection('02 • Optical rail and monochromatic source')
for z in [-.39,.39]:
 silverRail(-4.413,1.626,-.487,z,.084)
for x in [-3.8,-1.31,1.022]:
 box('Rail mount',(x,-.441,0),(.686,.343,1.189),'Iron',.077)
 barrel('Kinematic post',x,-.51,.027 if x==-1.31 else .392,.152,'Brushed')
 barrel('Focus collar',x,-.275,.107,.226,'Black')
 for z in (-.39,.39):ring('Clutch',(x,-.487,z),.16,.869,'Chrome','x')
for x,w,r,mat in [(-3.97,.741,.64,'Steel'),(-3.395,.476,.412,'Iron'),(-3.114,.12,.477,'Chrome'),(-3.029,.072,.39,'Ink'),(.744,.108,.474,'Brushed'),(.961,.348,.358,'Black'),(1.331,.404,.55,'Steel')]:
 ring('Optical housing',(x,.646,.031),r,w,mat,'x')
for j in range(8):ring('Emitter fin',(-4.363+j*.099,.646,.031),.756,.042,'Iron','x',n=64)
for x in [-2.998,.689]:ring('Aperture',(x,.646,.031),.353,.044,'Black','x',inner=.237)
box('Quartz base',(-1.31,.015,0),(2.257,.289,1.099),'Iron',.041)
box('Contrast screen',(-1.31,.679,-.296),(2.119,1.11,.091),'Black',.034)
for x in [-2.327,-.293]:
 box('Quartz', (x,.697,0),(.059,1.31,.81),'Glass',.016)
 for z in [-.427,.427]:box('Pressure strip',(x,.701,z),(.074,1.235,.06),'Chrome',.011)
box('Cell lid',(-1.31,1.322,0),(2.249,.16,1.04),'Brushed',.048)
for x in [-1.963,-.65]:
 barrel('Seal',x,1.395,1.546,.211,'Black')
 barrel('Stopper',x,1.532,1.67,.232,'Brushed',n=12)
plate('SAMPLE',(-1.31,.016,.566),1.129,.211)
pipe('Detector lead',[(1.428,.599,-.362),(1.673,.597,-.362),(1.649,-.659,-.362),(2.01,-.667,-.362)],.055,'Rubber')
group=collection('03 • Attenuation carriage')
bank(-1.407,-1.319,6.061,1.409,1.484)
box('Absorbance scale',(-1.456,-1.144,.79),(3.84,.654,.089),'Ivory',.042)
ticks(-3.076,-1.14,.853,3.24,30,.252)
for j in range(7):text(format(.5*j,'g'),(-3.076+.54*j,-1.321,.866),.179,'Ink')
silverRail(-3.321,.414,-1.663,.889,.051)
cursor('moveXfilter',-3.076,-1.561,.913,.048,.267)
ring('Carriage',(-3.076,-1.663,.889),.119,.254,'Chrome','x',g='moveXfilter')
text('A',(-3.749,-1.148,.803),.239,'Ivory')
ctrl(1.011,-1.317,'wheel',.415,.895)
group=collection('04 • Product channel')
bank(3.142,-.052,2.79,3.956,1.527)
ranges[code]=[(0,3),(0,200)]
dial(1,3.142,.525,1.246,z=1.036)
ctrl(3.142,-1.282,'selector',.379,.916)
for x in [2.122,4.14]:
 for j in range(5):box('Vent',(x,-1.022-j*.114,.793),(.346,.045,.026),'Ink',.011)

