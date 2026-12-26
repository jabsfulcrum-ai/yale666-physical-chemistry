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
function measure(z){return [['x / a₀',fm(z.x,3)],['ψ₊',fm(z.plus,4)],['ψ₋',fm(z.minus,4)]]}
function rotors(u){
 const state=model.state(S.amount,u),X=x=>307+x*62,Y=y=>126-y*135
 const wave=k=>curve(locus(q=>{const z=model.state(S.amount,q);return [X(z.x),Y(z[k])]},224),2.6,k==='plus'?signal:ink)
 return line(42,126,572,126,1.5)+line(X(0),27,X(0),232,1,'4 4',rule)+
 seq(2,j=>{const x=X((j-.5)*state.R);return line(x,40,x,213,1,'3 5',rule)+dot(x,126,5,paper,2)+mark(x,237,j?'b':'a')})+
 wave('minus')+wave('plus')+mark(50,24,'ψ₊','accent')+mark(110,24,'ψ₋')+mark(532,25,'R = '+state.R+' a₀')+
 line(X(state.x),40,X(state.x),217,1.3,'4 3',signal)+dot(X(state.x),Y(state.plus),5,signal,0)+dot(X(state.x),Y(state.minus),5,ink,0)+
 mark(55,155,'−4')+mark(558,155,'4')+mark(565,236,'x / a₀')
}
function ellipticMO(v){
 const a=119,b=501,x=310+v*138,y=101,c=191
 const ra=Math.hypot(x-a,99),rb=Math.hypot(x-b,99),xi=(ra+rb)/382,eta=(ra-rb)/382
 const ellipse=s=>curve(locus(t=>[310+c*s*Math.cos(t*2*Math.PI),200+c*Math.sqrt(s*s-1)*Math.sin(t*2*Math.PI)],160),1.5,Math.abs(s-xi)<1e-6?signal:rule)
 const hyp=f=>curve(locus(t=>{const h=(2*t-1)*127;return [310+c*f*Math.sqrt(1+h*h/(c*c*(1-f*f))),200+h]},60),1.5,Math.abs(f-eta)<1e-6?signal:rule)
 const art=mark(310,26,'ξ = '+fm(xi,3)+'　　η = '+fm(eta,3))+[1.04,1.11,1.2,xi].map(ellipse).join('')+[-.7,-.4,0,.4,.7,eta].map(hyp).join('')+
 line(a,200,b,200)+line(a,200,x,y)+line(b,200,x,y)+dot(x,y,6,signal,0)+dot(a,200,5)+dot(b,200,5)+mark(a,232,'a')+mark(b,232,'b')+mark(x,86,'e')+mark(310,352,'橙线交点给出电子位置，绕核轴转动得到方位角')
 return {xi,eta,art:plate('双焦点坐标',art)}
}
// Atomic units. Haa and Hab exclude nuclear repulsion. a is the trial orbital exponent.
function integralsMO(R,a=1,anti=0){
 const t=a*R,w=Math.exp(-t),S=(1+t+t*t/3)*w
 const H=a*a/2-a-1/R+(a+1/R)*w*w,K=-a*a*S/2+(a-2)*a*(1+t)*w
 const e=(H+(anti?-K:K))/(1+(anti?-S:S))
 return {H,K,S,e,U:e+1/R}
}
function curveMO(x,a=1){
 const g=graph('H₂⁺ 试探能量','R / a₀','U / Eₕ',1,7,-.65,.75,6,7)
 const f=(v,j)=>integralsMO(v,a,j).U
 return g.draw(g.series(v=>f(v,0),signal)+g.series(v=>f(v,1))+g.point(x,f(x,0))+g.point(x,f(x,1)),'橙色为同相组合，深浅随主题变化的曲线为反相组合')
}
// Signed cuts of LCAO trial orbitals, generated as marching triangles.
// For 2p the common atomic axes are oriented alike on the two nuclei.
const cutsMO=new Map()
function orbitalMO(kind,anti){
 const key=kind*2+anti
 if(cutsMO.has(key))return cutsMO.get(key)
 const d=kind?1.35:1.01,extent=kind?6:3.6,nx=124,ny=60
 function sample(j,k){
  const x=(j-nx/2)*2*extent/nx,y=(ny/2-k)*2*extent/nx
  const f=q=>(kind===1?q:kind===2?y:1)*Math.exp(-Math.hypot(q,y)*(kind?.5:1.24))
  const v=f(x+d)+((kind===1)!==Boolean(anti)?-1:1)*f(x-d)
  return [55+510*j/nx,54+510*k/nx,v]
 }
 const mesh=Array.from({length:ny+1},(_,k)=>Array.from({length:nx+1},(_,j)=>sample(j,k)))
 const vmax=Math.max(...mesh.flat().map(q=>Math.abs(q[2])))
 let art=mark(310,29,['σ 1s','σ 2p','π 2p'][kind]+(anti?'　反键':'　成键'))+line(43,177.4,577,177.4,1,'4 4',rule)
 for(const sign of [1,-1]){
  let paths=''
  for(const part of [.17,.36,.58,.81]){
   const v=sign*vmax*part
   const edge=(a,b)=>{const t=(v-a[2])/(b[2]-a[2]);return (a[0]+t*(b[0]-a[0])).toFixed(2)+' '+(a[1]+t*(b[1]-a[1])).toFixed(2)}
   const tri=(a,b,c)=>{
    if((a[2]>v)===(b[2]>v)&&(a[2]>v)===(c[2]>v))return
    if((a[2]>v)===(b[2]>v))[a,c]=[c,a]
    else if((a[2]>v)===(c[2]>v))[a,b]=[b,a]
    paths+='M'+edge(a,b)+'L'+edge(a,c)
   }
   for(let k=0;k<ny;k++)for(let j=0;j<nx;j++){
    const a=mesh[k][j],b=mesh[k][j+1],c=mesh[k+1][j],e=mesh[k+1][j+1]
    tri(a,b,c);tri(c,b,e)
   }
  }
  if(paths)art+=path(paths,1.9,sign>0?signal:ink)
 }
 art+=seq(2,j=>dot(310+(2*j-1)*d*255/extent,177.4,4,paper,2))+
 (anti?line(310,52,310,301,1.5,'5 4'):'')+mark(310,336,'橙线为正，另一组为负。空心点表示原子核')
 const result=plate('分子轨道等值线切片',art)
 cutsMO.set(key,result);return result
}
function moLevels(i){
 const names=['σg 1s','σu* 1s','σg 2s','σu* 2s','πu 2p','σg 2p','πg* 2p','σu* 2p']
 let b=arrow(59,313,59,23)+mark(33,29,'E')
 for(const [m,y] of [[0,286],[1,214],[2,94]]){
  for(const s of [-1,1]){
   const x=311+s*187
   b+=line(x-33,y,x+33,y,2)+mark(x,y-12,['1s','2s','2p'][m])
   for(let j=2*m;j<(m===2?8:2*m+2);j++)b+=line(x-s*33,y,310+s*41,306-38*j,1,'4 5',rule)
  }
 }
 names.forEach((name,j)=>{
  const y=306-38*j,m=Math.min(2,j>>1),c=i===m?signal:ink
  b+=line(265,y,355,y,2.5,'',c)+mark(310,y-8,name,i===m?'accent':'label')
  if(j===4||j===6)b+=line(310,y-3,310,y+3,5,'',paper)
 })
 return plate('能级关联图',b+mark(310,346,'左右为原子轨道，中间为分子轨道。能级间距示意'))
}
function configMO(i,delta=0){
 const names=['H₂','He₂','B₂','C₂','N₂','O₂','F₂'],h=i<2,rev=i>=5
 const rows=h?[['σg 1s',1],['σu* 1s',1]]:[['σg 2s',1],['σu* 2s',1],...(rev?[['σg 2p',1],['πu 2p',2]]:[['πu 2p',2],['σg 2p',1]]),['πg* 2p',2],['σu* 2p',1]]
 if(delta)names[i]+=delta<0?"⁺":"⁻"
 let count=2*(i+1)+delta,unpaired=0,bond=0,star=0,sigma=0,pi=0
 let pic=arrow(77,305,77,46)+mark(77,28,'E')+mark(310,30,names[i],'accent')
 rows.forEach(([label,g],j)=>{
  const y=h?246-j*118:294-j*43,k=Math.min(2*g,count),anti=label.includes('*')
  count-=k
  if(anti)star+=k;else bond+=k
  if(g===1)sigma+=k*(anti?-.5:.5);else pi+=k*(anti?-.5:.5)
  pic+=mark(217,y,label,'label','end')
  for(let b=0;b<g;b++){
   const x=368+(b-(g-1)/2)*116,n=Number(k>b)+Number(k>g+b)
   if(n===1)unpaired++
   pic+=line(x-49,y,x+49,y,2.3)+mark(x,y-8,['','↑','↑↓'][n],n===1?'accent':'math')
  }
 })
 return {name:names[i],unpaired,bond,star,sigma,pi,order:sigma+pi,art:plate('基态轨道占据',pic+mark(310,342,h?'按最低轨道起填':'省略相互抵消的内层 KK，单电子用橙色标出'))}
}
