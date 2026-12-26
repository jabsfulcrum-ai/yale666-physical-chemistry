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
const countsB=[[0,3,0,0],[2,0,0,1],[1,1,1,0]]
function measure(z){return [['振动量子数',z.levels.join(' · ')],['本档微态数',String(z.W)],['第几个',String(z.j+1)]]}
function rotors(u){
 const z=model.state(S.amount,u)
 return mark(70,32,'v')+seq(4,j=>{const y=202-j*55;return mark(70,y+6,j)+line(98,y,548,y,1,'4 5',rule)})+
 seq(3,j=>{const x=184+j*143,y=202-z.levels[j]*55;return line(x,202,x,y,3)+dot(x,y,11,signal,0)+mark(x,244,'ABC'[j])})+
 mark(310,25,'激发量子总数　'+z.levels.reduce((a,b)=>a+b))
}
function distributionB(i){
 const v=countsB[i]
 return plate('能级分布',mark(310,41,'分布 '+['Ⅰ','Ⅱ','Ⅲ'][i]+'　/　只数每一层有几个振子','accent')+
 seq(4,j=>{const y=279-62*j;return mark(81,y+5,'v = '+j)+line(149,y,476,y,1.5)+seq(v[j],k=>dot(318+(k-(v[j]-1)/2)*61,y,12,signal,0))+mark(538,y+6,'n'+['₀','₁','₂','₃'][j]+' = '+v[j])})+
 mark(310,339,'固定三只振子，合计三个激发量子','unit'))
}
function statesB(i,selected=-1){
 const W=[1,3,6][i]
 return plate('每一列对应一个微态',mark(310,32,'分布 '+['Ⅰ','Ⅱ','Ⅲ'][i]+'　/　'+W+' 个微态','accent')+
 seq(3,j=>mark(58,121+j*67,'ABC'[j]))+
 seq(W,j=>{
  const x=336+(j-(W-1)/2)*78,a=model.state(i,(j+.5)/W).levels
  return rect(x-30,74,60,220,selected===j?soft:'none',selected===j?2:1,selected===j?signal:rule)+seq(3,k=>mark(x,121+k*67,a[k],selected===j?'accent':'math'))+mark(x,66,j+1,'unit')
 })+mark(310,342,'每列由上到下读出三个固定位置的振动量子数','unit'))
}
function compartmentsB(selected,compact=false){
 const bins=[[2,0,0],[0,2,0],[0,0,2],[1,1,0],[1,0,1],[0,1,1]]
 return plate('两个全同粒子进入三个态',mark(310,38,'两个粒子，三个可容纳多粒子的态','accent')+
 bins.map((a,j)=>{
  const left=37+(j%3)*186,y=92+Math.floor(j/3)*125,active=j===selected
  let b=rect(left,y,166,57,active?soft:'none',active?2:1,active?signal:ink)
  if(compact){
   let s=0
   for(let k=0;k<3;k++){
    b+=seq(a[k],()=>dot(left+25+39*s++,y+28,9,active?signal:ink,0))
    if(k<2){const x=left+25+39*s++;b+=line(x,y+8,x,y+49,2)}
   }
  }else b+=seq(3,k=>(k?line(left+55*k,y,left+55*k,y+57,1,'3 3'):'')+seq(a[k],s=>dot(left+28+k*55+(s-(a[k]-1)/2)*22,y+28,9,active?signal:ink,0)))
  return b+mark(left+83,y+83,a.join('　'),'unit')
 }).join('')+mark(310,349,compact?'粒子与隔板共同占四个位置':'虚线把一个能级分成三个量子态','unit'))
}
