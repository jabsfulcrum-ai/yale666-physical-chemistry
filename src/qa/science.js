// Two orthonormal energy eigenstates. Units chosen so E1=1 and E2=4.
// The relative phase changes the complex coefficient but not its modulus.
export const QA={
 state(amount,u){
  const theta=Math.PI*u/2,phi=amount*Math.PI/2
  const p1=u===1?0:Math.cos(theta)**2,p2=Math.sin(theta)**2
  const e1=1,e2=4,mean=e1*p1+e2*p2
  return {u,theta,phi,p1,p2,e1,e2,mean,a:p1,b:p2,v:.8,
   read:'P₁ '+(100*p1).toFixed(1)+'%   /   P₂ '+(100*p2).toFixed(1)+'%   /   ⟨E⟩ '+mean.toFixed(3)}
 }
}
