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
 const z=HE.state(S.amount,u),waterline=69,depth=152
 // The floating ice displaces its own mass in water. Use the same
 // constant cross-section and 1.09 specific volume ratio as the 3D bath.
 const floor=waterline+depth,top=waterline-.09*depth*z.h,base=waterline+depth*z.h
 const basin=path('M25 38V231H249V38H239V221H35V38Z',2,ink,'url(#hatch)')+
  rect(19,32,22,7,ink,1)+rect(233,32,22,7,ink,1)
 const ice=seq(4,i=>rect(37+50*i,top,49,base-top,'url(#hatch)',1.5,ink))+
  line(36,waterline,238,waterline,1.6,'4 3',soft)+line(29,base,65,base,3,'',signal)+line(208,base,245,base,3,'',signal)
 const water=seq(36,j=>dot(52+34*(j%6),base+(.5+Math.floor(j/6))*(floor-base)/6,Math.min(3,(floor-base)/18),ink,0))
 return basin+water+ice+seq(21,j=>line(249,floor-j*depth/20,256+(j%5?0:7),floor-j*depth/20))+
  mark(137,31,'273.15 K','math')+mark(137,253,modes[S.amount])+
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

function triangle(i){const ps=[[132,259],[488,259],[310,62]];return plate('物态转换',[[0,1],[1,2],[0,2]].map(([j,k],l)=>line(...ps[j],...ps[k],l===i?5:2,'',l===i?signal:ink)).join('')+ps.map(([x,y],j)=>dot(x,y,41,paper,2)+mark(x,y+6,['固','液','气'][j])).join('')+mark(310,338,['熔化　⇌　凝固','蒸发　⇌　凝结','升华　⇌　凝华'][i]))}
function bypass(i){return plate('两温度路径',[[111,101,111,260],[111,260,501,260],[501,260,501,101]].map(([x,y,X,Y],j)=>line(x,y,X,Y,j===i?4:2,'',j===i?signal:ink)).join('')+line(111,101,501,101,2,'5 5')+mark(111,78,'α(T)')+mark(501,78,'β(T)')+mark(111,300,'α(T₀)')+mark(501,300,'β(T₀)')+mark(310,79,'目标焓变')+mark(310,237,'已知焓变')+mark(60,189,'① ↓')+mark(310,297,'② →')+mark(557,189,'③ ↑'))}
function boil(i,a,b,c){let segs=[[111,277,245,137],[245,137,430,137],[430,137,524,78]];if(b===c)segs.pop();return plate('恒压分段',axis(83,303,558,55,'Q','T')+segs.map(([x,y,X,Y],j)=>line(x,y,X,Y,j===i?5:2,'',j===i?signal:ink)+dot(x,y,5,ink,0)).join('')+mark(151,290,a+' °C')+mark(314,111,b+' °C')+mark(339,172,'沸腾')+(b===c?'':mark(516,56,c+' °C'))+mark(310,344,'示意　/　各段横向长度未按比例'))}
