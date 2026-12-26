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
function measure(z){return [['槽长 / cm',fm(z.L,2)],['膜 / cm²',fm(z.A,1)],['单分子 / nm²',fm(z.area,3)]]}
function filmE(z){
 const x=50+520*z.A/400
 return mark(310,28,'平均可用面积 '+fm(z.area,3)+' nm²','accent')+rect(46,150,530,63,soft,1)+rect(42,71,8,106,ink)+rect(x,71,8,106,ink)+seq(10,j=>{
 const a=50+(x-50)*(j+.5)/10
 return line(a,158,a+16*(1-z.u)*Math.sin(1.8*j),97,2)+dot(a,158,6,signal)
 })+mark(310,247,'亲水头入水　/　疏水尾朝上　/　槽长 '+fm(z.L,2)+' cm','unit')
}
function rotors(u){return filmE(model.state(S.amount,u))}
function monoE(i){return plate('压缩槽',filmE(model.state(0,i))+mark(310,318,'长链脂肪酸　/　示意分子数保持不变'))}
function micE(i,oil=false){
 return plate('水中聚集',mark(310,39,['稀溶液','临界区','较高浓度'][i],'accent')+
 rect(47,110,526,184,soft)+seq(i?22:6,j=>{let x=60+j*500/(i?21:5);return line(x,115,x,68,2)+dot(x,115,7,signal)})+
 seq(i===2?3:i,j=>{let x=i===1?310:143+j*167
 return seq(12,k=>{let a=k*Math.PI/6;return line(x+50*Math.cos(a),206+50*Math.sin(a),x+18*Math.cos(a),206+18*Math.sin(a),2)+dot(x+50*Math.cos(a),206+50*Math.sin(a),7,signal)})+(oil?dot(x,206,14,ink):'')})+
 (i?'':seq(6,j=>line(90+80*j,178,105+80*j,217,2)+dot(90+80*j,178,7,signal)))+
 mark(310,333,oil?'深色实心圆表示增溶的油分子':'橙色为亲水端，球形胶束只示意取向','unit'))
}
function washE(i){
 const a=[.7,2.34,Math.PI][i],r=[188,69,65][i],y=i===2?159:255+r*Math.cos(a)
 return plate('洗涤',rect(50,64,520,191,soft)+rect(50,255,520,28,paper,2)+path('M'+string(locus(u=>[310+r*Math.sin((2*u-1)*a),y-r*Math.cos((2*u-1)*a)],90))+'Z',2,ink,signal)+mark(310,41,'水相中的油滴')+mark(310,328,['覆盖织物','接触面积减小','脱离并分散'][i]))
}
