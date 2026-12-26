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
 const z=DS.state(S.amount,u),q=(z.p/25-2)*Math.PI/3
 return seq(2,j=>{
 const y=79+119*j,X=44+302*(j?z.y:z.x)
 return mark(195,y-36,j?'β　/　mmol·kg⁻¹':'α　/　mmol·kg⁻¹')+line(44,y,346,y,3)+seq(21,t=>line(44+t*15.1,y,44+t*15.1,y-(t%5?9:18),1.6))+seq(5,t=>mark(44+t*75.5,y+28,t*25))+line(X,y-20,X,y+5,4,'',signal)+dot(X,y,6,signal)
 })+dot(490,130,102,paper,2)+seq(41,j=>{
 const t=(j-20)*Math.PI/30,l=Math.sin(t),c=Math.cos(t),r=j%10?84:76
 return line(490+r*l,130-r*c,490+91*l,130-91*c,j%10?1:3)+(j%10?'':mark(490+57*l,136-57*c,j*2.5))
 })+line(490,130,490+72*Math.sin(q),130-72*Math.cos(q),4,'',signal)+dot(490,130,7)+mark(490,193,'mmol')
}
function logPlot(u){
 const X=v=>82+900*v,Y=v=>306-500*v
 return plate('切线与对数',axis(82,306,556,38,'u','L')+
 seq(6,j=>line(X(j/10),306,X(j/10),312)+mark(X(j/10),338,(j/10).toFixed(1)))+
 curve(locus(t=>[X(t/2),Y(Math.log1p(t/2))]),3)+line(82,306,532,56,2,'7 5',signal)+
 line(X(u),306,X(u),Y(u),1,'4 5')+dot(X(u),Y(u),6,signal)+dot(X(u),Y(Math.log1p(u)),6)+
 mark(255,52,'L = u','accent')+mark(410,224,'L = ln(1 + u)','math')+mark(290,278,'差值  '+fm(u-Math.log1p(u),5)))
}
function balance(total,m,K){
 const z=DS.state([2,1,.5].indexOf(K),total/100,m)
 return plate('两相中溶质的量',seq(2,j=>{
 const b=(j?z.y:z.x)*100,h=b*(j?1:m)*2.5,x=164+284*j
 return line(x-78,42,x-78,288,3)+line(x+78,42,x+78,288,3)+line(x-78,288,x+78,288,3)+
 seq(11,l=>line(x-78,288-l*22,x-62,288-l*22))+path('M'+(x-57)+' 288v-'+h+'h114v'+h+'Z',1,signal,signal)+
 mark(x,31,(j?'β   1':'α   '+m)+' kg')+mark(x,325,fm(h/2.5)+' mmol','math')
 })+mark(310,123,'K = '+K,'accent'))
}
function iodinePlot(i){
 return plate('碘的浓度比',mark(307,37,'25 ℃     /     cα ÷ cβ')+seq(5,j=>{
 const [a,b]=DS.iodine[j],x=90+108*j,y=280-237000*(a/b-.011)
 return line(x,280,x,y,2,'4 4')+dot(x,y,7,j===i?signal:ink)+mark(x,y-21,fm(a/b,5),i===j?'accent':'')+mark(x,319,'0'+(j+1))
 })+line(38,280,568,280)+mark(308,351,'基线  0.01100'))
}
