// Symmetric one-parameter Margules model, ideal vapour, negligible Poynting correction.
// Saturation pressures share a Clausius form with equal constant enthalpies.
// Parameters are illustrative, not a fit to any of the examples in the book.
export const VA=(()=>{
 const T0=330, P0=60, logRatio=.24, B0=P0*Math.exp(logRatio), pressure=70
 const factors=[.18,1.2,-1.2,0,-.18]
 function at(x,k){
  const gA=Math.exp(k*x*x),gB=Math.exp(k*(1-x)**2)
  const pA=(1-x)*P0*gA,pB=x*B0*gB,p=pA+pB,y=pB/p
  const ideal=(1-x)*P0+x*B0
  const T=1/(1/T0-Math.log(pressure/p)/4000)
  const slope=(B0*gB-P0*gA)*(1-2*k*x*(1-x))
  return {x,y,k,pA,pB,p,ideal,T,gA,gB,slope}
 }
 function state(amount,u){
  const z=at(u,factors[Math.round(amount)])
  return {...z,u,v:.9,a:z.p/100,b:z.y,read:'x '+z.x.toFixed(3)+'　y '+z.y.toFixed(3)+'　'+z.p.toFixed(2)+' kPa'}
 }
 const azeo=k=>Math.abs(k)>logRatio?(1+logRatio/k)/2:null
 return {at,state,azeo,factors,T0,P0,B0,pressure}
})()
