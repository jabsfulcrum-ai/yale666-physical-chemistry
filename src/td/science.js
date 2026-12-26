export const TD=(()=>{
 const R=8.314,ref=298.15,terms=[1.018,65.80,37.35,38.35,83.50,.54,.11],labels=['低温外推','固相升温','熔化','液相升温','汽化','理想化','标准压力']
 const order=[1,4,6,11,8,2,9,7,0,10,3,5]
 const spin=(j,count,u)=>order.indexOf(j)<count?u:0
 const partial=n=>terms.slice(0,n).reduce((a,b)=>a+b,0)
 const base=2*213.6-2*197.56-205.03,cp=2*49.96-2*29.29-32.22
 const rx=(T,c=cp)=>base+c*Math.log(T/ref)
 const pressure=p=>R*Math.log(p/100)
 const mix=x=>-R*(x?x*Math.log(x):0)-R*(x<1?(1-x)*Math.log(1-x):0)
 const debye=(T,m)=>1.018*(T/15)**3+.02*m*T
 return {R,ref,spin,terms,labels,partial,base,cp,rx,pressure,mix,debye}
})()
