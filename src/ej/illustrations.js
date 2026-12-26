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
function measure(z){return [['左侧 / mmol',fm(1-z.f,3)],['右侧 / mmol',fm(z.f,3)],['净转移 / C',fm(z.dq,3)]]}
function layers(i,u){
 const z=model.state(i,u),rev=i===1||(i===2&&u>.5),end=i===2&&(u===0||u===.5||u===1)
 return path('M115 101V32H505V101')+mark(310,22,'e⁻')+
 (end?'':rev?arrow(301,32,225,32):arrow(319,32,395,32))+
 seq(2,k=>seq(5,j=>rect(52+326*k,88+32*j,190,9,ink,0)))+
 seq(16,j=>{const r=4*z.f-(j%4),a=Math.max(0,Math.min(1,r)),y=108+32*Math.floor(j/4)
 return dot(76+(j%4)*42+a*326,y,7,signal,0)})+rect(303,77,14,149,'none',2)+
 mark(150,70,'正极')+mark(470,70,'负极')+mark(310,249,'隔膜　/　Li⁺')
}
function rotors(u){return layers(S.amount,u)}
function rock(i,u){return plate('锂离子往返',layers(i,u)+mark(310,320,i?'放电，锂离子移向正极':'充电，锂离子移向负极','accent'))}
function concentration(i,x){const f=t=>59.16*t/(i?1:2),g=graph(i?'银离子':'氢气',i?'lg(a₁ / a₂)':'lg(p₁ / p₂)','E / mV',0,3,0,180,3)
 return g.draw(g.series(f)+g.point(x,f(x)),'25 ℃　/　标准电动势为零')}
function battery(i,reverse=0){
 const l=['Zn','Pb','MHₓ','H₂'][i],r=['MnO₂','PbO₂','NiOOH','O₂'][i],m=['KOH','H₂SO₄','KOH','H⁺'][i]
 return plate('电极和隔膜',path('M124 138V60H496V138')+(reverse?arrow(400,60,242,60):arrow(242,60,400,60))+mark(310,38,'e⁻')+
 rect(55,138,510,150)+rect(55,138,138,150,soft)+rect(427,138,138,150,soft)+mark(124,215,l)+mark(496,215,r)+mark(310,215,m,'accent')+
 line(240,138,240,288,2,'5 4')+line(380,138,380,288,2,'5 4')+mark(310,328,i===3?'持续供料，水从阴极排出':reverse?'外源充电':'对外供电'))}
