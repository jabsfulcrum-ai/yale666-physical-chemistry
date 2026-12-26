// Dimensioned drawings use a common 620 × 360 plate. Orange indicates the quantity being followed.
const ink='currentColor',signal='var(--signal)',paper='var(--paper)',rule='var(--line)',soft='var(--soft)'
const plate=(title,g,h=360)=>svg(620,h,g,`class="en-fig" role="img" aria-label="${title}"`)
const mark=(x,y,t,kind='',anchor='middle')=>txt(x,y,String(t).replace(/([)])[ᵥₜₛₚ]/g,m=>')<tspan dy="5" font-size="70%">'+({'ᵥ':'V','ₜ':'T','ₛ':'S','ₚ':'p'})[m[1]]+'</tspan>'),'en-'+(kind||'label'),anchor)
const focus=(x,y,t,c=signal)=>dot(x,y,16,c,0)+txt(x,y+6,t,'en-id')
const axis=(x,y,x2,y2,labX,labY)=>arrow(x,y,x2,y,1.7)+arrow(x,y,x,y2,1.7)+mark(x2,y+28,labX,'math')+mark(x-16,y2+7,labY,'math','end')
const locus=(fn,n=48)=>Array.from({length:n+1},(_,i)=>fn(i/n))
const string=pts=>pts.map(([x,y])=>x.toFixed(2)+' '+y.toFixed(2)).join('L')
const curve=(pts,w=2,c=ink,d='')=>path('M'+string(pts),w,c,'none',d)
function ladder(items,n){
 return plate('推导路径',seq(4,i=>{
 const y=48+i*86
 return (i?arrow(89,y-58,89,y-24):'')+dot(89,y,21,i===n?signal:paper)+mark(89,y+6,'0'+(i+1))+line(129,y+27,558,y+27,i===n?3:1,'',i===n?signal:rule)+mark(140,y+7,items[i],i===n?'accent':'math','start')
 }))
}
function rotors(u){
 const z=AC.state(S.amount,u),qi=(z.ideal/15-2)*Math.PI/3,q=(z.p/15-2)*Math.PI/3
 return seq(2,j=>{
 const y=79+119*j,X=44+302*(j?z.y:z.x)
 return mark(195,y-36,j?'aB × 100':'xB × 100')+line(44,y,346,y,3)+seq(21,t=>line(44+t*15.1,y,44+t*15.1,y-(t%5?9:18),1.6))+seq(5,t=>mark(44+t*75.5,y+28,t*25))+line(X,y-20,X,y+5,4,'',signal)+dot(X,y,6,signal)
 })+dot(490,130,102,paper,2)+seq(41,j=>{
 const t=(j-20)*Math.PI/30,l=Math.sin(t),c=Math.cos(t),r=j%10?84:76
 return line(490+r*l,130-r*c,490+91*l,130-91*c,j%10?1:3)+(j%10?'':mark(490+57*l,136-57*c,j*1.5))
 })+line(490,130,490+72*Math.sin(qi),130-72*Math.cos(qi),2)+line(490,130,490+72*Math.sin(q),130-72*Math.cos(q),4,'',signal)+dot(490,130,7)+mark(490,193,'kPa')
}
function activityPlot(x,i){
 const X=u=>84+430*u,Y=u=>307-245*u,z=AC.state(i,x)
 return plate('活度与摩尔分数',axis(84,307,572,40,'xB','aB')+
 line(84,307,514,62,2,'7 5')+curve(locus(t=>[X(t),Y(AC.state(i,t).y)]),3,signal)+
 line(X(x),307,X(x),Y(z.y),1,'3 4')+dot(X(x),Y(z.y),7,signal)+
 mark(300,29,'x = '+fm(x)+'     /     a = '+fm(z.y,4),'math')+
 seq(6,j=>mark(X(j/5),339,fm(j/5,1)))+mark(111,61,'1')+mark(414,268,'f = '+fm(z.f,4),'accent'))
}
function dilute(t,m){
 const X=u=>85+425*u,Y=g=>300-470*(g-.55)
 return plate('所有溶质同时稀释',axis(85,300,549,35,'bB','γB')+
 seq(2,j=>curve(locus(v=>[X(v),Y(AC.dilute(v,j).gamma)]),j===m?3:2,j===m?signal:ink,j===m?'':'5 6'))+
 dot(X(t),Y(AC.dilute(t,m).gamma),7,signal)+mark(65,63,'1')+mark(98,333,'0')+mark(477,333,'0.10')+
 mark(350,45,'同步稀释')+mark(206,217,'保留背景溶质')+mark(279,342,'mol/kg'))
}
function bars(top,bottom,a,b,unit=''){
 const base=130,w=430/Math.max(a,b,.000001)
 return plate('两项读数对比',seq(2,j=>{
 const v=j?b:a,y=102+148*j
 return mark(70,y+9,j?bottom:top,'math')+line(base,y,570,y,1,'',rule)+line(base,y,base+w*v,y,15,'',j?signal:ink)+mark(345,y-36,fm(v,5)+' '+unit,j?'accent':'math')
 })+mark(312,337,'共用零点　/　同尺度'))
}
