// r in a0. P(r) dr is the probability in a complete spherical shell.
export const QE={
 state(amount,u){
  const n=1+amount,l=amount,r=18*u,peak=n*n,E=-13.61/peak
  const P=[4*r**2*Math.exp(-2*r),r**4*Math.exp(-r)/24,(2/3)**7*r**6*Math.exp(-2*r/3)/720][amount]
  return {u,n,l,r,P,peak,E,a:u,b:P/.6,v:.8,
   read:'r '+r.toFixed(2)+' a₀   /   P '+P.toFixed(4)+' a₀⁻¹   /   峰位 '+peak+' a₀'}
 }
}
