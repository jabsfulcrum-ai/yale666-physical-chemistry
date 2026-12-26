export const XH=(()=>{
 // Zero-field single-domain illustrative mean-field order parameter.
 const tcs=[300,250,350]
 function state(amount,u){
  const t=200+200*u,tc=tcs[amount],h=Math.sqrt(Math.max(0,(tc-t)/(tc-200)))
  return {t,tc,h,u,a:t/400,b:h,v:.9,read:t.toFixed(2)+' K　M = '+h.toFixed(3)}
 }
 // Independent self-consistent illustrative Ehrenfest data at a chosen transition.
 // V in cm³/mol, Δα in 10⁻⁴/K, Δκ in 10⁻¹⁰/Pa. Δ = gamma minus beta.
 function example(t,s=2,sign=1){
  const V=20,dk=sign,da=s*dk,cp=t*V*da*s*1e-4
  return {V,dk,da,cp,t,d1:cp*1e4/(t*V*da),d2:da/dk}
 }
 return {state,tcs,example}
})()
