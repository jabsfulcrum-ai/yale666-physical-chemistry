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
 const z=IM.state(S.amount,u),q=(z.p/25-2)*Math.PI/3
 return seq(2,j=>{
 const y=79+119*j,X=44+302*(j?z.y:u)
 return mark(195,y-36,j?'气相　/　yB':'液相　/　xB')+line(44,y,346,y,3)+seq(21,t=>line(44+t*15.1,y,44+t*15.1,y-(t%5?9:18),1.6))+seq(5,t=>mark(44+t*75.5,y+28,t*25+'%'))+line(X,y-20,X,y+5,4,'',signal)+dot(X,y,6,signal)
 })+dot(490,130,102,paper,2)+seq(41,j=>{
 const t=(j-20)*Math.PI/30,l=Math.sin(t),c=Math.cos(t),r=j%10?84:76
 return line(490+r*l,130-r*c,490+91*l,130-91*c,j%10?1:3)+(j%10?'':mark(490+57*l,136-57*c,j*2.5))
 })+line(490,130,490+72*Math.sin(q),130-72*Math.cos(q),4,'',signal)+dot(490,130,7)+mark(490,193,'kPa')
}
function pressurePlot(x,bad){
 const X=t=>67+482*t,Y=p=>298-p*2.9,z=IM.state(0,x),v=bad?IM.contrast(x):[z.a,z.b]
 return plate('分压与组成',axis(67,298,574,36,'xB','p')+mark(302,28,'虚线　拉乌尔参照　 /　 实线　模型')+seq(2,j=>{
 const f=t=>j?t*80:40*(1-t),P=t=>bad?IM.contrast(t)[j]:f(t)
 return curve(locus(t=>[X(t),Y(P(t))]),3,j?signal:ink)+curve([[67,Y(f(0))],[549,Y(f(1))]],1.5,bad?ink:paper,'6 6')+dot(X(x),Y(v[j]),6,j?signal:ink)
 })+line(X(x),298,X(x),50,1.4,'4 5')+mark(67,330,'0')+mark(549,330,'1')+mark(307,330,'xB = '+x.toFixed(2),'accent')+mark(89,165,'A')+mark(574,55,'B','accent'))
}
function contacts(j,n){
 const cells=seq(40,l=>{
 const a=l%8,b=Math.floor(l/8),alt=(a+3*b)%5<2,X=99+a*60,Y=70+b*56
 return (a<7?line(X,Y,X+60,Y,j===1&&alt?5:1.6):'')+(b<4?line(X,Y,X,Y+56,1.6):'')+dot(X,Y,alt&&j===2?28:21,alt?signal:paper,1.7)+mark(X,Y+7,alt?'B':'A')
 })
 return plate('液体分子近邻',cells+mark(310,340,['作用相近　/　尺寸相近','改变部分近邻作用','改变 B 的尺寸'][j],'accent'))
}
function trend(x,mode){
 const isS=mode==='s',isM=mode==='m',q=t=>isM?IM.mu(t)/1000:isS?IM.mix(t).s:IM.mix(t).g/1000
 const X=t=>76+t*467,Y=v=>isS?298-v*39:79-v*(isM?17:122),u=isM?.01:0
 return plate('组成与状态函数',axis(76,isS?298:79,575,isS?41:320,'xB','')+mark(280,29,isS?'ΔmixS　 /　 J·K⁻¹':isM?'μB − μB*　 /　 kJ·mol⁻¹':'ΔmixG　 /　 kJ')+
 curve(locus(t=>{const v=u+(1-u)*t;return [X(v),Y(q(v))]},180),3.2,ink)+line(X(x),isS?298:79,X(x),Y(q(x)),2,'5 5',signal)+dot(X(x),Y(q(x)),7,signal)+mark(309,346,'xB = '+x.toFixed(2)+'　 /　 '+q(x).toFixed(3),'accent')+mark(74,340,isM?'0.01':'0')+mark(541,340,'1'))
}
function ledger(x,i){
 const z=IM.mix(x),v=[z.g/1000,z.s,z.g/1000,0,0,0]
 return plate('混合性质汇总',mark(310,31,(i?'理想气体':'理想液体')+'　/　1 mol　 300 K　 '+(i?'yB':'xB')+' = '+x.toFixed(2),'accent')+seq(6,j=>{
 const y=87+j*47
 return line(42,y-28,574,y-28,1,'',rule)+mark(100,y,'Δmix'+['G','S','A','V','H','U'][j],'math')+mark(500,y,v[j].toFixed(3)+' '+(j===1?'J/K':j===3?'L':'kJ'),'math','end')+line(282,y-6,282+v[j]*(j===1?14:44),y-6,8,'',signal)+dot(282,y-6,3)
 }))
}
