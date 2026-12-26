// Textbook p.232 at 101.325 kPa. u is a path coordinate, not time or heat.
// The two phase fractions are mole fractions of the sample in each phase.
export const SP={
 triple:{t:.01,p:611.15},critical:{t:373.95,p:22.064e6},freeze:.0025,
 slope(H,T,dV){return H/(T*dV)},freedom:P=>3-P,
 state(mode,u){
  const q=mode===1?.125+.25*u:mode===2?.625+.25*u:u
  const ramp=(a,b)=>Math.min(1,Math.max(0,(q-a)/(b-a)))
  const cond=ramp(.125,.375),ice=ramp(.625,.875),gas=1-cond,water=cond-ice
  const t=q<.125?120-160*q:q<=.375?100:q<.625?100-(100-.0025)*ramp(.375,.625):q<=.875?.0025:.0025-10.0025*ramp(.875,1)
  const shift=.20-.42*cond+.12*ice
  return {q,u,t,p:101.325,gas,water,ice,shift,phase:gas?water?'汽液共存':'水蒸气':ice?water?'冰水共存':'冰':'液水'}
 },
 // Ordered ice is schematic, not a crystallographic model.
 particle(z,i,t){
  const f=Math.max(0,Math.min(1,64*z.ice-i)),g=Math.max(0,Math.min(1,64*z.gas-63+i))
  const j=i%4,k=Math.floor(i/4)%4,l=Math.floor(i/16)
  const a=.065*(1-f)+.03*g,dx=.34+.025*f
  return [-2.198+(j-1.5)*dx+a*Math.sin(5.36*i+1.37*t),
   -1.13+(l+.5)*(1.89+z.shift)/4+a*Math.cos(4.3*i+1.8*t),
   (k-1.5)*dx+a*Math.sin(2.87*i+1.95*t)]
 }
}
