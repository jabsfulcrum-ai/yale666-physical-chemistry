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
 const z=HB.state(S.amount,u),top=220-167*z.v,h=220-top
 return rect(40,30,196,202,'url(#hatch)',2)+rect(54,30,168,190,paper,2)+rect(115,2,46,top-16,paper,2)+rect(54,top-14,168,14,ink,1)+
 (z.h?rect(55,top,166,h*z.h*1.09/(1+.09*z.h),'url(#hatch)',2,signal):'')+
 seq(36,j=>dot(69+27*(j%6),220-(.5+Math.floor(j/6))*h*(1-z.h)/(1+.09*z.h)/6,Math.min(3,h/35),ink,0))+
 seq(21,j=>line(236,220-j*9,246+(j%5===0?10:0),220-j*9))+mark(140,254,modes[S.amount])+
 [z.a,z.b].map((v,j)=>mark(353+j*166,39,labels[j])+rect(330+j*166,59,46,140,'none',1)+rect(330+j*166,199-140*v,46,140*v,j?ink:signal,0)+mark(353+j*166,239,z.vals[j],'math')).join('')
}
function graph(t,x,y,fn,u,shade=false){
 const Y=v=>291-218*fn(v),X=v=>91+445*v
 return plate(t,mark(310,34,t)+axis(91,291,548,58,x,y)+(shade?path('M91 291L'+string(locus(w=>[X(u*w),Y(u*w)]))+'L'+X(u)+' 291Z',1,signal,'url(#hatch)'):'')+curve(locus(v=>[X(v),Y(v)]),3)+line(X(u),291,X(u),Y(u),2,'4 4',signal)+dot(X(u),Y(u),7,signal,0)+mark(318,346,'橙点　/　当前读数'))
}
function bars(t,labels,vals,n){
 const r=Math.max(1e-6,...vals.map(Math.abs)),w=vals.some(x=>x<0)?158:335,zero=vals.some(x=>x<0)?304:136
 return plate(t,mark(310,37,t)+vals.map((v,j)=>{
 const y=108+90*j,len=w*v/r,col=j===n?signal:ink
 return mark(70,y,labels[j],'math')+line(zero,y-34,zero,y+15,2)+rect(zero+Math.min(0,len),y-21,Math.abs(len),25,col,0)+mark(544,y,fm(v,Math.abs(v)>=100?1:2),j===n?'accent':'label')
 }).join(''))
}
function work(p,x,y){
 const H=290-p*1.55,X=133+330*x
 return plate('体积功',mark(310,32,'外压　/　kPa')+axis(85,290,545,49,'V','p外')+rect(133,H,330*x,290-H,'url(#hatch)',1)+line(133,H,X,H,3,'',signal)+dot(X,H,7,signal,0)+mark(311,339,y))
}

function bulbs(i){return plate('焦耳实验',rect(45,75,530,242,'url(#hatch)',2)+rect(165,185,290,20,paper,2)+[165,455].map((x,j)=>dot(x,195,92,paper,2)+seq(i?20:j?0:40,k=>dot(x+Math.cos(k*2.4)*Math.sqrt(k+1)*(i?17:12),195+Math.sin(k*2.4)*Math.sqrt(k+1)*(i?17:12),4,ink,0))).join('')+line(i?290:310,i?195:175,i?330:310,i?195:215,6,'',signal)+mark(310,43,i?'已连通':'未连通')+mark(310,347,i?'两侧达到新平衡':'右球真空'))}
