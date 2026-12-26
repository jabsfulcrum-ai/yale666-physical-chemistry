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
function measure(z){return [['下态 J',z.J],['上态 J′',z.J2],['波数 / cm⁻¹',fm(z.wn,0)]]}
function sticks(m,j,y,showPair=false){
 const wn=(b,n)=>b===0?20*(n+1):b===1?3000-20*n:3000+20*(n+1)
 const X=w=>48+524*((m?w-2800:w)/(m?400:200)),groups=m&&showPair?[1,2]:[m]
 let art=line(44,y,575,y,1.8)+seq(5,t=>mark(48+131*t,y+26,m?2800+100*t:50*t,'unit'))
 if(m)art+=line(310,y-111,310,y,1.2,'5 4',rule)
 for(const b of groups){
  for(let n=b===1?1:0;n<=8;n++){
   const x=X(wn(b,n)),active=m===b&&j===n
   art+=line(x,y-93,x,y,active?4.5:2,'',active?signal:ink)
   if(active)art+=mark(x,y-112,String(wn(m,j)),'accent')
  }
 }
 return art
}
function rotors(u){
 const z=model.state(S.amount,u)
 return mark(310,26,['纯转动','P 支','R 支'][S.amount]+'　　J = '+z.J+' → '+z.J2)+sticks(S.amount,z.J,177,true)+mark(310,246,'波数 / cm⁻¹　　等高线只标线位')
}
function band(m,j){
 return plate('谱线位置',mark(310,36,m?'振转带　　P 支　　　　　R 支':'纯转动谱')+sticks(m,j,221,true)+mark(310,281,'波数 / cm⁻¹')+
 mark(310,331,m?'中间虚线标出带心，不代表一条谱线':'间距 20 cm⁻¹，等高线不编码强度'))
}
function photonMap(i){
 let a=mark(310,28,'典型吸收区域　/　波数 cm⁻¹')
 const X=n=>64+Math.log10(n)*98
 const b=[1,400,1e4,1e5]
 for(let j=0;j<3;j++){
  const x=X(b[j]),y=66+75*j,w=X(b[j+1])-x
  a+=rect(x,y,w,27,i===j?signal:rule,0)+mark(x+w/2,y+51,['转动','振动','电子'][j])
 }
 return plate('光谱区域',a+line(60,288,568,288,1.5)+seq(6,j=>mark(64+98*j,310,['1','10','10²','10³','10⁴','10⁵'][j],'unit'))+mark(310,349,'横轴为对数刻度，分区仅表示典型范围'))
}
function transitionMO(m,j,B=10,delta=0){
 const k=j+(m===1?-1:m===3?0:1),b=B+delta
 if(!m){
  const Y=l=>305-233*l*(l+1)/42
  return plate('转动跃迁',mark(310,31,'刚性转子　　B = '+B+' cm⁻¹')+seq(7,n=>line(160,Y(n),475,Y(n),1.6,'',n===j||n===k?signal:ink)+mark(137,Y(n)+3,n,'unit','end'))+arrow(314,Y(j),314,Y(k),2.8)+mark(310,348,'从 J = '+j+' 吸收到 J = '+k+'，纵坐标按能量排列'))
 }
 const Y=(v,l)=>302-v*160-2.42*l*(l+1)*(v?b/B:1)
 return plate('振转跃迁',mark(310,26,'转动细分　/　两个振动态间隔压缩示意')+seq(2,v=>mark(78,270-v*160,'v = '+v)+seq(6,n=>line(137,Y(v,n),468,Y(v,n),1.7,'',n===(v?k:j)?signal:ink)+mark(488,Y(v,n)+4,n,'unit','start')))+
 arrow(285,Y(0,j),344,Y(1,k),2.4)+mark(310,349,'下态 J = '+j+'　　　上态 J′ = '+k))
}
function dipoleMO(i){
 const x=164+65*i
 return plate('偶极矩与辐射',seq(2,j=>{
 const y=100+135*j
 return line(310-x/2,y,310+x/2,y,4)+dot(310-x/2,y,29,paper,2)+dot(310+x/2,y,29,j?signal:paper,2)+mark(310-x/2,y+6,j?'δ+':'A')+mark(310+x/2,y+6,j?'δ−':'A')+mark(102,y+7,j?'异核':'同核')
 })+mark(310,39,'电偶极近似')+arrow(395,289,225,289)+mark(310,338,'示意极性键，偶极矩方向由负端指向正端'))
}
function vibMO(delta){
 return plate('非谐示意',mark(173,37,'谐振子')+mark(449,37,'非谐示意')+
 seq(2,j=>{
 const Y=n=>297-54*n+j*3*n*(n+1),X=174+j*278
 return seq(5,n=>line(X-73,Y(n),X+73,Y(n),2)+mark(X-96,Y(n)+5,n,'unit'))+
 (j||delta===1?arrow(X,Y(0),X,Y(delta),2.6):mark(X,272,'禁戒','accent'))
 })+mark(310,341,'以基态为起点，比较振动量子数改变 '+delta+' 时的吸收'))
}
function boxMO(i){
 const L=1.12,h=6.62607015e-34,m=9.1093837e-31,c=299792458
 const dl=9*h*h/(8*m*(L*1e-9)**2),nm=h*c/dl*1e9
 const Y=n=>327-10.6*n*n
 return {nm,dl,art:plate('共轭链势箱近似',mark(310,32,'8 个 π 电子　　箱长 1.120 nm')+seq(5,j=>{
 const y=Y(j+1)
 return mark(135,y+4,'n = '+(j+1),'unit','end')+line(154,y,475,y,2)+mark(280,y-8,j<3?'↑↓':j===3?(i?'↑':'↑↓'):(i?'↓':''),j>2?'accent':'label')
 })+arrow(416,Y(4),416,Y(5),2.8)+mark(310,351,'只考虑沿共轭链方向的运动'))}
}
