// Illustrative homogeneous reversible first-order A ⇌ B, pure A at t=0.
// Both rate constants are scaled together. Fraction x is xB.
export const OA=(()=>{
 const eq=.75
 function state(m,u){
  const t=100*u,f=[1,2,.5][m],k=.04*f,x=eq*(-Math.expm1(-k*t))
  return {t,x,k,eq,f,h:x,u,v:.9,a:u,b:x,kf:.75*k,kr:.25*k,read:t.toFixed(1)+' s　B 占 '+(100*x).toFixed(2)+'%'}
 }
 return {state,eq}
})()
