// §7.1 p.294, ideal coulometry. Times in seconds, currents in A, quantities in mol.
// A soluble anode replenishes each ion. Positive Q is the magnitude passed in each cell.
export const EA={
 F:96485,
 state(amount,u){
  const I=[1,0.5,2][amount], t=48242.5*u, Q=I*t, e=Q/96485, ag=e, cu=e/2
  return {u,I,t,Q,e,ag,cu,a:ag,b:cu,v:.8,h:e,read:'Ag '+ag.toFixed(3)+' mol   /   Cu '+cu.toFixed(3)+' mol'}
 }
}
