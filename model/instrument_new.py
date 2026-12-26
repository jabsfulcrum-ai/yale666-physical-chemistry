row=next(a for a in json.loads((root/'model/series.json').read_text()) if a[0]==code)
_,topic,name,title,en,sub,LL,RR,*extra=row
frames=json.loads((root/('artifacts/bench/'+code+'.json')).read_text())
right_cell=False
ranges={}
lib=(root/'model/heat_rigs.py').read_text()
exec(lib[lib.index('def barrel('):lib.index('def cell(')])
def silverRail(x1,x2,y,z,r=.048):
 ring('Hardened rail',((x1+x2)/2,y,z),r,x2-x1,'Chrome','x')
 for xx in (x1,x2):
  ring('Cap',(xx,y,z),r*1.87,.114,'Steel','x')
def ticks(x,y,z,L,count,height=.12,vertical=False):
 for j in range(count+1):
  t=j/count*L
  h=height*(1 if j%5==0 else .5)
  box('Graduation',(x+(h/2 if vertical else t),y+(t if vertical else h/2),z),(h if vertical else .013,.013 if vertical else h,.008),'Ink',.001)
def cursor(k,x,y,z,w,h,mat='Signal'):
 pivots[k]=(x,y,z)
 box('Index '+k,(x,y,z),(w,h,.036),mat,.008,k)
def rim(label,x,y,z,r):
 for rr,depth,dist,mat in [(1,.301,-.178,'Iron'),(.987,.088,-.022,'Chrome'),(.941,.049,.033,'Black'),(.888,.028,.069,'Ivory')]:
  ring(label,(x,y,z+dist),r*rr,depth,mat,n=112)
 for j in range(8):screw(x+r*.963*cos(pi*j/4),y+r*.963*sin(pi*j/4),z+.021,r=.038)
file=root/'model'/(code+'_instrument.py')
exec(compile(file.read_text(),str(file),'exec'))
assert set(pivots)==set(frames[0][0]),(pivots.keys(),frames[0][0].keys())
