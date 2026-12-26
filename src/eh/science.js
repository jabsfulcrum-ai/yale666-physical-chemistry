// §7.7, Example 7.7.3. Same 1:1 electrolyte, transport numbers
// independent of activity. Liquid-junction contribution, side 2 minus 1.
export const EH={
 state(amount,u){
  const t=[.470,.5,.530][amount],ratio=10**(-u)
  const E=ratio===1||t===.5?0:(2*t-1)*8.314*298.15/96485*Math.log(ratio)*1000
  return {u,t,ratio,E,a:ratio,b:.5+E/8,v:.8,
   read:'a₁/a₂ '+ratio.toFixed(3)+'   /   E液接 '+(E>0?'+':'')+E.toFixed(3)+' mV'}
 }
}
