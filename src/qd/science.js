// Distances in units of the fixed separation. Spheres denote point masses.
export const QD={
 state(amount,u){
  const m1=1,m2=[1,2,4][amount],r1=m2/(1+m2),r2=1-r1,mu=r1,I=mu,phi=2*Math.PI*u
  return {u,m1,m2,r1,r2,mu,I,phi,a:r1,b:r2,v:.8,
   read:'φ '+(360*u).toFixed(0)+'°   /   r₁ '+r1.toFixed(3)+'   /   r₂ '+r2.toFixed(3)+'   /   I '+I.toFixed(3)}
 }
}
