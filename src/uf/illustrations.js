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
function measure(z){return [['r / μm',fm(z.r)],['A / m²',fm(z.A)],['γA / mJ',fm(z.G)]]}
function rotors(u){const z=model.state(S.amount,u);return dot(161,131,20*z.r,signal,1)+line(161,131,161+20*z.r,131,2)+mark(161,255,'单滴截面')+seq(2,j=>rect(318,67+104*j,260,17,soft,1)+rect(318,67+104*j,260*(j?z.b:z.a),17,signal,0)+mark(445,53+104*j,j?'界面项 / mJ':'总面积 / m²'))}
function phaseUF(i){return plate('两种乳液',rect(82,56,456,228,i?signal:paper,2)+seq(8,j=>dot(139+114*(j%4),116+103*Math.floor(j/4),37,i?paper:signal,1))+mark(310,331,'橙色为油相'))}
function areaUF(r){const g=graph('等体积油滴','r / μm','A / m²',1,5,0,3,4,3);return g.draw(g.series(x=>3/x)+g.point(r,3/r),'总油量 1 cm³')}
function energyUF(i,r){return bars('固定半径为 '+r+' μm',['原界面','油酸','中和后'],[40.6,31.05,7.2].map(x=>x*3/r),62,'界面项 / mJ',3,i)}
function headsUF(i){return plate('界面定向',dot(310,174,92,soft,1)+seq(24,j=>{const t=j*Math.PI/12,c=Math.cos(t),s=Math.sin(t),r=i?83:101,h=i?121:63;return line(310+c*r,174+s*r,310+c*h,174+s*h,2)+dot(310+c*r,174+s*r,7,signal,0)})+mark(310,178,i?'水':'油')+mark(102,178,i?'油':'水')+mark(310,332,'橙色为亲水头基'))}
function wetUF(i){return plate('颗粒的润湿',rect(74,164,472,135,soft,0)+line(74,164,546,164,2)+dot(310,164+80*Math.cos(i*Math.PI/180),80,paper,2)+mark(117,110,'油')+mark(117,232,'水')+mark(310,345,'水侧接触角 '+i+'°'))}
function mergeUF(i){const d=i?49:82;return plate('界面数目',i===2?dot(310,168,48*Math.cbrt(4),signal,1):seq(4,j=>dot(310+(j%2?d:-d),168+(j>1?d:-d),48,signal,1))+mark(310,337,['各自分散','仍有四滴','合为一滴'][i]))}
