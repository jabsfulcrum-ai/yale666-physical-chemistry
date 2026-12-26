// Fixed-exponent normalized hydrogen 1s functions evaluated on the internuclear axis.
export const QF={
 state(amount,u){
  const R=[1,2.02,4][amount],x=8*u-4,S=(1+R+R*R/3)*Math.exp(-R)
  const A=Math.exp(-Math.abs(x+R/2))/Math.sqrt(Math.PI)
  const B=Math.exp(-Math.abs(x-R/2))/Math.sqrt(Math.PI)
  const plus=(A+B)/Math.sqrt(2*(1+S)),minus=(A-B)/Math.sqrt(2*(1-S))
  return {u,R,x,S,A,B,plus,minus,rhoPlus:plus**2,rhoMinus:minus**2,a:u,b:.5+minus/1.6,v:.8,
   read:'x '+x.toFixed(2)+' a₀   /   ψ₊ '+plus.toFixed(3)+'   /   ψ₋ '+minus.toFixed(3)}
 }
}
