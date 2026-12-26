
bed(9.359,-2.168,.31,2.852)
group=collection('02 • Parallel guide and normal impact offset')
bank(0,-1.497,8.816,1.329,1.736)
bank(0,.758,8.414,3.225,.301,'Steel',-.623)
box('Impact plane',(0,.76,-.411),(8.154,3.027,.088),'Ivory',.027)
for j in range(9):
 x=-3.5+j*.875
 box('Coordinate',(x,.434,-.352),(.009,2.082,.009),'Brushed',.001)
 text(format(-2+j*.5,'.1f'),(x,2.108,-.343),.162,'Ink')
box('Flight path',(0,.658,-.318),(7.628,.014,.018),'Ink',.001)
ticks(-3.5,1.811,-.332,7,80,.138)
text('x / nm',(-3.718,-.476,-.327),.167,'Ink')
for sg in [-1,1]:
 barrel('Endpost',sg*4.011,-.878,2.306,.07,'Chrome',-.115)
silverRail(-4.011,4.011,1.64,-.146,.041)
ring('Linear bearing',(-3.5,1.64,-.146),.087,.283,'Steel','x',.042,'moveXA')
pivots['moveXA']=(-3.5,.658,.259)
box('Position rider',(-3.5,1.308,-.144),(.025,1.172,.026),'Signal',.004,'moveXA')
pivots['moveYB']=(0,.658,.259)
barrel('Transverse guide',0,-.687,1.323,.031,'Brushed',-.266)
for key,tag,letter in [('moveXA','Signal','A'),('moveYB','Iron','B')]:
 x,y,z=pivots[key]
 geom=bmesh.new();bmesh.ops.create_uvsphere(geom,u_segments=64,v_segments=40,radius=.35)
 data=B.data.meshes.new('Hard sphere');geom.to_mesh(data);geom.free()
 ob=place('Hard sphere '+letter,data,tag,key);ob.location=P(x,y,z)
 for poly in data.polygons:poly.use_smooth=True
 ring('Hub',(x,y,-.089),.069,.29,'Chrome',g=key)
 ring('Face',(x,y,.603),.121,.034,'Black',g=key)
 text(letter,(x,y,.627),.146,'Porcelain',key)
group=collection('03 • Transverse offset and controls')
box('Offset register',(0,-1.491,.956),(5.293,.924,.097),'Ivory',.023)
ticks(-2.105,-1.764,1.022,4.21,30,.173)
for j in range(7):text(format(j/10,'.1f'),(-2.105+4.21*j/6,-1.434,1.023),.171,'Ink')
text('b / nm',(0,-1.199,1.026),.154,'Ink')
cursor('moveXb',-2.105,-1.742,1.093,.044,.261)
ctrl(-3.467,-1.477,'wheel',.519,1.046)
ctrl(3.473,-1.592,'selector',.374,1.046)

