
bed(9.368,-2.059,.265,3.107)
group=collection('02 • Enzyme site model')
cx=-2.31;cy=.096
for x in [-3.283,-1.337]:
 barrel('Support',x,-2.051,-1.411,.183,'Steel')
 barrel('Base',x,-2.061,-1.891,.307,'Chrome')
 box('Bearing',(x,-1.653,0),(.436,.386,.762),'Iron',.071)
for r,w,z,mat,inner in [(2.03,.493,-.142,'Iron',0),(1.975,.193,.188,'Chrome',1.883),(1.846,.146,.138,'Black',1.105),(1.187,.264,.15,'Steel',0),(1.123,.318,.255,'Brushed',1.058),(1.056,.085,.325,'Black',0)]:
 ring('Rotor',(cx,cy,z),r,w,mat,inner=inner,n=132)
for r,z,mat in [(.341,.411,'Iron'),(.293,.461,'Chrome'),(.249,.512,'Black')]:ring('Hub',(cx,cy,z),r,.116,mat)
text('S',(cx,cy,.586),.251,'Ivory')
for j in range(20):
 aa=2*pi*(j+.5)/20
 x=cx+1.485*cos(aa);y=cy+1.485*sin(aa)
 ring('Cassette',(x,y,.299),.208,.196,'Steel',n=36)
 ring('Pocket',(x,y,.391),.145,.063,'Black',n=36)
 o=ring('Open binding groove',(x,y,.493),.199,.197,'Ivory',inner=.143,span=1.44*pi,n=36)
 o.rotation_euler.y=-aa+.72*pi
 screw(cx+1.925*cos(aa),cy+1.925*sin(aa),.281,r=.044)
group=collection('03 • Substrate and initial rate rail')
bank(2.215,.027,4.319,4.155,1.327)
for x,lab,k,hi in [(1.123,'S  /  mmol L-1','moveYconc',12),(3.28,'v  /  umol min-1','moveYrate',100)]:
 box('Scale bezel',(x,.272,.733),(1.368,3.114,.209),'Chrome',.046)
 box('Scale bed',(x,.272,.841),(1.28,3.035,.077),'Porcelain',.041)
 ticks(x-.56,-1.123,.902,2.82,30 if hi==12 else 50,.321,True)
 ndiv=6 if hi==12 else 10
 for j in range(ndiv+1):text(format(hi*j/ndiv,'g'),(x+.363,-1.123+2.82*j/ndiv,.914),.159,'Ink')
 barrel('Runner',x-.097,-1.184,1.753,.036,'Brushed',.934)
 cursor(k,x-.291,-1.123,.976,.566,.057)
 ring('Carriage',(x-.097,-1.123,.94),.078,.122,'Black','y',.038,k)
 text(lab,(x,1.93,.738),.138,'Ivory')
cursor('moveYhalf',1.942,-1.123,.856,.368,.092)
text('Km',(1.963,-.935,.925),.156,'Ivory','moveYhalf')
box('Half speed reference',(2.492,.287,.873),(.355,.084,.032),'Signal',.009)
text('1/2',(2.456,.486,.853),.136,'Ivory')
ctrl(1.123,-1.661,'wheel',.343,.789)
ctrl(3.28,-1.705,'selector',.234,.795)
for j in range(6):box('Grille',(1.964+.107*j,-1.668,.696),(.054,.398,.024),'Black',.009)

