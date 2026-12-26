export const IE=(()=>{
 const R=8.314
 function state(amount,u){
 const j=Math.round(amount)
 const tc=[190.6,304.2,126.2][j],pc=[4600,7375,3390][j],tr=1.25,V=4-3.2*u,pr=8*tr/(3*V-1)-3/V**2,t=tc*tr,p=pr*pc
return {u,v:V/4,t,p,x:0,h:0,a:p/22000,b:pr/3,V,pr,Z:3*pr*V/(8*tr),read:(p/1000).toFixed(3)+' MPa　pᵣ '+pr.toFixed(3)}
 }
 return {state,R}
})()
