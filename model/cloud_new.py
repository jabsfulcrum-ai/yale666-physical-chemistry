"""§7.4. Cutaway statistical viewing chamber. A fixed positive reference,
but no fixed nearest neighbours, bonds or visible coordination rings."""
row=next(a for a in json.loads((root/'model/series.json').read_text()) if a[0]==code)
_,topic,name,title,en,sub,LL,RR,*extra=row
frames=json.loads((root/('artifacts/bench/'+code+'.json')).read_text())
right_cell=False
ranges={'ee':((0,.02),(0,1))}
lib=(root/'model/heat_rigs.py').read_text()
exec(lib[lib.index('def barrel('):lib.index('def cell(')])
M['Glass'].node_tree.nodes.get('Principled BSDF').inputs['Alpha'].default_value=.056
bed(8.79,-1.935,.404,2.46)
group=collection('02 • Split hemisphere / statistical field')
y=.487
def sphere(label,r,mat,half=0):
 b=bmesh.new()
 bmesh.ops.create_uvsphere(b,u_segments=96,v_segments=64,radius=r)
 if half:
  bmesh.ops.delete(b,geom=[v for v in b.verts if half*v.co.y>.0001],context='VERTS')
  if half<0:bmesh.ops.reverse_faces(b,faces=list(b.faces))
 d=B.data.meshes.new(label);b.to_mesh(d);b.free()
 ob=place(label,d,mat);ob.location=P(0,y,0)
 for p in d.polygons:p.use_smooth=True
sphere('Porcelain reflector',1.59,'Porcelain',-1)
sphere('Reflector housing',1.614,'Brushed',-1)
sphere('Glass observation dome',1.565,'Glass',1)
sphere('Positive reference',.244,'Signal')
for w,h in [(.252,.048),(.048,.252)]:
 box('Charge sign',(0,y,.241),(w,h,.064),'Ivory',.01)
for z,r,d,m,bore in [(0,1.82,.458,'Iron',1.569),(.176,1.795,.165,'Brushed',1.552),(.253,1.776,.028,'Chrome',1.744),(.269,1.61,.089,'Black',1.529),(.308,1.573,.023,'Chrome',1.535),(-.237,1.663,.058,'Steel',1.569)]:
 ring('Dome retainer',(0,y,z),r,d,m,inner=bore,n=144)
for j in range(120):
 a=j*pi/60
 if j%10==0:
  screw(1.675*sin(a),y+1.675*cos(a),.273,r=.053)
 else:
  o=box('Fiducial mark',(1.666*sin(a),y+1.666*cos(a),.261),(.013,.093 if j%5==0 else .048,.008),'Ink',.001)
  o.rotation_euler.y=a
group=collection('03 • Trunnions and twin instruments')
for i,sg in enumerate([-1,1]):
 x=sg*3.158
 for loc,r,w,m in [(1.992,.241,.566,'Steel'),(1.857,.318,.131,'Chrome'),(2.077,.337,.137,'Iron'),(2.189,.386,.136,'Brushed')]:
  ring('Trunnion',(loc*sg,y,0),r,w,m,'x')
 bank(x,-.822,1.688,2.227,1.41)
 box('Dial deck',(x,-.041,0),(1.882,.183,1.496),'Iron',.051)
 barrel('Gauge stem',x,-.328,.242,.379,'Brushed')
 dial(i,x,.908,.957,z=.846)
 text('mol/kg' if not i else '25 C',(x,.552,.862),.109,'Ink')
 box('Control escutcheon',(x,-.974,.751),(1.455,1.256,.079),'Iron',.069)
 ctrl(x,-.905,'selector' if i else 'wheel',.371 if i else .446,.892)
 plate('SALT' if i else 'STRENGTH',(x,-1.709,.797),1.143,.202)
 for u in [-1,1]:
  for v in [-1,1]:screw(x+.635*u,-.975+.515*v,.789,r=.036)
group=collection('04 • Absolute charge product / coupled detent')
box('Saddle',(0,-1.548,0),(2.665,.781,1.397),'Iron',.073)
box('Register',(0,-1.625,.725),(2.524,.556,.069),'Brushed',.031)
box('Register rail',(0,-1.758,.77),(2.212,.071,.033),'Ink',.012)
for j in range(3):
 x=(j-1)*.791
 text(str(2**j),(x,-1.553,.767),.235,'Ink')
for sg in [-1,1]:screw(1.151*sg,-1.589,.772,r=.043)
pivots['moveXcharge']=(-.791,-1.756,.817)
box('Charge cursor',pivots['moveXcharge'],(.247,.097,.083),'Signal',.016,'moveXcharge')
