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
function measure(z){return [['t / s',fm(z.t,1)],['v / μm·s⁻¹',z.speed],['右侧 / mm',fm(z.x,3)]]}
function rotors(u){const z=model.state(S.amount,u);return path('M160 45V208H460V45M216 45V151H404V45',3)+rect(162,85+66*z.x,52,117-66*z.x,signal,0)+rect(406,85-66*z.x,52,117+66*z.x,signal,0)+rect(162,153,296,53,signal,0)+mark(188,27,'＋')+mark(432,27,'−')+mark(310,246,'右界面位移 '+fm(z.x,3)+' mm')}
function tubeUD(m,u){const d=model.state(m,u).x;return plate('电泳界面',seq(2,j=>{const x=191+238*j,y=154+(j?-1:1)*120*d;return rect(x-44,58,88,207,'none',2)+rect(x-42,y,84,264-y,signal,0)+mark(x,35,j?'负极':'正极')})+line(98,154,522,154,1,'4 4')+mark(310,317,'虚线为初始位置，两臂等截面'))}
function decayUD(k,t){const g=graph('扩散层','距离 / 参考长度','电势比',0,4,0,1),f=x=>Math.exp(-k*x);return g.draw(g.series(f)+g.point(t,f(t)),'κ 为基准的 '+k+' 倍')}
function compactUD(i){const g=graph('平板模型','x / d','电势比',0,1,0,1);return g.draw(g.series(x=>1-x)+g.point(i,1-i),'两板间的电势线性变化')}
function sternUD(i){const g=graph('斯特恩模型','相对距离','电势比',0,4,0,1),f=x=>x<.6?1-.5*x:.7*Math.exp(.6-x),t=[0,.6,.9][i];return g.draw(g.series(f)+g.point(t,f(t)),'示意位置，紧密层外缘在 0.6，滑动面在 0.9')}
function micelleUD(i,x){const ring=(r,k,s,c)=>seq(k,j=>{const a=2*Math.PI*j/k,b=310+r*Math.cos(a),v=173+r*Math.sin(a);return dot(b,v,12,paper,1)+mark(b,v+5,s,c)});return plate('碘化银胶团',dot(310,173,115,'none',1)+dot(310,173,39,soft,1)+mark(310,179,'AgI')+ring(60,8,i?'−':'＋','accent')+ring(92,8-x,i?'＋':'−','')+ring(141,x,i?'＋':'−','')+mark(310,346,'外圆为滑动面，圈外为补偿电荷'))}
