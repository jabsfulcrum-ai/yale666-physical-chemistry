// Absorption in a polar rigid-rotor / harmonic-oscillator teaching model.
export const QG={
 state(amount,u){
  const J=1+Math.round(7*u),B=10,nu0=3000,dJ=amount===1?-1:1,dv=amount?1:0,J2=J+dJ
  const wn=nu0*dv+B*(J2*(J2+1)-J*(J+1))
  return {u,J,J2,B,nu0,wn,dJ,dv,a:(J-1)/7,b:dv?(wn-2800)/400:wn/200,v:.8,
   read:['纯转动','P 支','R 支'][amount]+'   /   J '+J+' → '+J2+'   /   '+wn+' cm⁻¹'}
 }
}
