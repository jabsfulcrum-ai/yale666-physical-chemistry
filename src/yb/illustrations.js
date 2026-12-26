// Dimensioned drawings use a common 620 × 360 plate. Orange indicates the quantity being followed.
const ink='currentColor',signal='var(--signal)',paper='var(--paper)',rule='var(--line)',soft='var(--soft)'
const plate=(title,g,h=360)=>svg(620,h,g,`class="en-fig" role="img" aria-label="${title}"`)
const mark=(x,y,t,kind='',anchor='middle')=>txt(x,y,String(t).replace(/([)])[ᵥₜₛₚ]/g,m=>')<tspan dy="5" font-size="70%">'+({'ᵥ':'V','ₜ':'T','ₛ':'S','ₚ':'p'})[m[1]]+'</tspan>'),'en-'+(kind||'label'),anchor)
const focus=(x,y,t,c=signal)=>dot(x,y,16,c,0)+txt(x,y+6,t,'en-id')
const axis=(x,y,x2,y2,labX,labY)=>arrow(x,y,x2,y,1.7)+arrow(x,y,x,y2,1.7)+mark(588,y+25,labX,'math')+mark(73,34,labY,'math','end')
const locus=(fn,n=48)=>Array.from({length:n+1},(_,i)=>fn(i/n))
const string=pts=>pts.map(([x,y])=>x.toFixed(2)+' '+y.toFixed(2)).join('L')
const curve=(pts,w=2,c=ink,d='')=>path('M'+string(pts),w,c,'none',d)
function ladder(items,n){
 return plate('推导路径',seq(4,i=>{
 const y=48+i*86
 return (i?arrow(89,y-58,89,y-24):'')+dot(89,y,21,i===n?signal:paper)+mark(89,y+6,'0'+(i+1))+line(129,y+27,558,y+27,i===n?3:1,'',i===n?signal:rule)+mark(140,y+7,items[i],i===n?'accent':'math','start')
 }))
}
function graph(label,xTitle,yTitle,x0,x1,y0,y1,cols=4,rows=4){
 const X=x=>101+432*(x-x0)/(x1-x0),Y=y=>264-200*(y-y0)/(y1-y0)
 const num=x=>String(+x.toFixed(4)).replace('-','−')
 const frame=mark(96,30,yTitle,'label','start')+mark(574,30,label,'accent','end')+
 seq(rows+1,j=>{const y=y0+(y1-y0)*j/rows;return mark(73,Y(y)+4,num(y),'unit','end')+line(101,Y(y),533,Y(y),1,'3 5',rule)})+
 seq(cols+1,j=>{const x=x0+(x1-x0)*j/cols;return mark(X(x),290,num(x),'unit')+line(X(x),264,X(x),271,2)})+
 arrow(101,265,567,265)+arrow(101,265,101,47)+mark(316,319,xTitle)
 const series=(fn,col=ink,w=2.8,d='')=>curve(locus(u=>{const x=x0+(x1-x0)*u;return [X(x),Y(fn(x))]},90),w,col,d)
 const point=(x,y)=>line(X(x),Y(y),X(x),264,1.5,'5 4',signal)+line(101,Y(y),X(x),Y(y),1.5,'5 4',signal)+dot(X(x),Y(y),6,signal,0)
 return {frame,X,Y,series,point,draw:(pic,note)=>plate(label,frame+pic+mark(310,350,note,'unit'))}
}
function bars(label,names,values,scale,units,nd=1,selected=names.length-1){
 const W=362
 return plate(label,mark(310,38,label)+seq(5,j=>line(112+W*j/4,61,112+W*j/4,296,1,'3 4',rule))+
 seq(names.length,j=>{
 const y=62+(j+.5)*235/names.length
 return mark(95,y+6,names[j],'label','end')+rect(112,y-13,W*values[j]/scale,26,j===selected?signal:ink,0)+mark(489,y+6,fm(values[j],nd),'label','start')
 })+line(112,296,474,296,2)+mark(310,338,units))
}
function flow(title,steps,n){
 return plate(title,mark(310,29,title,'accent')+seq(4,i=>{
 const y=76+i*76
 return (i?arrow(86,y-54,86,y-25):'')+dot(86,y,20,n===i?signal:paper,2)+mark(86,y+6,pad(i+1))+
 mark(137,y+6,steps[i],n===i?'accent':'label','start')+line(137,y+23,575,y+23,n===i?2:1,'',n===i?signal:rule)
 }))
}
function measure(z){return [['液柱 / Pa',fm(z.hydro,3)],['附加压 / Pa',fm(z.dp,3)],['峰值 / Pa',fm(z.pmax,3)]]}
function rotors(u){
 const z=model.state(S.amount,u),r=23*z.r,y=77+z.h*7
 return rect(46,77,528,169,soft,0)+line(46,77,574,77,2)+seq(2,j=>line(271+(j?1:-1)*r,17,271+(j?1:-1)*r,y,4))+
 path('M'+(271-r)+' '+y+'a'+r+' '+r+' 0 0 0 '+(2*r)+' 0',3,signal,paper)+line(271-r,y,271+r,y,1,'4 4')+
 line(128,77,128,y,2)+line(120,y,271-r,y,1,'3 3')+mark(98,(y+77)/2,'h')+
 mark(420,49,'管半径 '+z.r+' mm')+mark(431,131,'浸深 '+fm(z.h,2)+' mm')+mark(432,173,'半球峰值','accent')+mark(420,226,'半径放大示意','unit')
}
function bubbleB(i){
 const v=[.35,1,1.65][i],R=(1+v*v)/(2*v),b=2*Math.atan(v)
 return plate('气泡形成顺序',mark(310,31,['小球冠','半球','超过半球'][i],'accent')+
 seq(2,k=>line(310+(k?1:-1)*90,51,310+(k?1:-1)*90,142,4))+
 curve(locus(t=>{let a=(2*t-1)*b;return [310+90*R*Math.sin(a),142+90*(v-R+R*Math.cos(a))]}),3,signal)+line(220,142,400,142,1,'4 4')+
 mark(310,331,'曲率半径 / 管半径 = '+fm(R,3)))
}
function capB(t){
 const h=92*Math.cos(t*Math.PI/180),y=183-h
 return plate('毛细上升与下降',mark(310,34,'透过液体量角　'+t+'°','accent')+rect(37,183,546,119,soft,0)+
 rect(257,60,106,242,paper,0)+rect(257,y,106,302-y,soft,0)+line(37,183,583,183,1,'5 5')+
 seq(2,j=>line(257+106*j,60,257+106*j,293,3))+
 curve(locus(x=>[257+x*106,y+28*Math.cos(Math.PI*t/180)*(1-(2*x-1)**2)]),3,signal)+
 line(363,y,474,y,1,'4 3')+line(457,183,457,y,2)+mark(500,(y+183)/2-8,t<90?'h 为正':t>90?'h 为负':'h = 0')+mark(310,338,'示意弯月面，只比较升降方向','unit'))
}
function nucleiB(i){
 const up=[1,1,-1,1][i]
 return plate('成核条件示意',mark(310,39,['压缩蒸气','升高温度','降低温度','提高浓度'][i],'accent')+
 arrow(69,185,565,185)+seq(2,j=>{let x=310+up*(2*j-1)*115;return line(x,123,x,240,2,'5 5',j?signal:ink)+mark(x,103,j?'形成微小新相':'体相平衡',j?'accent':'label')})+
 arrow(310-up*105,211,310+up*105,211)+mark(310,280,'两条线之间仍可能维持原来的相')+mark(310,333,'仅示意变化方向，成核还受动力学影响','unit'))
}
