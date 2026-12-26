// Pressure in kPa, volume per mole in L/mol. Textbook example T=298.15 K.
export const OC=(()=>{
 const R=8.314,T=298.15,unit=['kPa','Pa','bar'],factor=[1,1000,.01]
 function state(m,u){
  const p=80+40*u,vol=R*T/p,n=p*factor[m],dp=[3,0,5][m]
  return {p,vol,n,unit:unit[m],dp,u,v:.9,a:p/150,b:vol/40,h:p/120,read:n.toFixed(dp)+' '+unit[m]+'　'+vol.toFixed(3)+' L/mol'}
 }
 return {state,R,T,unit,factor}
})()
