// §7.3, Fig. 7.3.1, compensated bridge. Delta is the signed in-phase
// difference (VC-VD)/(VB-VA), not an instantaneous AC voltage.
export const ED={
 state(amount,u){
  const R1=100, R=[82.4,326,100][amount], x=.1+.8*u, x0=R1/(R1+R)
  const delta=x-x0
  return {u,x,x0,R,R1,delta,a:x,b:.5+.5*delta,v:.8,read:'x '+x.toFixed(4)+'   /   Δ '+(delta<-.00005?'−':'')+Math.abs(delta).toFixed(4)}
 }
}
