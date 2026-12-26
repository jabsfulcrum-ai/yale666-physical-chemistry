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
function measure(z){return [['r / a₀',fm(z.r,2)],['P a₀',fm(z.P,4)],['峰位 / a₀',String(z.peak)]]}
const rn=['1s','2s','2p','3s','3p','3d']
const rnodes=[[],[2],[],[(9-3*Math.sqrt(3))/2,(9+3*Math.sqrt(3))/2],[6],[]]
// The functions are normalized with the measure x² dx, x=Zr/a₀.
function radial(j,x){
 const n=Number(rn[j][0])
 return [2,(2-x)/(2*Math.sqrt(2)),x/(2*Math.sqrt(6)),2*(27-18*x+2*x*x)/(81*Math.sqrt(3)),4*x*(6-x)/(81*Math.sqrt(6)),4*x*x/(81*Math.sqrt(30))][j]*Math.exp(-x/n)
}
function pr(j,x){return (x*radial(j,x))**2}
function rotors(u){
 const z=model.state(S.amount,u),x=t=>74+t*27,y=p=>215-275*p
 return seq(7,j=>line(x(3*j),38,x(3*j),215,1,'4 4',rule)+mark(x(j*3),239,3*j,'unit'))+
 seq(4,j=>mark(56,y(j*.2)+6,fm(.2*j,1),'unit','end')+line(74,y(j*.2),560,y(j*.2),1,'4 4',rule))+
 arrow(74,215,575,215)+arrow(74,215,74,25)+mark(104,24,'P a₀')+mark(588,240,'r / a₀','unit')+
 seq(3,j=>curve(locus(t=>[x(18*t),y(pr([0,2,5][j],t*18))],240),S.amount===j?3.2:1.6,S.amount===j?signal:ink,S.amount===j?'':'4 4'))+
 line(x(z.r),215,x(z.r),y(z.P),2,'4 3',signal)+dot(x(z.r),y(z.P),6,signal,0)+mark(546,25,['1s','2p(z)','3d(xz)'][S.amount]+'　峰位 '+z.peak+' a₀','accent','end')
}
function levels(n){
 const g=graph('氢原子能级','主量子数 n','能量 / eV',1,6,-15,0,5,3)
 return g.draw(seq(6,j=>{
  const x=g.X(j+1),y=g.Y(-13.61/(j+1)**2)
  return line(x-24,y,x+24,y,n===j+1?4:2,'',n===j+1?signal:ink)
 })+line(101,g.Y(0),558,g.Y(0),1,'6 4')+mark(252,145,'束缚态','unit')+mark(521,52,'电离限','unit','end'),'越靠近电离限，相邻能级越密')
}
function manifold(n,spin=false){
 return plate('空间轨道计数',mark(310,31,'n = '+n+'　/　'+(spin?'每格可配两种自旋':'各格按 m 从小到大排列'),'accent')+seq(n,l=>{
  const y=167+(l-(n-1)/2)*65
  return mark(64,y+7,n+'spdf'[l])+seq(2*l+1,j=>{
   const x=329+61*(j-l)
   return rect(x-26,y-23,52,46,soft,1)+mark(x,y+6,spin?'↑↓':String(j-l).replace('-','−'),spin?'accent':'math')
  })
 })+mark(310,343,spin?2*n*n+' 个空间自旋轨道':n*n+' 个空间轨道'))
}
function rtable(j){
 const d=[6,12,12,24,24,24][j],a=[2,.8,.2,.4,.12,.05][j],g=graph(rn[j]+' 径向函数','r / a₀','R a₀³ᐟ²',0,d,-a/2,a,6,3)
 return g.draw(line(101,g.Y(0),533,g.Y(0))+g.series(x=>radial(j,x),signal)+rnodes[j].map(x=>dot(g.X(x),g.Y(0),5,ink,0)).join(''),'实心点只标出核外的径向节点')
}
function pAxes(i){
 const phi=[.27,2.47,Math.PI/2]
 return plate('实 p 轨道角向示意',mark(310,33,'p 轨道　/　'+['x','y','z'][i]+' 方向','accent')+
 seq(3,j=>{const dx=157*Math.cos(phi[j]),dy=-146*Math.sin(phi[j]);return arrow(307-dx,183-dy,307+dx,183+dy,1.3,'4 4')+mark(307+dx*1.09,189+dy*1.09,'xyz'[j])})+
 seq(2,j=>{const a=phi[i]+j*Math.PI;return curve(locus(t=>{const u=Math.PI*(t-.5),r=121*Math.cos(u);return [307+r*Math.cos(a+u),183-r*Math.sin(a+u)]},90),3,j?ink:signal)+mark(307+73*Math.cos(a),190-73*Math.sin(a),j?'−':'+')})+mark(310,350,'两瓣表示相反的符号，图形为方向示意','unit'))
}
// Signed isolines use the real wave functions in the chosen plane.
// A constant prefactor cancels when scaling to a separate peak for each orbital.
const orbitCache=new Map()
function orbital(j){
 if(orbitCache.has(j))return orbitCache.get(j)
 const d=[3.5,10,24,24,24,24][j],name=['1s','2p(z)','3d(z²)','3d(x²−y²)','3d(xz)','3p(z)'][j],theta=[0,Math.PI/2,Math.PI/2,0,Math.PI/4,Math.PI/2][j]
 const f=(x,z)=>{
  const r=Math.hypot(x,z)
  return [1,z,3*z*z-r*r,x*x-z*z,x*z,(6-r)*z][j]*Math.exp(-r/[1,2,3,3,3,3][j])
 }
 const h=88,grid=Array.from({length:h+1},(_,v)=>Array.from({length:h+1},(_,u)=>f((2*u/h-1)*d,(1-2*v/h)*d)))
 const peak=Math.max(...grid.flat().map(Math.abs)),cut=t=>f(t*Math.cos(theta),t*Math.sin(theta))/peak
 let shape=''
 for(const level of [.11,.32,.58,.83,-.11,-.32,-.58,-.83]){
  let chain=''
  for(let v=0;v<h;v++)for(let u=0;u<h;u++){
   const values=[grid[v][u],grid[v][u+1],grid[v+1][u+1],grid[v+1][u]],p=[],coord=[[0,0],[1,0],[1,1],[0,1]]
   for(let a=0;a<4;a++){
    const b=(a+1)%4,L=level*peak
    if((values[a]>L)===(values[b]>L))continue
    const t=(L-values[a])/(values[b]-values[a])
    p.push([u,v].map((s,q)=>((q?66:34)+224*(s+coord[a][q]+t*(coord[b][q]-coord[a][q]))/h).toFixed(1)).join(' '))
   }
   if(p.length===2)chain+='M'+p.join('L')
  }
  if(chain)shape+=path(chain,1.85,level>0?signal:ink)
 }
 const dx=111*Math.cos(theta),dy=-111*Math.sin(theta)
 const pic=plate('氢原子轨道截面',mark(152,33,name+'　等值线','accent')+mark(452,33,'沿虚线的相对振幅')+
 line(33,178,261,178,1,'',rule)+line(146,65,146,291,1,'',rule)+shape+
 line(146-dx,178-dy,146+dx,178+dy,1.5,'4 5')+mark(146,58,j===3?'y':'z','math')+mark(273,185,'x','math')+
 arrow(324,178,596,178,1.3)+arrow(459,287,459,62,1.3)+mark(480,81,'ψ','math')+
 seq(200,s=>{const a=s/100-1,b=a+.01;return line(459+126*a,178-91*cut(d*a),459+126*b,178-91*cut(d*b),2.7,'',cut(d*(a+b)/2)>0?signal:ink)})+
 mark(336,310,'−'+d,'unit')+mark(459,310,'0','unit')+mark(582,310,d,'unit')+mark(310,348,'取样距离以 a₀ 为单位　/　橙线为正值','unit'))
 orbitCache.set(j,pic)
 return pic
}
function shellSlice(x){
 const w=109*x/4
 return plate('从体积元到球壳',mark(310,32,'同一半径的所有方向','accent')+
 dot(175,178,w+6,signal,0)+dot(175,178,w,paper,0)+line(175,178,175+w,178,1)+dot(175,178,3,ink,0)+
 line(175,178,175+(w+6)*.707,178-(w+6)*.707)+line(175,178,175+(w+6)*.866,178-(w+6)*.5)+
 mark(175,324,'r = '+fm(x,1)+' a₀')+mark(448,103,'球壳面积 / a₀²')+mark(448,147,fm(4*Math.PI*x*x),'accent')+
 rect(332,174,232,22)+rect(332,174,232*x*x/16,22,signal,0)+mark(448,246,'厚度相同，面积随 r² 增长','unit')+mark(448,279,'截面厚度放大示意','unit'))
}
function shells(x,mode){
 const g=graph(mode?'球内概率':'空间与径向分布','r / a₀',mode?'P a₀':'峰值归一',0,5,0,mode?.6:1,5,mode?3:4),f=t=>pr(0,t)/(mode?1:4*Math.exp(-2))
 const extra=mode?'<g opacity=".19">'+path('M'+string(locus(s=>[g.X(s*x),g.Y(f(s*x))],110))+'L'+g.X(x)+' 264Z',0,signal,signal)+'</g>':g.series(t=>Math.exp(-2*t))
 return g.draw(extra+g.series(f,signal)+g.point(x,f(x)),mode?'阴影从核开始，止于所选半径':'橙线为径向分布，另一条线为空间密度')
}
function orbitFamily(p,i){
 const ids=p?[2,4]:[0,1,3],j=ids[i],d=p?30:24,g=graph(rn[j]+' 径向分布','r / a₀','P a₀',0,d,0,p?.22:.6,6,p?4:3)
 return g.draw(ids.map(k=>curve(locus(t=>[g.X(d*t),g.Y(pr(k,d*t))],220),k===j?3:1.5,k===j?signal:ink,k===j?'':'4 4')).join('')+
 rnodes[j].map(x=>dot(g.X(x),g.Y(0),5,signal,0)).join(''),'橙线为所选轨道，橙点为核外节点')
}
function projection(i){
 return plate('自旋投影',mark(310,37,'自旋角动量的 z 分量','accent')+arrow(312,292,312,67)+
 seq(2,j=>{const y=180+(j?75:-75);return line(170,y,470,y,i===j?3:1,'',i===j?signal:rule)+mark(118,y+7,j?'−ℏ/2':'+ℏ/2')+mark(509,y+7,j?'β':'α','math')})+
 line(312,180,312,i?255:105,5,'',signal)+dot(312,i?255:105,8,signal,0)+mark(274,187,'0')+mark(310,339,'箭头和坐标轴只用来读投影','unit'))
}
function atomPairs(N,on=true){
 const p=Array.from({length:N},(_,j)=>[294+161*Math.cos(j*2*Math.PI/(N===2?2.65:N)+.25),183-119*Math.sin(j*2*Math.PI/(N===2?2.65:N)+.25)])
 let lines=''
 for(let j=0;j<N;j++){
  lines+=line(294,183,...p[j],1.6,'4 3')
  if(on)for(let k=0;k<j;k++)lines+=line(...p[j],...p[k],2.5,'',signal)
 }
 return plate('电子坐标和距离',mark(310,30,'取样坐标　/　'+N+' 个电子')+lines+dot(294,183,22,paper)+mark(294,190,'+'+N)+
 p.map(([x,y],j)=>dot(x,y,16,paper)+mark(x,y+6,j+1)).join('')+mark(310,345,on?'核吸引用虚线标记，橙色实线连接电子对':'零级近似略去所有电子对的排斥','unit'))
}
function detChart(same,swap,n=2){
 const names=n===2?['1s α',same?'1s α':'1s β']:['1s α','1s β',same?'1s β':'2s α']
 return plate('行列式',mark(310,32,'列　/　空间自旋轨道','accent')+
 seq(n,j=>mark(328+(j-(n-1)/2)*121,81,names[j]))+
 line(328-n*60,98,328-n*60,285,2)+line(328+n*60,98,328+n*60,285,2)+
 seq(n,j=>{const r=swap&&j<2?2-j:j+1,y=194+(j-(n-1)/2)*65
 return mark(79,y+6,'电子 '+r,'unit')+seq(n,k=>mark(328+(k-(n-1)/2)*121,y+6,'χ'+['₁','₂','₃'][same&&k===n-1?k-1:k]+'('+r+')',same&&k>=n-2?'accent':'math'))})+
 mark(310,338,same?'两列相同，行列式恒为零':swap?'前两行对换，行列式变号':'每一列代表一个不同的空间自旋轨道','unit'))
}
