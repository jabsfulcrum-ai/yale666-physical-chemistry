
bed(9.26,-2.03,.27,3.35)
group=collection('02 • Transverse curvature')
def saddle(i,j):
 x=i/20-1;d=j/8-1
 return (-1.45+x*2.66,-.94+1.46*(1-x*x)**2+.99*d*d-.41*d,.12+1.31*d)
vv=[tuple(P(*saddle(i,j))) for i in range(41) for j in range(17)]
ff=[(i,i+1,i+18,i+17) for i in range(680) if i%17<16]
mesh('Machined saddle',vv,ff,'Steel',(0,0,0),0,'frame',range(len(ff)))
for j in range(0,17,2):pipe('Section',[saddle(i,j) for i in range(41)],.019,'Signal' if j==8 else 'Chrome')
for i in range(0,41,2):pipe('Isoline',[saddle(i,j) for j in range(17)],.012,'Brushed')
for x in [-4.11,1.21]:
 for j in [4,12]:
  _,y,z=saddle(0,j)
  barrel('Socket',x,-2.04,y,.093,'Chrome',z)
 barrel('Post',x,-2.03,2.05,.087,'Brushed',-1.22)
 ring('Clamp',(x,1.91,-1.22),.149,.26,'Iron','y')
silverRail(-4.11,1.21,1.93,-1.22,.071)
box('Head',(-1.45,1.93,-.49),(.59,.31,1.78),'Iron',.048)
pivots['moveYtip']=(-1.45,1.21,.15)
barrel('Stylus',-1.45,.866,2.098,.079,'Chrome',.15,'moveYtip')
barrel('Probe',-1.45,.826,1.043,.112,'Signal',.15,'moveYtip')
group=collection('03 • Rate scales')
bank(3.12,.08,2.694,4.22,1.34)
for x,needleKey,lab,lo,d in [(2.534,'moveYT','T / K',280,24),(3.727,'moveYlg','log k',-3,2)]:
 box('Scale',(x,.534,.723),(1.006,3.19,.071),'Ivory',.033)
 ticks(x-.45,-.89,.774,2.8,25,.204,True)
 for j in range(6):text(str(lo+j*d),(x+.19,-.89+.56*j,.786),.136,'Ink')
 cursor(needleKey,x-.243,-.89,.844,.459,.052)
 text(lab,(x,-1.218,.71),.144,'Ivory')
ctrl(2.502,-1.648,'wheel',.336,.841)
ctrl(3.754,-1.648,'selector',.292,.841)

