// §7.11. Illustrative diffusion-limited Zn2+ reduction. The bulk activity
// is fixed. Only concentration overpotential is included. E and eta in V.
export const EL={
 state(amount,u){
  const J=9*u,lim=[10,15,25][amount],f=1-J/lim
  const eta=J===0?0:-.05916/2*Math.log10(f),E=-.762-eta
  return {u,J,lim,f,E,eta,a:u,b:(E+.795)/.035,v:.8,
   read:'J '+J.toFixed(2)+' mA/cm²   /   E '+E.toFixed(4)+' V   /   η '+(1000*eta).toFixed(2)+' mV'}
 }
}
