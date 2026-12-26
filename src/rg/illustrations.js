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
 const z=RG.state(S.amount,u),w=151
 return rect(36,36,175,186,'url(#hatch)',2)+rect(46,46,w+4,166,paper,2)+rect(25,26,197,15,paper,3)+rect(25,217,197,15,paper,3)+
 seq(42,j=>dot(62+24*(j%6),58+23*Math.floor(j/6),5,(j*13%42)<42*z.y?signal:ink,1))+
 mark(120,257,'500 ℃')+
 [z.p/30.4,z.phi,z.y/.3].map((f,j)=>{
 const y=54+j*76
 return mark(268,y,['p / MPa','Kφ','NH₃ / %'][j],'math','start')+rect(267,y+13,299,12,'none',1,rule)+rect(267,y+13,299*f,12,j===2?signal:ink,0)+mark(565,y,[fm(z.p),fm(z.phi,3),fm(z.y*100)][j],'label','end')
 }).join('')
}
function factorTable(row){
 return plate('合成氨反应在不同温度和压力下的 Kφ',mark(310,37,'表 5.7.1　/　Kφ　　p / MPa')+
 ['℃',...RG.pressures.map(v=>fm(v))].map((s,j)=>mark(39+j*77,96,s,'tick')).join('')+
 RG.temps.map((t,i)=>line(8,120+66*i,610,120+66*i,1,'',rule)+
 [t,...RG.table[i].map(v=>fm(v,3))].map((s,j)=>mark(39+j*77,159+i*66,s,i===row?'accent':'label')).join('')).join('')+
 line(8,318,610,318,1,'',rule))
}
function yieldPlot(p,idealOnly=false){
 const X=v=>74+(v-1.01)*479/29.39,Y=v=>295-800*v
 const f=(v,i)=>RG.solve(v,i?RG.factor(v):1).y
 return plate('合成氨平衡摩尔分数随总压变化',mark(167,32,'NH₃ / %')+mark(321,32,'理想','math')+(!idealOnly?mark(492,32,'表值修正','accent'):'')+
 seq(4,j=>mark(57,Y(j/10)+6,j*10,'tick','end')+line(74,Y(j/10),553,Y(j/10),1,'4 5',rule))+
 [1.01,5.07,10.13,15,20,25,30.4].map(v=>mark(X(v),320,v,'tick')).join('')+
 arrow(74,295,74,42)+arrow(74,295,576,295)+mark(313,350,'p / MPa')+line(X(p),52,X(p),295,1.2,'4 4')+
 seq(idealOnly?1:2,i=>curve(locus(t=>{const x=1.01+29.39*t;return [X(x),Y(f(x,i))]},100),3,i?signal:ink)+dot(X(p),Y(f(p,i)),6,i?signal:ink)))
}
function comparison(active,real=RG.solve().y){
 const values=[100*RG.solve(30.4,1).y,100*real,26.4]
 return plate('平衡氨含量，按零点起绘',mark(305,38,'NH₃ 平衡含量　/　%')+
 values.map((v,i)=>mark(71,112+i*82,['理想','修正','实测'][i])+rect(132,87+i*82,350,30,'none',1,rule)+rect(132,87+i*82,v*350/40,30,i===active?signal:ink,0)+mark(542,110+i*82,fm(v,1),i===active?'accent':'label')).join('')+
 seq(5,i=>mark(132+350*i/4,331,i*10,'tick')))
}
function balance(a,n){
 const m=[1-a,3*(1-a),2*a],N=4-2*a
 return plate('由氮气转化率列物料表',
 ['气体','初始','变化','平衡','摩尔分数'].map((s,i)=>mark(63+i*120,56,s)).join('')+
 m.map((v,i)=>line(20,79+65*i,600,79+65*i,1,'',rule)+
 [['N₂','H₂','NH₃'][i],[1,3,0][i],fmt([-a,-3*a,2*a][i],3),fm(v,3),fm(v/N,4)].map((s,j)=>mark(63+120*j,119+65*i,s,j===n+1?'accent':'label')).join('')).join('')+
 line(20,274,600,274,2)+mark(310,323,'平衡总量　'+fm(N,3)+' mol'))
}
