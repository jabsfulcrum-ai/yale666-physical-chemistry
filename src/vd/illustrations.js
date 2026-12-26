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
function measure(z){return [['温度 / ℃',fm(z.t,1)],['固体 / %',fm(z.h*100,1)],['液体 / %',fm((1-z.h)*100,1)]]}
function rotors(u){
 const z=model.state(S.amount,u),X=x=>278+284*x,Y=t=>217-166*t/rangeT
 const h=z.h,q=207-165*h,ns=Math.round(h*80)
 const grains=(n,top,bottom,r,fixed)=>seq(n,j=>{
  const x=fixed?53+18*(j%8):47+142*((j*.613+.1)%1),v=fixed?(Math.floor(j/8)+.5)/Math.ceil(n/8):.04+.92*((j*.413+.09)%1)
  return dot(x,top+(bottom-top)*v,Math.min(3.4,(bottom-top)/2),((j*83)%n+.5)/n<r?signal:ink,0)
 })
 return rect(30,32,176,187,'url(#hatch)',2)+rect(39,40,158,170,paper)+rect(39,q,158,207-q,rule,0)+
 grains(ns,q,207,z.y,true)+grains(80-ns,42,q,z.x,false)+(ns>0&&ns<80?line(39,q,197,q,2):'')+
 mark(119,249,'固体 '+fm(z.h*100,1)+'%')+arrow(267,225,582,225)+arrow(267,225,267,44)+mark(424,252,'冷却进度')+
 curve(locus(v=>[X(v),Y(model.state(S.amount,v).t)],100),3)+line(X(u),Y(z.t),X(u),225,1.4,'4 4',signal)+target(X(u),Y(z.t))+mark(421,28,'冷却曲线　/　℃')
}
// Coordinates use fractions of conserved material, including a compound's A/B units.
function graph(head,foot,low,high,body,tickLabels,axis='z'){
 const X=x=>89+447*x,Y=t=>273-(t-low)*205/(high-low)
 const xy=pts=>pts.map(([a,b])=>[X(a),Y(b)])
 const series=(pts,w=2.7,c=ink,d='')=>curve(xy(pts),w,c,d)
 const trace=(fn,c=ink,d='',a=0,b=1)=>series(locus(i=>{let x=a+i*(b-a);return [x,fn(x)]},120),2.8,c,d)
 const cross=(x,t)=>line(X(x),Y(t),X(x),283,1.6,'4 4',signal)+target(X(x),Y(t))
 const frame=mark(310,32,head)+arrow(79,283,560,283)+arrow(79,283,79,48)+
 seq(5,i=>{const t=low+i*(high-low)/4,y=Y(t)
 return line(79,y,541,y,1,'4 5',rule)+mark(66,y+6,+t.toFixed(1),'label','end')+line(X(i/4),283,X(i/4),290,1.7)+mark(X(i/4),309,tickLabels?.[i]??i/4)})+
 mark(591,308,axis,'math','end')
 return plate(head,frame+body({X,Y,series,trace,cross})+mark(310,347,foot))
}
const composition=(x,y,z)=>'液 '+fm(x,3)+'　固 '+fm(y,3)+'　总 '+fm(z,3)
function coolPlot(values,which,dots=false){
 return graph('冷却曲线　/　℃','横轴按各样品的冷却进度归一化',0,rangeT,({X,Y,trace,cross})=>
 values.map((z,j)=>j===which?'':trace(v=>model.cool(z,v).t,soft,'6 5')).join('')+
 trace(v=>model.cool(values[which],v).t,signal)+
 (dots?cross(dots,model.cool(values[which],dots).t):''),null,'u')
}
function bars(title,parts,labels,sub){
 let x=62
 let g=mark(310,44,title)+rect(x,98,496,91,paper)
 parts.forEach((f,i)=>{
  const w=496*f
  if(w>0)g+=rect(x,98,w,91,[signal,'url(#hatch)',ink][i],1)
  x+=w
  const a=66+i*172
  g+=rect(a,241,18,18,[signal,'url(#hatch)',ink][i])+mark(a+30,258,labels[i],'label','start')+mark(a+30,299,fm(100*f,2)+'%','math','start')
 })
 return plate(title,g+mark(310,346,sub))
}
