// Water electrolysis in 0.5 mol/L sulfuric acid with Pt, Table 7.10.1.
// Piecewise teaching model. Small pre-onset current omitted. The plateau
// and effective resistance values are illustrative, not tabulated data.
export const EK={
 state(amount,u){
  const V=u===.668?1.67:2.5*u,R=[5,10,20][amount]
  const I=Math.min(60,1000*Math.max(0,V-1.67)/R)
  return {u,V,I,R,a:u,b:I/60,v:.8,
   read:V.toFixed(3)+' V   /   '+I.toFixed(2)+' mA   /   '+R+' Ω'}
 }
}
