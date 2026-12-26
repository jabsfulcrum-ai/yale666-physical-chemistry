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
const xAxis=w=>82+466*w
function frame(caption,lab='B 的质量分数 / %'){
 return mark(310,28,caption)+arrow(82,287,566,287)+arrow(82,287,82,46)+mark(46,33,'°C')+
 seq(5,j=>line(xAxis(j/4),287,xAxis(j/4),293,1.4)+mark(xAxis(j/4),314,25*j,'tick'))+mark(310,349,lab)
}
const trace=(x,y,f,a=0,b=1,w=2.6,c=ink)=>curve(locus(u=>{let i=a+u*(b-a);return [x(i),y(f(i))]},100),w,c)
function dome(x,y,c){
 const g=trace(x,y,w=>model.layers(w,25).cloud,.1,.7)+line(x(.4),y(65),x(.4),y(25),1.5,'3 4',rule)+
 line(x(c.z),y(75),x(c.z),y(25),1.5,'5 5',soft)
 return g+(c.two?line(x(c.x),y(c.t),x(c.y),y(c.t),3,'',signal)+dot(x(c.x),y(c.t),5,paper)+dot(x(c.y),y(c.t),5,paper):'')+target(x(c.z),y(c.t))
}
function labPlate(u){return plate('分层平衡釜',rotors(u),263)}
function rotors(u){
 const c=model.state(S.amount,u),Y=t=>214-(t-25)*3.24,X=x=>310+253*x,y=216-c.h*168
 const points=(j,num,top,base,f)=>seq(num,n=>dot(54+(n*47+j*3)%132,top+(.5+(n*17.3%num))*(base-top)/num,Math.min(3,(base-top)/2),n<num*f?signal:ink,0))
 const bottom=Math.round(50*c.h)
 return rect(36,36,166,189,'url(#hatch)',2)+rect(45,48,148,168,paper,2)+
 (c.two?line(45,y,193,y,2.5,'',signal):'')+points(1,bottom,y,216,c.y)+points(0,50-bottom,48,y,c.x)+
 seq(17,j=>line(202,216-j*10,j%4?213:226,216-j*10))+mark(119,253,c.two?'两液相':'单液相','accent')+
 arrow(295,225,586,225)+arrow(295,225,295,30)+mark(559,252,'B / %')+mark(262,42,'°C')+mark(429,24,modes[S.amount]+'　/　示意')+
 [25,45,65].map(t=>mark(264,Y(t)+6,t,'tick')+line(295,Y(t),565,Y(t),1,'4 6',rule)).join('')+dome(X,Y,c)
}
function measure(c){return [['温度 / °C',fm(c.t)],['组成差 / %',fm(c.b*100)],['下层质量 / %',c.two?fm(c.h*100):'单液相']]}
function layerPlot(c){
 const y=t=>267-(t-25)*4
 return plate('高会溶模型', frame('高会溶型　/　自拟模型')+[25,45,65,75].map(t=>mark(62,y(t)+6,t,'tick','end')+line(82,y(t),548,y(t),1,'4 6',rule)).join('')+
 mark(470,97,'单液相')+dome(xAxis,y,c))
}
function gaps(p,i){
 const t=temperatures[p][i], [lo,hi]=p===8?[10,65]:p===9?[50,225]:[110,265]
 const X=xAxis,Y=t=>281-(t-lo)/(hi-lo)*219
 let g=frame(['低会溶型','封闭曲线','两个分层区'][p-8]+'　/　示意',p===10?'硫的摩尔分数 / %':'B 的质量分数 / %')
 if(p===8)g+=trace(X,Y,x=>18.6+46.4*((x-.5)/.46)**4,.04,.96)
 if(p===9)g+=curve(locus(s=>[X(.5+.43*Math.cos(2*Math.PI*s)),Y(135.5+74.5*Math.sin(2*Math.PI*s))],120),2.6)
 if(p===10)g+=trace(X,Y,x=>163-49*((x-.36)/.37)**2,.02,.73)+trace(X,Y,x=>230+31*((x-.63)/.31)**2,.32,.94)
 for(const w of [[18.6],[61,210],[163,230]][p-8])g+=line(82,Y(w),548,Y(w),1,'4 5',rule)+mark(67,Y(w)+6,w,'tick','end')
 const z=p===10?.53:.5
 return plate('会溶温度',g+line(X(z),Y(hi),X(z),Y(lo),1,'3 3',soft)+line(82,Y(t),548,Y(t),1.8,'',signal)+target(X(z),Y(t)))
}
function orderBar(out,z=null,n=3){
 const xs=out?[.15,.4,.8]:[.08,.56,.7],names=out?['G','L₁','L₂']:['L₁','G','L₂']
 const X=xAxis
 return plate('三相点',mark(310,39,out?'气相在外侧　/　摩尔基准':'气相在中间　/　质量基准')+line(82,173,548,173,1.8,'',soft)+
 xs.map((w,k)=>dot(X(w),173,7,k===1?signal:paper)+mark(X(w),139,names[k],'math')+mark(X(w),214,Math.round(100*w)+'%')).join('')+
 (z===null?seq(2,j=>{const s=X(xs[j]),e=X(xs[j+1]);return line(s,98,e,98,1.8)+line(s,91,s,105)+line(e,91,e,105)+mark((s+e)/2,79,Math.round(100*(xs[j+1]-xs[j])),'accent')}):target(X(z),173)+arrow(X(z),63,X(z),109)+mark(310,267,'总组成　'+pct(z),'accent'))+
 mark(310,338,[out?'从左到右，B 的摩尔分数增大':'从左到右，B 的质量分数增大','两端按比例配成中间点','质量或物质的量守恒',out?'受热　L₁ → G + L₂':'受热　L₁ + L₂ → G'][n]))
}
function vlPlot(layer,z,t){
 const X=xAxis,Y=t=>280-5.7*(t-80)
 let g=frame('水与正丁醇　/　101.325 kPa　示意')
 for(let v of [80,92,100,118])g+=mark(66,Y(v)+6,v,'tick','end')+line(82,Y(v),548,Y(v),1,'3 5',rule)
 g+=line(X(.06),Y(80),X(.08),Y(92))+line(X(.73),Y(80),X(.70),Y(92))+(z==null?mark(256,Y(84),'两液相'):'')
 for(const side of [false,true]){
 const fn=k=>curve(locus(s=>{const v=92+(side?26:8)*s*s;return [X(model.vl(v,side)[k]),Y(v)]},80),2.8,k==='l'?ink:soft,k==='l'?'':'7 3')
 if(layer!==1)g+=fn('l')
 if(layer!==0)g+=fn('g')
 }
 g+=line(X(.08),Y(92),X(.70),Y(92),2.5,'',signal)+mark(265,83,'气相')
 if(z==null){
 g+=mark(145,Y(92)+29,'L₁','math')+mark(343,Y(92)+29,'G','math')+mark(383,Y(92)+29,'L₂','math')+dot(X(.08),Y(92),5,paper)+dot(X(.70),Y(92),5,paper)+dot(X(.56),Y(92),5,signal)+mark(98,Y(100)-13,'P','math')+mark(514,Y(118)+5,'Q','math')
 }else{
 const s=model.path(z,t)
 g+=line(X(z),Y(80),X(z),Y(111),1.5,'5 4')
 if(t<s.dew)g+=line(X(s.g),Y(t),X(s.l),Y(t),3,'',signal)+dot(X(s.g),Y(t),5)+dot(X(s.l),Y(t),5)
 g+=target(X(z),Y(t))
 }
 return plate('气液液相图',g)
}
function topology(k,n){
 const X=xAxis,Y=y=>285-y*225
 const L=(a,b,c,d)=>line(X(a),Y(b),X(c),Y(d),2.5),P=(a,b,c,d,e,f)=>path('M'+X(a)+' '+Y(b)+' Q'+X(c)+' '+Y(d)+' '+X(e)+' '+Y(f),2.5)
 let g=frame(k==='side'?'气相点在外侧　/　示意':k==='high'?'提高外压　/　示意':'随互溶度减小　/　示意','B 的摩尔分数 / %')
 if(k==='high'){
 g+=P(.15,0,.5,.80,.85,0)+mark(X(.5),Y(.15),'两液相')
 if(n)g+=P(0,.84,.21,.56,.45,.56)+P(0,.84,.21,.84,.45,.56)+P(.45,.56,.75,.56,1,1)+P(.45,.56,.75,1,1,1)+mark(X(.5),Y(.46),'液')+mark(X(.5),Y(.92),'气')
 else g+=mark(X(.5),Y(.74),'单液相')+mark(X(.5),Y(.59),'只看液液边界','accent')
 }else if(k==='side'){
 g+=P(.32,0,.33,.25,.40,.5)+P(.90,0,.88,.25,.8,.5)+P(0,.27,.24,.31,.40,.5)+L(0,.27,.15,.5)+P(.15,.5,.42,.84,1,1)+P(.80,.50,.92,.68,1,1)+L(.15,.50,.80,.50)+mark(X(.125),Y(.565),'G','accent')+mark(X(.44),Y(.36),'L₁')+mark(X(.76),Y(.36),'L₂')+mark(X(.55),Y(.66),'气 + 液₂')+mark(X(.62),Y(.18),'两液相')+mark(X(.24),Y(.884),'气')
 }else{
 const a=[.18,.08,0][n],b=1-a
 g+=L(0,.97,.4,.43)+L(.4,.43,1,.82)+L(a,.43,b,.43)+L(a,0,a,.43)+L(b,0,b,.43)+L(0,.97,a,.43)+L(b,.43,1,.82)+mark(X(.4),Y(.54),'G','accent')+dot(X(.4),Y(.43),4,signal)+mark(X(.5),Y(.8),'气')+mark(X(.5),Y(.16),'两液相')
 }
 return plate('相图拓扑',g)
}
function steam(i){
 const tube=(y,w,c)=>path('M160 '+(110+y)+'V'+(73+y)+'H304L490 '+(158+y)+'V'+(185+y),w,c)
 return plate('共沸与冷凝',mark(310,31,'水蒸气蒸馏　/　流程示意')+tube(0,16,ink)+tube(0,12,paper)+tube(0,2,i<2?signal:soft)+
 rect(69,108,182,150,paper,3)+rect(73,184,174,70,'url(#hatch)',0)+line(72,215,248,215,3,'',signal)+seq(10,j=>dot(92+j*15,146+18*Math.sin(j*8),3,ink))+
 path('M291 98L450 171L470 124L315 53Z',2,ink,'none')+arrow(324,109,407,148)+path('M422 188V282H557V188',3)+
 (i===2?rect(425,217,129,62,'url(#hatch)',0)+line(422,241,557,241,3,'',signal):dot(490,205,5,signal))+
 arrow(160,290,160,264)+mark(160,326,'共沸',i===0?'accent':'label')+mark(333,222,'冷凝',i===1?'accent':'label')+mark(487,326,'分层',i===2?'accent':'label'))
}
