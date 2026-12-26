"""§7.12. Mechanical potential comparator. The two viewing drums hold
stationary symbols of H2 and crystalline Zn, not reaction vessels.
Two opposing cursors share one potential scale. No gas, current or
deposition rates are predicted by this instrument."""
row=next(a for a in json.loads((root/'model/series.json').read_text()) if a[0]==code)
_,topic,name,title,en,sub,LL,RR,*extra=row
frames=json.loads((root/('artifacts/bench/'+code+'.json')).read_text())
right_cell=False
ranges={}
lib=(root/'model/heat_rigs.py').read_text()
exec(lib[lib.index('def barrel('):lib.index('def cell(')])
M['Glass'].node_tree.nodes.get('Principled BSDF').inputs['Alpha'].default_value=.063
bed(8.761,-1.924,.392,2.762)
group=collection('02 • Aligned thresholds / one common potential scale')
bank(0,.134,2.576,4.128,1.371)
box('Comparator sill',(0,.206,.744),(2.312,3.746,.102),'Iron',.043)
box('Rule',(0,.188,.809),(1.267,3.428,.058),'Porcelain',.031)
text('E    /    V',(0,2.046,.818),.175,'Ivory')
for i in range(101):
 y=-1.363+3.12*i/100
 h=.184 if i%10==0 else .102 if i%5==0 else .061
 for sg in [-1,1]:
  box('Graduation',(sg*(.621-.5*h),y,.849),(h,.014 if i%5==0 else .008,.011),'Ink',.001)
 if i%10==0:
  text('%.1f'%(-1.2+i*.01),(0,y,.854),.154,'Ink')
for sg in [-1,1]:
 x=.957*sg
 barrel('Guide',x,-1.478,1.886,.044,'Chrome',.876)
 for y in [-1.448,1.851]:
  ring('Stop',(x,y,.811),.081,.199,'Iron')
  screw(x,y,.932,r=.055)
 key='moveYhydrogen' if sg<0 else 'frame'
 y=-1.363 if sg<0 else -1.363+3.12*.438
 if sg<0:pivots[key]=(x,y,.876)
 barrel('Carriage',x,y-.135,y+.135,.088,'Steel',.876,key,.046)
 box('Flag',(x,y,.972),(.437,.217,.079),'Black',.014,key)
 text('H2' if sg<0 else 'Zn',(x,y,1.016),.139,'Porcelain',key)
 box('Threshold',(sg*.57,y,.928),(.528,.041,.025),'Signal' if sg<0 else 'Ink',.003,key)
 box('Flag wire',(sg*.788,y,.948),(.143,.047,.036),'Signal' if sg<0 else 'Chrome',.006,key)
for j,l in enumerate(['H2','=','Zn']):
 text(l,((j-1)*.726,-1.642,.824),.157,'Porcelain')
box('Selector rail',(0,-1.818,.74),(1.937,.061,.041),'Black',.008)
pivots['moveXchoice']=(0,-1.801,.792)
box('Decision cursor',pivots['moveXchoice'],(.348,.079,.048),'Signal',.008,'moveXchoice')
group=collection('03 • Hydrogen molecule / hexagonal zinc cluster')
def site(label,p,r,m,segments=40):
 bm=bmesh.new()
 bmesh.ops.create_uvsphere(bm,u_segments=segments,v_segments=segments//2,radius=r)
 d=B.data.meshes.new(label);bm.to_mesh(d);bm.free()
 ob=place(label,d,m);ob.location=P(*p)
 for poly in d.polygons:poly.use_smooth=True
for sg in [-1,1]:
 x=2.782*sg
 bank(x,-1.263,1.78,1.343,1.372)
 barrel('Insulator',x,-.702,-.331,.353,'Black')
 box('Foot',(x,-.604,0),(1.33,.117,1.217),'Brushed',.044)
 ring('Bridge',(sg*1.468,.719,0),.209,.552,'Steel','x')
 ring('Insulation',(sg*1.49,.719,0),.229,.128,'Black','x')
 for r,z,d,mat,bore in [(1.275,-.525,.442,'Iron',0),(1.029,-.274,.113,'Ink',0),(1.267,.147,1.042,'Steel',1.039),(1.322,.645,.204,'Iron',1.043),(1.308,.762,.103,'Chrome',1.019),(1.244,.813,.068,'Black',1.016),(1.207,.843,.041,'Brushed',1.069),(1.054,.849,.033,'Chrome',1.022),(1.021,.841,.013,'Glass',0)]:
  ring('Viewer',(x,.633,z),r,d,mat,inner=bore,n=112)
 for j in range(12):
  a=pi*j/6
  screw(x+1.273*cos(a),.633+1.273*sin(a),.828,r=.036)
 plate('H2' if sg<0 else 'Zn',(x,-.196,.89),.821,.241)
 if sg<0:
  for d in [-1,1]:
   site('H',(x+d*.389,.705+d*.158,.325+d*.109),.406,'Chrome',64)
   ring('Stand-off',(x+d*.389,.705+d*.158,-.086),.053,.341,'Black')
  pipe('H-H',[(x-.389,.547,.216),(x+.389,.863,.434)],.115,'Brushed',radius=.048)
 else:
  # Staggered compact planes, hcp c/a exaggerated very slightly to
  # separate the two projected basal layers of the teaching model.
  a=.338
  for layer in [-1,0,1]:
   for u in range(-2,3):
    for v0 in range(-2,3):
     dx=(u+.5*v0+(0 if layer else .5))*a
     dy=(sqrt(3)*v0/2+(0 if layer else sqrt(3)/6))*a
     if math.hypot(dx,dy)>.706:continue
     site('Zn',(x+dx,.688+dy,.265+layer*.309),.164,'Brushed' if layer else 'Steel',24)
 plate('ETA  H2' if sg<0 else 'pH',(x,-1.728,.739),.931,.194)
 if sg<0:ctrl(x,-1.119,'wheel',.391,.819)
 else:
  box('Backing',(x,-1.094,.722),(1.42,.989,.064),'Iron',.073)
  ctrl(x,-1.177,'selector',.301,.866)
