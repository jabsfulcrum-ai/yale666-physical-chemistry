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
function measure(z){return [['干态 / cm³',z.V0],['总体积 / cm³',fm(z.V)],['体积比',fm(z.q,3)]]}
function drawUK(z){const H=3.25*z.V,y=228-H;return rect(140,23,273,205,'none',2)+rect(142,y,269,H,soft,0)+seq(6,j=>line(166+43*j,y+4,166+43*j,224,1)+line(166,y+4+j*(H-8)/5,381,y+4+j*(H-8)/5,1))+seq(36,j=>dot(166+43*(j%6),y+4+Math.floor(j/6)*(H-8)/5,2.3,signal,0))+mark(495,y+6,fm(z.V,1)+' cm³')+mark(277,256,'Q = '+fm(z.q))}
function rotors(u){return drawUK(model.state(S.amount,u))}
function meshUK(i,u){return plate('溶胀刻度',drawUK(model.state(i,u))+mark(310,318,'网络节点数保持不变'))}
function saltUK(i){return bars('开始盐析的浓度',['柠檬酸钠','硫酸钠','氯化钠'],[.56,.8,3.62],4,'单位 mol/dm³',2,i)}
function sulfateUK(i){return bars('硫酸盐的最低盐析浓度',['锂','钾','钠','铵','镁'],[.78,.79,.80,1,1.32],1.4,'单位 mol/dm³，按阳离子区分',2,2*i)}
function networkUK(i){return plate('高分子网络',seq(5,j=>curve(locus(t=>[102+416*t,66+51*j+13*Math.cos(16*t+j)]),2))+(i?seq(6,j=>curve(locus(t=>[137+68*j+10*Math.sin(12*t+j),45+240*t]),2,signal)):'')+mark(310,333,i?'形成贯通网络':'链段可相对移动'))}
function shrinkUK(i){return plate('脱水收缩',rect(152,37,316,246,'none',2)+rect(154,82,312,199,soft,0)+rect(i?224:154,i?150:82,i?172:312,i?131:199,'url(#hatch)',2)+mark(310,220,'凝胶')+(i?mark(310,116,'析出液','accent'):'')+mark(310,327,i?'液体与凝胶分开':'液体在凝胶中'))}
