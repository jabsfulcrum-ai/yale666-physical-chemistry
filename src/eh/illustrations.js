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
const RTf=8.314*298.15/96485
function measure(z){return [['a₁ / a₂',fm(z.ratio,3)],['t₊',fm(z.t,3)],['液接势 / mV',fm(z.E,4)]]}
function rotors(u){
 const z=model.state(S.amount,u)
 return rect(64,74,492,126)+line(310,74,310,200,2,'4 4')+
 seq(2,k=>seq(Math.round(40*(k?1:z.ratio)),j=>dot(87+245*k+(j%8)*27,92+Math.floor(j/8)*22,6,j%2?ink:signal,0)))+
 mark(184,49,'1　/　'+fm(z.ratio,3))+mark(430,49,'2　/　1.000')+mark(310,245,'右减左　'+fm(z.E,4)+' mV','accent')
}
function junctionPlot(i,u){
 const g=graph('液接电势','−lg(a₁ / a₂)','mV',0,1,-4,4)
 return g.draw(seq(3,j=>g.series(x=>model.state(j,x).E,i===j?signal:ink,i===j?4:1))+g.point(u,model.state(i,u).E),'t₊ = '+fm(model.state(i,0).t,3))
}
function interfaces(i){return plate('沿图式分段',seq(5,j=>mark(60+j*125,164,['Cu','Zn','ZnSO₄','CuSO₄','Cu'][j]))+seq(4,j=>line(122+j*125,108,122+j*125,210,3,j===2?'4 5':'',i===j?signal:ink)+mark(122+j*125,237,'Δφ'+(j+1),i===j?'accent':'label'))+arrow(60,65,560,65)+mark(310,306,['金属接触','锌电极','液体接界','铜电极'][i],'accent'))}
function diffusion(i){return plate('盐酸的扩散',rect(50,70,520,185)+line(310,70,310,255,1,'4 5')+mark(149,44,'稀溶液')+mark(470,44,'浓溶液')+
 seq(2,j=>{const y=122+j*80;return arrow(481,y,i?180:j?241:98,y)+mark(535,y+5,j?'Cl⁻':'H⁺',j?'label':'accent')})+mark(310,308,i?'两种通量相等，仍在扩散':'氢离子先到达稀侧'))}
const potentials=[
 ['Li⁺/Li',-3.0402],['K⁺/K',-2.931],['Ba²⁺/Ba',-2.912],['Ca²⁺/Ca',-2.868],['Na⁺/Na',-2.71],['Mg²⁺/Mg',-2.372],['H₂O/H₂,OH⁻',-.8277],['Zn²⁺/Zn',-.762],['Cr³⁺/Cr',-.744],['Fe²⁺/Fe',-.4472],['Cd²⁺/Cd',-.4032],['Co²⁺/Co',-.28],['Ni²⁺/Ni',-.257],['Sn²⁺/Sn',-.1377],['Pb²⁺/Pb',-.1264],['Fe³⁺/Fe',-.037],['H⁺/H₂',0],['Cu²⁺/Cu',.337],['O₂/OH⁻',.401],['Cu⁺/Cu',.521],['I₂/I⁻',.5353],['Hg₂²⁺/Hg',.7971],['Ag⁺/Ag',.7994],['Hg²⁺/Hg',.851],['Br₂/Br⁻',1.066],['O₂/H₂O',1.229],['Cl₂/Cl⁻',1.3579],['Au⁺/Au',1.692],['F₂/F⁻',2.8657],
 ['PbO/Pb,OH⁻',-.5817],['PbSO₄/Pb,SO₄²⁻',-.359],['AgI/Ag,I⁻',-.15241],['AgBr/Ag,Br⁻',.07116],['Sb₂O₃,H⁺/Sb',.1518],['AgCl/Ag,Cl⁻',.22216],['Hg₂Cl₂/Hg,Cl⁻',.26791],
 ['Cr³⁺/Cr²⁺',-.407],['Sn⁴⁺/Sn²⁺',.151],['Cu²⁺/Cu⁺',.153],['醌/氢醌',.699],['Fe³⁺/Fe²⁺',.771],['Tl³⁺/Tl⁺',1.252],['Ce⁴⁺/Ce³⁺',1.72],['Co³⁺/Co²⁺',1.92]]
function lookup(i){
 return plate('标准电极电势',mark(310,40,'25 ℃　/　100 kPa')+line(45,174,575,174)+seq(7,j=>mark(72+79*j,207,j-3,'unit')+line(72+79*j,174,72+79*j,184))+
 seq(44,j=>dot(309+79*potentials[j][1],82+(j%5)*18,4,ink,0))+dot(309+79*potentials[i-1][1],82+((i-1)%5)*18,9,signal,0)+mark(310,260,potentials[i-1][0],'accent')+mark(310,306,potentials[i-1][1]+' V'))
}
