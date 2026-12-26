"""§7.1. Two suspended electrode pairs in a closed series circuit.

Orange wire from supply + to silver anode. Copper bus links silver cathode
to copper anode. Black wire from copper cathode to supply -. Only the
immersed metal zones change. Scale x is referenced to the insulated outer
edge of the strip. Dimensions are schematic, normalized per mol.
"""
row=next(a for a in json.loads((root/'model/series.json').read_text()) if a[0]==code)
_,topic,name,title,en,sub,LL,RR,*extra=row
frames=json.loads((root/('artifacts/bench/'+code+'.json')).read_text())
right_cell=False
ranges={'ea':((0,1),(0,1))}
lib=(root/'model/heat_rigs.py').read_text()
exec(lib[lib.index('def barrel('):lib.index('def cell(')])
# Two surfaces, one optically clear inspection wall. Use the original
# Glass shader with lower coverage in Cycles to keep the thin Ag foil legible.
M['Glass'].node_tree.nodes.get('Principled BSDF').inputs['Alpha'].default_value=.056
bed(8.77,-1.80,.428,2.34)
group=collection('02 • Isolated current source and paired recorders')
bank(0,-.081,2.32,3.44,1.398)
for side in (-1,1):
 x=.939*side
 for j in range(6):
  for sg in [-1,1]:
   box('Cooling fin',(x,.155+sg*(.26+.105*j),.74),(.241,.039,.029),'Ink',.006)
for i in range(2):
 yy=.919-i*1.30
 dial(i,0,yy,.619,z=.975)
 text('mol',(0,yy-.211,1.001),.103,'Ink')

bank(0,-1.398,2.115,.738,.332,'Black',.716)
ctrl(-.536,-1.433,'selector',.174,1.)
ctrl(.534,-1.392,'wheel',.265,1.)
for x,h in [(-.536,'A'),(.532,'t')]:
 text(h,(x+.415,-1.63,.923),.108,'Ivory')
for sg in (-1,1):
 x=.58*sg
 barrel('Supply bushing',x,1.628,1.749,.177,'Porcelain')
 barrel('DC lug',x,1.744,1.876,.142,'Signal' if sg<0 else 'Black',n=8)
 barrel('Supply terminal',x,1.876,1.931,.109,'Chrome')
 text('+' if sg<0 else '-',(x*1.59,1.426,.744),.252,'Porcelain')

for cname,x,mat in [('Ag',-2.72,'Brushed'),('Cu',2.72,'Bronze')]:
 group=collection(('03' if x<0 else '04')+' • '+cname+' / electrolyte bath and electrode mounts')
 box('Recessed foot',(x,-1.687,0),(2.652,.243,1.769),'Iron',.061)
 box('Insulating pad',(x,-1.544,0),(2.422,.065,1.576),'Rubber',.022)
 box('Sight floor',(x,-1.461,0),(2.366,.102,1.457),'Porcelain',.026)
 # Separate glass panels give the twin square troughs open tops and physical wall thickness.
 for sg in (-1,1):
  box('Wall',(x,-.28,.69*sg),(2.307,2.344,.047),'Glass',.014)
  box('End wall',(x+1.129*sg,-.28,0),(.047,2.344,1.341),'Glass',.014)
  box('Lapped edge',(x,.883,.69*sg),(2.341,.04,.048),'Chrome',.01)
  box('Top return',(x+1.139*sg,.883,0),(.064,.063,1.346),'Steel',.01)
  box('Meniscus',(x,.504,.652*sg),(2.208,.017,.015),'Liner',.003)
  box('Side meniscus',(x+sg*1.089,.504,0),(.015,.017,1.293),'Liner',.003)
  for z in [-.666,.666]:
   barrel('Tie',x+1.224*sg,-1.581,1.02,.059,'Steel',z)
   barrel('Shoulder',x+1.224*sg,-1.567,-1.375,.083,'Chrome',z)
   barrel('Hex collar',x+1.224*sg,.888,.989,.096,'Brushed',z,n=6)
   barrel('Lock washer',x+1.224*sg,.98,1.008,.076,'Black',z)
 box('Liquid plane',(x,.483,0),(2.194,.024,1.316),'Glass',.008)
 box('Matte diffuser',(x,-.291,-.742),(2.335,2.347,.042),'Ceramic',.014)
 plate(cname+'    /    '+('I' if x<0 else 'II'),(x,-1.687,.899),1.39,.204)
 for j in range(10):
  box('Fill mark',(x+1.03-((j%3==0)*.04),-1.26+.19*j,.717),(.16 if j%3==0 else .08,.012,.008),'Ink',.002)
 for sg in (-1,1):
  # Neutral rail and separate ceramic bushes prevent a short across the liquid.
  xp=x+.81*sg
  y=.967
  box('Crosshead',(x+1.016*sg,y,0),(.565,.125,1.499),'Iron',.036)
  for zz in [-.648,.648]:
   barrel('Saddle screw',x+1.188*sg,1.019,1.079,.078,'Chrome',zz,n=6)
   barrel('Screw recess',x+1.188*sg,1.075,1.082,.044,'Ink',zz,n=6)
  barrel('Ceramic bush',xp,.787,1.127,.15,'Porcelain')
  barrel('Binding post',xp,1.119,1.267,.125,mat,n=8)
  barrel('Index band',xp,1.214,1.304,.127,'Signal' if sg<0 else 'Black')
  barrel('Locking cap',xp,1.296,1.368,.094,'Chrome',n=6)
  box('Current tab',(xp+.042*(-sg),.714,0),(.081,.691,.448),mat,.009)
  ring('Tab rivet',(xp-.04*sg,.594,.238),.035,.024,'Steel',n=16)
  # Active strip runs between y=-1.308 and y=0.402. Edges stay clear of the bottom and the holder.
  width=.42 if sg<0 else .12
  key='coat'+cname+('P' if sg<0 else 'N')
  pivots[key]=(xp,-.453,0)
  box('Active strip '+key,(xp-sg*width/2,-.453,0),(width,1.71,.821),mat,.013,key)
  for sense in [-1,1]:
   # Thin rolled edges on the immersed foil. Anchor them to the active
   # strip, so they retain the moving face, including at zero charge.
   box('Rolled edge '+key,(xp-sg*width*.5,-.453+sense*.834,.416),(width*.976,.026,.014),'Steel',.004,key)
  box('Wet edge '+key,(xp-sg*width*.969,-.453,.417),(width*.054,1.672,.012),'Steel',.002,key)
  box('Polarity inset',(x+.921*sg,.735,.727),(.293,.209,.024),'Signal' if sg<0 else 'Black',.014)
  text('+' if sg<0 else '-',(x+.921*sg,.735,.746),.226,'Porcelain')
 # A shallow etched scale under the active plates. Reading is from the meter, not the strip width.
 for j in range(13):
  box('Index',(x-.78+.13*j,-1.369,.721),(.011,.072 if j%3==0 else .041,.009),'Steel',.002)
group=collection('05 • DC bus and series bridge')
for sign,mat in [(-1,'Signal'),(1,'Black')]:
 pipe('Power lead',[(3.53*sign,1.327,0),(3.53*sign,2.37,0),(.58*sign,2.37,0),(.58*sign,1.879,0)],.059,mat,radius=.182)
 for x,h in [(3.53*sign,1.34),(.58*sign,1.91)]:
  barrel('Strain relief',x,h,h+.178,.088,'Rubber')
  barrel('Boot band',x,h+.1,h+.121,.091,'Chrome')
pipe('Series jumper',[(-1.91,1.327,0),(-1.91,1.925,0),(-1.91,1.925,-.724),(1.91,1.925,-.724),(1.91,1.925,0),(1.91,1.327,0)],.069,'Bronze',radius=.152)
for i in [-1,1]:
 barrel('Jumper solder',1.91*i,1.34,1.513,.099,'Steel')
