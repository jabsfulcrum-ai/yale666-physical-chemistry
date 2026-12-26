// §7.4. Limit in water, 25 °C. I and molality are in mol/kg.
// a, b are normalized meter fractions only. gamma is the mean ionic coefficient.
export const EE={
 state(amount,u){
  const I=.015*u*u,product=[1,2,4][amount],molality=I/[1,3,4][amount]
  const lg=I===0?0:-.509*product*Math.sqrt(I),gamma=10**lg
  return {u,I,product,molality,lg,gamma,a:I/.02,b:gamma,v:.8,
   read:'I '+I.toFixed(5)+' mol/kg   /   γ± '+gamma.toFixed(3)}
 }
}
