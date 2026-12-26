"""§7.9. Layered LiCoO2 / electrolyte and separator / graphite.
Enlarged cutaway. Lattice dimensions are illustrative. Orange exchangeable
markers occupy registry sites in galleries, never a metal plating layer."""
row=next(a for a in json.loads((root/'model/series.json').read_text()) if a[0]==code)
_,topic,name,title,en,sub,LL,RR,*extra=row
frames=json.loads((root/('artifacts/bench/'+code+'.json')).read_text())
right_cell=False
ranges={}
lib=(root/'model/heat_rigs.py').read_text()
exec(lib[lib.index('def barrel('):lib.index('def cell(')])
M['Glass'].node_tree.nodes.get('Principled BSDF').inputs['Alpha'].default_value=.042
bed(8.86,-1.947,.389,2.41)
group=collection('02 • Cutaway pouch / opposed buses')
bank(0,-1.324,8.377,1.235,1.791)
box('Case rear',(0,.487,-.714),(7.91,2.416,.194),'Iron',.061)
box('Electrolyte backdrop',(0,.475,-.598),(7.314,2.313,.067),'Porcelain',.022)
box('Inspection glass',(0,.464,.654),(7.216,2.218,.037),'Glass',.014)
for sg in [-1,1]:
 x=3.718*sg
 box('Case end',(x+.229*sg,.481,0),(.298,2.449,1.723),'Iron',.048)
 box('Collector',(x,.499,0),(.181,2.46,1.374),'Brushed' if sg<0 else 'Bronze',.026)
 box('Collector front',(x,.453,.682),(.186,2.381,.081),'Chrome' if sg<0 else 'Bronze',.013)
 box('Retaining strip',(x+.228*sg,.488,.849),(.204,2.386,.075),'Steel',.022)
 for j in range(6):screw(x+.23*sg,-.555+j*.419,.896,r=.067)
 box('Lip',(sg*1.844,1.623,0),(3.643,.162,1.533),'Black',.031)
 plate('LiCoO2' if sg<0 else 'C',(2.282*sg,1.624,.817),1.267,.241)
 barrel('Terminal post',x,1.678,2.073,.116,'Chrome',.134)
 barrel('Insulator',x,1.704,1.841,.238,'Porcelain',.134)
 barrel('Hex nut',x,1.833,1.931,.201,'Brushed',.134,n=6)
 barrel('Terminal boot',x,1.937,2.157,.13,'Signal' if sg<0 else 'Rubber',.134)
 text('+' if sg<0 else '-',(x-sg*.327,1.634,.817),.247,'Porcelain')
group=collection('03 • Oxide layers / cobalt and oxygen sites')
# Use a shared, smooth seed for each kind of host site.
sites={}
def atom(label,r,m,x,y,z):
 if label not in sites:
  bm=bmesh.new()
  bmesh.ops.create_icosphere(bm,subdivisions=2,radius=r)
  d=B.data.meshes.new(label)
  bm.to_mesh(d);bm.free()
  d.materials.append(M[m])
  for poly in d.polygons:poly.use_smooth=True
  sites[label]=d
 ob=place(label,sites[label])
 ob.location=P(x,y,z)
for j in range(6):
 y=-.6315+.419*j
 box('Oxide lamella',(-2.293,y,-.111),(2.736,.104,.736),'Steel',.023)
 for k in range(10):
  x=-3.486+k*.267
  atom('Co site',.106,'Steel',x,y,.289)
  atom('O site',.069,'Ivory',x-.061,y+.058,.38)
  atom('O site',.069,'Ivory',x+.061,y-.058,.38)
group=collection('04 • Graphite galleries / hexagonal cut edge')
for j in range(6):
 y=-.6315+.419*j
 box('Graphene plane',(2.289,y,-.119),(2.721,.072,.751),'Black',.016)
 # Zig-zag front termination of a layered carbon host.
 for k in range(17):
  x=1.002+k*.159
  z=.347+(-1 if (j+k)%2 else 1)*.048
  atom('C site',.081,'Iron',x,y,z)
  if k:
   pipe('C bond',[(x-.159,y,.694-z),(x,y,z)],.035,'Black',radius=.023)
 box('Graphite edge',(2.299,y,.224),(2.701,.053,.112),'Steel',.007)
group=collection('05 • Permeable separator / visibly open ion paths')
# Pores aligned with each gallery. No hidden solid sheet intersects them.
for j in range(6):
 y=-.6315+.419*j
 box('Polymer spacer',(0,y,0),(.249,.18,1.068),'Porcelain',.027)
 for k in range(3):
  box('Separator rib',((k-1)*.075,y,.535),(.028,.136,.025),'Steel',.007)
box('Rear support',(0,.421,-.51),(.211,2.176,.051),'Brushed',.012)
for j in range(5):
 y=-.422+j*.419
 # Elliptical observation marks on the transparent electrolyte window.
 for sg in [-1,1]:
  box('Guide tick',(.529*sg,y,.683),(.121,.013,.01),'Liner',.003)
plate('Li +',(0,1.621,.802),.703,.223)
group=collection('06 • External electron path / bidirectional DC module')
pipe('External lead',[(-3.718,2.061,.134),(-3.718,2.194,.134),(3.718,2.194,.134),(3.718,2.061,.134)],.054,'Black',radius=.093)
box('Power interface',(0,2.194,.081),(1.334,.454,.436),'Iron',.057)
plate('D C',(0,2.194,.317),1.116,.309)
for sg in [-1,1]:
 ring('Feedthrough',(.743*sg,2.194,.135),.117,.216,'Chrome','x')
 plate('e -',(sg*2.218,1.997,.122),.534,.181)
group=collection('07 • Transfer register / cycle selection')
ctrl(-3.194,-1.305,'wheel',.441,1.044)
ctrl(3.176,-1.407,'selector',.307,1.039)
box('Scale bezel',(0,-1.319,.983),(4.571,.858,.086),'Iron',.048)
box('Active band',(0,-1.242,1.037),(4.311,.554,.057),'Porcelain',.019)
for i in range(101):
 x=-1.913+i*.03826
 h=.136 if i%10==0 else .089 if i%5==0 else .049
 box('Charge division',(x,-1.493+h*.5,1.076),(.013 if i%5==0 else .007,h,.012),'Ink',.001)
 if i%10==0:text(str(i),(x,-1.202,1.079),.135,'Ink')
text('Li in C   /   %',(0,-1.035,1.079),.104,'Ink')
ring('Rail',(0,-1.61,1.066),.036,4.193,'Steel','x')
for sg in [-1,1]:
 ring('Retainer',(sg*2.099,-1.61,1.066),.065,.113,'Chrome','x')
 for j in range(5):box('Cooling fin',(sg*2.502,-1.096-.108*j,.934),(.179,.045,.025),'Black',.009)
key='moveXshare'
pivots[key]=(-1.913,-1.61,1.066)
ring('Rack slider',pivots[key],.087,.164,'Black','x',.041,key)
box('Carbon fraction',(-1.913,-1.479,1.137),(.049,.326,.039),'Signal',.008,key)
