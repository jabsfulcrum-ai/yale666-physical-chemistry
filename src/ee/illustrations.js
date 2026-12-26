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
function measure(z){return [['I / (mol/kg)',fm(z.I,5)],['lg γ±',fm(z.lg,4)],['γ±',fm(z.gamma,3)]]}
function cloud(u,avg){
 return seq(3,i=>dot(310,125,43+i*32,'none',1,rule))+dot(310,125,18,signal,0)+txt(310,131,'+','en-id')+
 seq(Math.round(u*32),j=>{const r=37+((j*37)%73),t=j*2.4+(avg?0:r*.061),x=310+Math.cos(t)*r,y=125+Math.sin(t)*r,plus=avg?j%4===0:(j%3===0)
 return dot(x,y,9,plus?signal:ink,0)+txt(x,y+5,plus?'+':'−','en-id')})
}
function rotors(u){const z=model.state(S.amount,u)
 return cloud(u,1)+mark(82,116,['KCl','ZnCl₂','ZnSO₄'][S.amount],'accent')+mark(518,116,'γ± '+fm(z.gamma,3))+mark(310,254,'统计示意　/　非配位数')}
function atmosphere(i){return plate('中心离子附近',cloud(1,i)+mark(310,273,i?'平均分布　/　异号富集':'一个瞬间　/　邻居会更换','accent')+mark(310,319,'点数不代表离子数或总电荷'))}
function limitGraph(i,u){
 const g=graph('水　/　25 ℃','√I　/　(mol/kg)½','lg γ±',0,.125,-.26,0,5,4)
 return g.draw(seq(3,j=>g.series(x=>-.509*[1,2,4][j]*x,j===i?signal:ink,j===i?4:1.5))+g.point(Math.sqrt(.015)*u,model.state(i,u).lg),'电荷数乘积的绝对值为 '+[1,2,4][i])
}
function ions(i){
 const lst=[['K⁺','Cl⁻'],['Zn²⁺','Cl⁻','Cl⁻'],['Zn²⁺','SO₄²⁻']][i]
 return plate('每份盐的计量',mark(310,46,['KCl','ZnCl₂','ZnSO₄'][i],'accent')+seq(lst.length,k=>{
 const x=310+(k-(lst.length-1)/2)*175
 return dot(x,153,59,'none',2)+mark(x,159,lst[k],k?'label':'accent')})+mark(310,294,'计量数之和 ν = '+lst.length))
}
