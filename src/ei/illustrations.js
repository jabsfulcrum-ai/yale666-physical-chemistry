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
const alk=.05916*Math.log10(1.008e-14),ref=[.3335,.2799,.2410],coef=[-.00007,-.00024,-.00076],fill=['0.1 mol/dm³','1 mol/dm³','饱和']
function measure(z){return [['样品 pH',fm(z.pH)],['内液 pH',''+z.inside],['膜电势 / mV',fm(z.E)]]}
function bulbs(z){
 return path('M92 112V242H528V112')+line(92,145,528,145)+rect(159,49,48,153,paper)+rect(159,155,48,28,soft)+
 path('M183 177V25H269M351 25H417V158')+rect(269,6,82,39,paper)+mark(310,32,'mV')+
 path('M395 49H439V151A35 35 0 1 1 395 151Z',3,signal,paper)+line(418,49,418,154,4)+line(400,99,435,99)+
 mark(183,228,'外参比')+mark(417,196,z.inside,'accent')+mark(305,194,'pH '+fm(z.pH))
}
function rotors(u){return bulbs(model.state(S.amount,u))}
function probe(i,t){return plate('玻璃电极',bulbs(model.state(i,(t-2)/8))+mark(310,297,'玻璃膜内侧 pH = '+[1,4,7][i],'accent'))}
function calomel(i){return plate('甘汞电极',rect(184,43,150,245)+rect(184,236,150,52,ink)+rect(184,179,150,57,soft)+line(184,90,334,90)+line(230,15,230,256,4,'',signal)+
 seq(3,j=>line(334,125+j*67,375,125+j*67)+mark(389,131+j*67,[fill[i]+' KCl','汞与甘汞','汞'][j],'label','start'))+mark(310,330,'25 ℃　/　'+fm(ref[i],4)+' V','accent'))}
function stackArt(i){
 const t=[['Zn','Zn²⁺'],['Cl₂','Cl⁻'],['Ag','AgCl','Cl⁻'],['Hg','Hg₂Cl₂','Cl⁻'],['Sb','Sb₂O₃','H⁺'],['Pt','Fe³⁺ / Fe²⁺'],['Pt','MnO₄⁻ / Mn²⁺']][i]
 const w=492/t.length
 return plate('横截面',seq(t.length,j=>rect(64+j*w,93,w,158)+mark(64+j*w+w/2,180,t[j],j?'accent':'label'))+mark(310,302,i>4?'反应物都在溶液中':'参与反应的相数　'+t.length))}
