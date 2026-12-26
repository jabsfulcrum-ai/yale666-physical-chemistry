// Dimensioned drawings use a common 620 × 360 plate. Orange indicates the quantity being followed.
const ink='currentColor',signal='var(--signal)',paper='var(--paper)',rule='var(--line)',soft='var(--soft)'
const plate=(title,g,h=360)=>svg(620,h,g,`class="en-fig" role="img" aria-label="${title}"`)
const mark=(x,y,t,kind='',anchor='middle')=>txt(x,y,t,'en-'+(kind||'label'),anchor)
const focus=(x,y,t,c=signal)=>dot(x,y,16,c,0)+txt(x,y+6,t,'en-id')
const axis=(x,y,x2,y2,labX,labY)=>arrow(x,y,x2,y,1.7)+arrow(x,y,x,y2,1.7)+mark(x2,y+28,labX,'math')+mark(x-16,y2+7,labY,'math','end')
const locus=(fn,n=48)=>Array.from({length:n+1},(_,i)=>fn(i/n))
const string=pts=>pts.map(([x,y])=>x.toFixed(2)+' '+y.toFixed(2)).join('L')
const curve=(pts,w=2,c=ink,d='')=>path('M'+string(pts),w,c,'none',d)
const fillArea=(pts,fill='url(#hatch)')=>path('M'+string(pts)+'Z',0,ink,fill)
function tip(a,b,col=signal,r=7){
 const h=Math.atan2(b[1]-a[1],b[0]-a[0])
 return `<path d="M -${r} -${r*.64} L ${r} 0 -${r} ${r*.64} Z" transform="translate(${b.join(' ')}) rotate(${180*h/Math.PI})" fill="${col}"/>`
}

function cylinder(g){
 const x=60+9*g.v
 return rect(41,54,503,148,'url(#hatch)',2)+rect(60,68,486,120,paper,2)+rect(x,69,18,118,ink)+rect(x+18,117,583-x-18,22,'url(#hatch)',2)+
 seq(65,i=>dot(71+(x-85)*((i*71)%101)/101,80+((i*59)%97),3.6,i%8?ink:signal,0))+
 seq(51,i=>line(60+i*9,211,60+i*9,i%10?218:226,1)+(i%10?'':mark(60+i*9,249,i)))+
 mark(561,247,'L','math')+arrow(580,90,x+30,90)+mark(500,39,g.P+' kPa')+mark(127,39,'Q = 0','accent')+line(x,190,x,231,3,'',signal)
}
function bars(rows,label){
 const scale=230/Math.max(...rows.map(a=>Math.abs(a[1])),.001)
 return plate(label,mark(310,33,label)+seq(21,i=>line(60+i*25,47,60+i*25,320,i===10?2:1,i===10?'':'3 5',i===10?ink:rule))+
 rows.map(([k,v],i)=>{
 const y=98+i*94,w=v*scale
 return mark(48,y-7,k,'label','start')+mark(572,y-7,fmt(v,3),'accent','end')+rect(310+Math.min(0,w),y+8,Math.abs(w),19,i===rows.length-1?signal:'url(#hatch)',1.6)
 }).join(''))
}
function gasFig(p,n,g){
 if(p===10)return bars([['变温',g.a],['等温降压',g.b],['合计',g.s]],'ΔS   /   J K⁻¹')
 if(p===8){
 const f=(P,T)=>[82+(200-P)*6.6,70+(400-T)*4.3]
 return plate('同末压比较',axis(82,300,570,45,'p ↓','T')+curve(locus(i=>f(200-i*70,EC.gas(200-i*70).T)),3,signal)+curve(locus(i=>f(200-i*70,EC.gas(200-i*70).rev)),2,ink,'6 5')+target(...f(g.P,g.T))+dot(...f(g.P,g.rev),5)+mark(398,52,'恒外压末态   '+g.T.toFixed(2)+' K','accent')+mark(264,278,'可逆末态   '+g.rev.toFixed(2)+' K')+mark(90,332,'200')+mark(450,332,'130 kPa'))
 }
 if(p===9)return plate('边界功',axis(80,295,567,36,'V','pₑ')+rect(148,295-g.P,22*(g.V-g.V0),g.P,'url(#hatch)')+line(80,295-g.P,537,295-g.P,3,'',signal)+mark(308,266,fmt(g.W,1)+' J','accent')+mark(317,63,'pₑ = '+g.P+' kPa')+mark(211,334,'V₁ = 33.26 L')+mark(444,334,'V₂ = '+g.V.toFixed(2)+' L'))
 const tp=p===6,pv=p===7,x=138+(tp?(200-g.P)*5.3:(g.V-g.V0)*26),y=80+(pv?(200-g.P)*2.65:(400-g.T)*4.65)
 return plate('端态与可逆路径',axis(79,300,560,36,tp?'−p':'V',pv?'p':'T')+line(138,80,x,y,1.5,'5 5')+line(138,80,138,y,3,'',n?signal:ink)+line(138,y,x,y,3,'',n>1?signal:ink)+dot(138,80)+target(x,y)+mark(148,53,'①   400 K')+mark(369,327,'②   '+g.T.toFixed(2)+' K    /    '+g.V.toFixed(2)+' L','accent')+mark(419,82,pv?'pV = nRT':tp?'恒压 → 恒温':'恒容 → 恒温','label')+mark(421,115,pv?'恒容 → 恒压':'可逆替代路径'))
}
function particlesFig(p,n){
 const same=p===14&&S.same,mixed=p===13?n>0:n!==0||!same,half=p===14&&n>0&&!same,w=half?240:480
 return plate('隔板与气体',rect(53,77,514,202,'url(#hatch)',2)+rect(67,91,486,174,paper,2)+
 (half?rect(307,91,13,174,ink)+rect(320,166,264,22,'url(#hatch)'):!mixed?rect(307,42,6,224,ink):'')+
 seq(96,i=>{let j=i%2,u=(Math.floor(i/2)*17%48)*2+((i%2+Math.floor(i/2)*7%5)%2),col=u%12,row=Math.floor(u/12),jitter=Math.sin(i*123)*4
 const orig=82+j*242+Math.floor(col/2)*41+jitter
 const x=mixed?83+col*(w-31)/11+jitter:orig,y=105+row*20+Math.cos(i*21)*5
 const offset=p===13&&n===1?orig-x:half&&n===1?col*240/11:0
 return '<g class="en-atom" style="--start:'+offset+'px"><g class="en-molecule m'+i%3+'" style="--dx:'+Math.sin(i)*4+'px;--dy:'+Math.cos(i)*3+'px">'+dot(x,y,5,j&&!same?signal:ink,0)+'</g></g>'})+mark(169,53,'N₂   /   2 mol')+mark(446,53,(same?'N₂':'O₂')+'   /   2 mol',same?'label':'accent')+mark(310,322,half?'1 dm³　 /　 300 K':mixed?'2 dm³　 /　 300 K':'1 dm³　　　 │　　　 1 dm³'))
}
function iceFig(n,i){
 const t=i.T.toFixed(2)+' K'
 return plate('可逆绕行',arrow(135,253,484,253,2,'5 6')+mark(310,238,i.T===273.15?'平衡凝固':'直接凝固')+
 [[106,230,106,119],[137,93,482,93],[512,119,512,230]].map((a,j)=>'<g style="color:'+(j<n?signal:ink)+'">'+arrow(...a,3)+'</g>').join('')+
 focus(106,93,'B')+focus(512,93,'C')+focus(106,253,'A',ink)+focus(512,253,'D',ink)+mark(105,48,'水  273.15 K')+mark(512,48,'冰  273.15 K')+mark(310,74,'②  平衡凝固','accent')+mark(185,177,'①  升温')+mark(439,177,'③  降温')+mark(108,304,'水  '+t)+mark(512,304,'冰  '+t))
}
function thermal(p,t){
 const heat=p===11,pt=u=>{const T=300+u*(t-300);return [92+2.1*(T-300),302-235*(heat?19+.02*T:87.3)*300/T/(heat?25:87.3)]},pts=locus(pt)
 return plate('热容积分',axis(80,302,572,40,'T','C/T')+fillArea([[92,302],...pts,[pt(1)[0],302]])+curve(pts,3,signal)+target(...pt(1))+mark(325,338,'300 K　 —　 '+t+' K')+mark(324,251,heat?'升温　 /　 面积为正':'冷却　 /　 面积取负'))
}
function phaseFig(){
 const z=10-S.portion
 return plate('相平衡',rect(166,49,288,253,'none',3)+rect(167,301-z*24,286,z*24,'url(#hatch)',0)+seq(S.portion*6,i=>dot(179+(i*59)%259,63+(i*47)%Math.max(1,226-z*24),4,signal,0))+seq(11,i=>line(454,301-i*24,470,301-i*24,2))+mark(309,33,'373.15 K　 /　 101.325 kPa')+mark(310,339,'液 '+z+' mol　　 /　　 汽 '+S.portion+' mol','accent'))
}
