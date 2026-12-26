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
function columns(title,names,values,idx,d=2){
 const max=Math.max(...values,1e-9),w=229/values.length
 return plate(title,mark(310,40,title)+values.map((v,j)=>{
 const y=w*(.5+j)+82
 return mark(80,y,names[j],'math')+rect(142,y-21,322,26,'none',1,rule)+rect(142,y-21,322*v/max,26,j===idx?signal:ink,0)+mark(538,y,fm(v,d),j===idx?'accent':'math')
 }).join(''))
}
const pct=v=>fm(100*v,2)+'%'
const project=([a,b,c])=>[50+322*(b+c/2),315-278.86*c]
const vs=[[1,0,0],[0,1,0],[0,0,1]]
const pin=(v,r=5,c=ink)=>dot(...project(v),r,c,1.4)
const span=(a,b,w=2,c=ink,d='')=>line(...project(a),...project(b),w,d,c)
const parallel=(i,t)=>{const a=[0,0,0],b=a.slice();a[i]=b[i]=t;a[(i+1)%3]=b[(i+2)%3]=1-t;return [a,b]}
const mesh=()=>seq(3,i=>seq(9,j=>span(...parallel(i,(j+1)/10),1,rule)))+curve([...vs,vs[0]].map(project),2.6)+
 mark(29,332,'A','math')+mark(391,332,'B','math')+mark(211,26,'C','math')
const boxLabels=(a,j=0)=>a.map((t,i)=>line(415,103+i*65,603,103+i*65,i===j?2:1,'',i===j?signal:rule)+mark(508,83+i*65,t,i===j?'accent':'label')).join('')
const solubility=(shrink=1,accent=ink,fill=true)=>{
 const pts=locus(s=>project(model.edge(s,shrink).low)).reverse().concat(locus(s=>project(model.edge(s,shrink).high)))
 return path('M'+string(pts),2.8,accent,fill?'url(#hatch)':'none')
}
const spot=(m)=>target(...project(m))
function pathFigure(c,legend,s=0){
 const d=model.mix(c.r,0)
 return mesh()+solubility()+span(d,vs[2],1.65,ink,'5 5')+
 (c.two?span(c.low,c.high,3,signal)+pin(c.low,5,paper)+pin(c.high,5,paper):'')+spot(c.z)+boxLabels(legend,s)
}
function labPlate(u){return plate('三元萃取池',rotors(u),263)}
function rotors(u){
 const c=model.state(S.amount,u)
 return '<g transform="translate(24,0) scale(.75)">'+pathFigure(c,['原料水 '+fm(c.r*100,0)+'%','醋酸 '+pct(c.c),c.two?'两层共存':'均匀单相',c.two?'下层 '+pct(c.h):'下层　—'],2)+'</g>'+
 rect(504,32,81,184,'url(#hatch)',2)+rect(513,41,63,166,paper,2)+(c.two?rect(515,207-c.h*166,59,c.h*166,signal,0):'')+mark(545,250,'下层','label')
}
function measure(c){return [['醋酸 / %',fm(100*c.c)],['下层 / %',c.two?fm(100*c.h):'—'],['液相数',c.two?'2':'1']]}
function prism(v){
 const p=(b,c,r)=>[60+310*b+155*c,187+138*c-150*r]
 const tri=r=>curve([p(0,0,r),p(1,0,r),p(0,1,r),p(0,0,r)],r===v?2.5:1.5,r===v?signal:ink)
 const side=([a,b,c])=>p(b,c,v)
 const loop=t=>curve(locus(s=>side(model.edge(s,1-v)[t])),2.7,ink)
 return plate('三棱柱温度截面',tri(0)+tri(1)+seq(3,i=>line(...p(vs[i][1],vs[i][2],0),...p(vs[i][1],vs[i][2],1),1.6))+
 tri(v)+loop('low')+loop('high')+dot(...side(model.edge(0,1-v).low),5,signal)+
 mark(43,198,'A')+mark(388,198,'B')+mark(215,352,'C')+arrow(25,162,25,55)+mark(26,34,'T','math')+boxLabels(['固定压力','温度截面',fm(v*100,0)+'% 高度',v===1?'缩至 K':'两相区'],1))
}
