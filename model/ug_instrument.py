
bed(9.379,-2.175,.31,2.874)
group=collection('02 • Flotation column / froth overflow')
X=-2.133
bank(X,-1.99,4.059,.375,1.684)
box('Fluid backdrop',(X,.103,-.479),(3.761,3.932,.097),'Ivory',.047)
for sg in [-1,1]:
 x=X+sg*1.872
 barrel('Sidewall',x,-1.844,2.134,.071,'Chrome',.337)
 box('Glass side',(x,.078,.055),(.048,3.908,1.247),'Glass',.009)
for y in [1.966,-1.859]:silverRail(X-1.968,X+1.968,y,.487)
pipe('Skimmer',[(-.252,1.984,.119),(.153,1.984,.119),(.299,1.535,.119)],.085,'Steel')
box('Lift ruler',(-.915,.143,-.184),(.611,2.948,.118),'Steel',.023)
box('Height',(-.915,.143,-.109),(.554,2.891,.057),'Porcelain',.018)
ticks(-1.116,-1.072,-.065,2.437,50,.117,True)
for i in range(6):text(str(i*20),(-.812,-1.072+i*2.437/5,-.059),.143,'Ink')
text('mm',(-.91,1.496,-.054),.142,'Ink')
cursor('moveYheight',-1.245,-1.072,.091,.526,.028)
pivots['moveYbubble']=(X,-1.072,.179)
geo=bmesh.new();bmesh.ops.create_uvsphere(geo,u_segments=60,v_segments=36,radius=.401)
data=B.data.meshes.new('Bubble');geo.to_mesh(data);geo.free()
obj=place('Air bubble',data,'Glass','moveYbubble');obj.location=P(*pivots['moveYbubble'])
for poly in data.polygons:poly.use_smooth=True
ring('Optical edge',pivots['moveYbubble'],.404,.022,'Brushed',inner=.389,g='moveYbubble',n=88)
barrel('Air riser',-3.564,-1.713,1.762,.079,'Brushed',.605)
ring('Air gate',(-3.564,1.576,.718),.151,.126,'Steel',n=8)
screw(-3.564,1.576,.799,r=.062)
pipe('Injector',[(-3.564,-1.46,.605),(-3.564,-1.71,.605),(X,-1.71,.605),(X,-1.71,.168),(X,-1.572,.168)],.041,'Chrome')
group=collection('03 • Bubble load counter')
bank(2.671,-.737,3.773,2.881,1.571)
box('Count strip',(2.663,.079,.875),(3.128,.77,.089),'Black',.024)
for i in range(7):
 x=1.422+2.483*i/6
 text(str(i),(x,.199,.938),.193,'Ivory')
 ring('Station',(x,-.098,.921),.069,.043,'Steel',n=32)
cursor('moveXn',1.422,-.098,.982,.172,.079)
ctrl(1.786,-1.274,'wheel',.573,.971)
ctrl(3.553,-1.362,'selector',.386,.983)
ring('Air line',(1.103,.995,0),.097,.739,'Chrome','y')
pipe('Regulator',[(1.107,1.311,0),(1.107,1.66,0),(2.681,1.66,0),(2.681,.616,0)],.065,'Steel')
barrel('Pump',2.681,.714,1.392,.38,'Iron')
for j in range(5):barrel('Pump fin',2.681,.807+.11*j,.861+.11*j,.427,'Brushed')

