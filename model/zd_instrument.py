
bed(9.31,-2.108,.297,2.682)
group=collection('02 • Two manifolds')
bank(-.495,.03,5.881,4.192,1.174)
for i in range(4):
 x=-2.568+1.358*i
 box('Excited well',(x,.905,.636),(1.265,1.594,.061),'Brushed',.042)
 box('Black cavity',(x,.905,.68),(1.14,1.475,.061),'Black',.037)
 text(str(i+1),(x,1.447,.737),.147,'Ivory')
for j in range(2):silverRail(-3.171,2.258,1.906-.082*j,.751,.022)
cursor('moveXmask',-2.568,1.906,.784,.505,.102)
box('Lower well',(-.541,-1.065,.631),(5.373,1.287,.079),'Brushed',.037)
box('Ceramic sockets',(-.541,-1.065,.689),(5.193,1.146,.049),'Black',.034)
text('0',(-2.938,-.628,.749),.152,'Ivory')
text('500 K',(-.646,-.158,.672),.142,'Ivory')
for x,k,sx in [(-4.014,'moveYheat','T / K'),(3.464,'moveYread','P')]:
 bank(x,.028,.993,4.197,1.014)
 box('Vernier',(x,.012,.551),(.826,3.78,.065),'Porcelain',.018)
 for j in range(51):
  if k=='moveYheat' and j<5:continue
  y=-1.50+((j-5)/45*3.257 if k=='moveYheat' else 3.06*j/50)
  box('Scale tick',(x-.281,y,.594),(.162 if j%5==0 else .083,.012,.015),'Ink',.002)
  if j%5==0:text(str(j*20) if k=='moveYheat' else str(j/50),(x+.062,y,.599),.105,'Ink')
 text(sx,(x,-1.744,.607),.126,'Ink')
 cursor(k,x-.278,-1.50,.64,.255,.044)
for x,k in [(-2.201,'wheel'),(1.188,'selector')]:
 ctrl(x,-.147,k,.212 if k=='wheel' else .138,.797)

