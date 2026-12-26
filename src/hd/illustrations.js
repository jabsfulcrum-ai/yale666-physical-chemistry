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
 const z=HD.state(S.amount,u),tX=44+192*z.a
 // Fixed end flanges and temperature index. Width never depends on heat.
 const housing=rect(22,86,236,100,'url(#hatch)',2)+rect(35,96,210,80,paper,2)+
  [19,248].map(x=>rect(x,76,13,120,ink,1)+[83,183].map(y=>dot(x+6.5,y,3,paper,1)).join('')).join('')+
  [37,213].map(x=>rect(x,188,28,24,'url(#hatch)',2)).join('')+line(16,214,264,214,3)
 const scale=mark(140,24,'300 → 380 K','math')+line(44,51,236,51)+seq(17,j=>line(44+12*j,51,44+12*j,j%4?43:36))+
  path('M'+(tX-6)+' 61h12l-6 -10Z',1,signal,signal)
 const gas=seq(36,j=>dot(73+19*(j%9)+2*Math.sin(j+u*12),106+20*Math.floor(j/9)+3*Math.cos(j+u*16),3,ink,0))
 const heater=[42,220].map(x=>seq(6,i=>line(x,101+12*i,x+17,111+12*i,3,'',signal))).join('')
 return housing+scale+gas+heater+mark(140,251,modes[S.amount])+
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

function detour(i,n){let X=163+10*(i-10);return plate('理想气体绕行',mark(310,32,'初温 300 K → 末温 350 K')+axis(80,296,548,60,'V','T')+line(163,256,X,87,2,'',ink)+line(163,256,163,87,3,'5 4',n===1?signal:ink)+line(163,87,X,87,3,'5 4',n===2?signal:ink)+dot(163,256,6,signal,0)+dot(X,87,6,signal,0)+mark(133,183,'a')+mark((163+X)/2,73,'b')+mark(310,340,'末体积 '+i+' L'))}
function chlorine(i){return plate('氯的热容分段趋势',axis(90,289,554,66,'T','C')+mark(310,31,'氯　/　按物态分段，趋势示意')+[[[93,278],[136,182],[210,137],[276,100],[288,62]],[[288,52],[348,59]],[[348,193],[528,185]]].map((a,j)=>curve(a,4,i===j?signal:ink)+mark([187,319,439][j],257,['固','液','气'][j])).join('')+line(288,52,288,289,1,'6 5')+line(348,59,348,289,1,'6 5'))}
