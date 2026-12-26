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
function measure(z){return [['p / kPa',fm(z.p)],['覆盖率',fm(z.theta,4)],['Vᵃ / L每kg',fm(z.V,3)]]}
function rotors(u){
 const z=model.state(S.amount,u)
 return mark(310,27,'占据 '+z.N+' / 80　　连续覆盖率 '+fm(z.theta,4),'accent')+
 seq(80,j=>dot(70+j%16*32,65+Math.floor(j/16)*37,11,(j*31)%80<z.N?signal:paper,1.2))+mark(310,252,'示意点数四舍五入，计算采用连续值','unit')
}
function typesC(i){
 const g=graph('类型 '+['Ⅰ','Ⅱ','Ⅲ','Ⅳ','Ⅴ'][i],'相对压力','相对吸附量',0,1,0,1)
 const f=x=>[18*x/(1+19*x),.25*x/(.1+x)+.73*x**4,x**3,.3*x/(.08+x)+.66*x**6/(.75**6+x**6),.96*x**6/(.69**6+x**6)][i]
 return g.draw(g.series(f,signal),'按图 10.3.1 比较外形，曲线只作定性示意')
}
function bedC(i){
 return plate('吸附层示意',mark(310,42,['单层','多层','孔内凝结'][i],'accent')+
 rect(72,248,477,34,soft,1)+seq(13,j=>seq([j%4?1:0,[1,0,3,2][j%4],j>3&&j<9?5:1][i],t=>dot(94+36*j,230-33*t,15,t?paper:signal,1.5)))+
 (i===2?line(219,248,219,60,4)+line(401,248,401,60,4):'')+mark(310,331,'橙色表示直接接触固体的第一层','unit'))
}
const pc=[13.466,25.065,42.663,57.329,71.994,89.326],vc=[8.54,13.1,18.2,21,23.8,26.3]
function dataC(i,lin=true){
 const g=graph('CO 与活性炭','p / kPa',lin?'p / Vᵃ':'Vᵃ / (L/kg)',0,100,0,lin?4:30,5,lin?4:3),f=x=>lin?1.301+.0239*x:41.84*.01837*x/(1+.01837*x)
 return g.draw(g.series(f)+pc.map((x,j)=>dot(g.X(x),g.Y(lin?x/vc[j]:vc[j]),i===j?7:4,i===j?signal:ink,0)).join(''),'239.55 K　/　点为实验数据，线为模型')
}
function betC(x,c){return c*x/((1-x)*(1+(c-1)*x))}
