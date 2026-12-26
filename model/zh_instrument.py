
bed(9.271,-2.087,.313,2.831)
group=collection('02 • Fixed lattice points')
def pt(i,j,k):return (-3.92+1.025*i+.256*k,-1.434+.943*j+.147*k,.842-.665*k)
for i in range(4):
 for j in range(4):
  pipe('Depth',[pt(i,j,0),pt(i,j,2)],.019,'Chrome')
  for k in range(3):
   if i==0:pipe('Row',[pt(0,j,k),pt(3,j,k)],.018,'Brushed')
   if j==0:pipe('Height',[pt(i,0,k),pt(i,3,k)],.018,'Brushed')
   ring('Site',pt(i,j,k),.096,.077,'Ink',inner=.068,n=20)
for x in [-4.261,.047]:
 barrel('Post',x,-2.113,2.073,.097,'Steel')
 for y in [-1.958,1.922]:barrel('Socket',x,y,y+.184,.163,'Chrome')
for y in [-1.895,1.981]:silverRail(-4.286,.089,y,.058,.069)
group=collection('03 • Limit at 3R')
bank(2.638,-.037,3.683,4.096,1.36)
box('Heat capacity scale',(1.264,.034,.742),(.492,3.58,.051),'Ivory',.021)
ticks(1.074,-1.526,.783,3.104,30,.177,True)
cursor('moveYheat',1.396,-1.526,.823,.204,.062)
text('3R',(1.253,1.691,.793),.13,'Ink')
ranges[code]=((0,1000),(0,25))
dial(0,2.614,1.028,.858,z=.961)
dial(1,3.438,-.634,.913,z=.981)
ctrl(2.135,-.72,'wheel',.339,.829)
ctrl(2.094,-1.578,'selector',.233,.849)

