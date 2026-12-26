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
function measure(z){return [['电量 / C',fm(z.Q,1)],['银 / mol',fm(z.ag,3)],['铜 / mol',fm(z.cu,3)]]}
const phterm=.05916/2*Math.log10(101.325/100)
function measure(z){return [['氢超电势 / V',fm(z.eta,4)],['析氢 / V',fm(z.EH,5)],['析锌 / V',fm(z.EZn,5)]]}
function rotors(u){
 const z=model.state(S.amount,u),y=x=>28+196*(-.2-x)
 return seq(6,j=>line(120,28+j*39.2,500,28+j*39.2,1,'4 4',rule)+mark(82,34+j*39.2,fm(-.2-j*.2,1)))+
 line(206,14,206,231)+line(412,14,412,231)+mark(206,254,'H₂')+mark(412,254,'Zn')+
 seq(2,j=>{const v=j?z.EZn:z.EH,t=y(v),x=206+j*206
 return rect(x-69,t-14,138,28,paper,2,v>=Math.max(z.EZn,z.EH)?signal:ink)+mark(x,t+6,fm(v,4),v>=Math.max(z.EZn,z.EH)?'accent':'label')})
}
function competition(i,x){
 const g=graph('pH = '+(i+5),'η氢 / V','候选电势 / V',0,.7,-1.2,-.2,5,5),f=t=>model.state(i,t/.7).EH
 return g.draw(g.series(f,signal)+g.series(()=>-.762)+g.point(x,f(x)),'橙线为析氢，水平线为析锌')
}
function threshold(p){
 const g=graph('析出顺序交界','pH','临界超电势 / V',5,7,.3,.5,4,4),f=x=>.762-.05916*x-phterm
 return g.draw(g.series(f)+g.point(p,f(p)),'高于曲线时锌优先，低于曲线时氢优先')
}
function ranking(i){
 const h=i?[.86,1.14]:[-.21,-.56]
 return plate('扫描方向',arrow(146,i?300:48,146,i?48:300)+mark(305,34,i?'阳极向正方向扫':'阴极向负方向扫')+
 seq(2,j=>{const y=109+j*131;return line(127,y,510,y,i===j?4:2,'',i===j?signal:ink)+mark(311,y-17,fm(h[i?1-j:j])+' V',i===j?'accent':'label')})+
 mark(311,318,'橙线先到达'))
}
