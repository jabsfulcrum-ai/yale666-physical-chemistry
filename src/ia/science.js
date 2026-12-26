export const IA=(()=>{
 const R=8.314
 function state(amount,u){
 const j=Math.round(amount)
 const t=300+75*j,V=24-12*u,p=R*t/V
return {u,v:V/24,t,p,x:0,h:0,a:p/350,b:t/500,V,read:t+' K　'+V.toFixed(2)+' L　'+p.toFixed(2)+' kPa'}
 }
 return {state,R}
})()
