export const IB=(()=>{
 const R=8.314
 function state(amount,u){
 const j=Math.round(amount)
 const t=300,V=24-12*u,p=R*t/V,x=[.2,.5,.8][j]
return {u,v:V/24,t,p,x,h:0,a:p/225,b:p*x/225,V,read:'p '+p.toFixed(2)+' kPa　O₂ '+(p*x).toFixed(2)+' kPa'}
 }
 return {state,R}
})()
