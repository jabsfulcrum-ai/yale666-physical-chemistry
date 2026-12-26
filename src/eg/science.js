// §7.6, Example 7.6.1. Linearized over ±10 K for instruction.
// Modes II and III are hypothetical comparisons, not measured cells.
export const EG={
 state(amount,u){
  const T=288.15+20*u,slope=[-.000595,0,.000595][amount]
  const E=1.136+slope*(T-298.15),Q=96485*T*slope/1000
  return {u,T,E,slope,Q,a:u,b:(E-1.13)/.012,v:.8,
   read:T.toFixed(2)+' K   /   '+E.toFixed(5)+' V   /   '+(slope*1000).toFixed(3)+' mV/K'}
 }
}
