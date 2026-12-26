// L is the width divided by the reference width. Energy is measured in
// ground-state energy units of that same reference well.
export const QB={
 state(amount,u){
  const n=amount+1,L=1+u,E=n*n/(L*L),gap=(2*n+1)/(L*L)
  return {u,n,L,E,gap,a:E/9,b:gap/7,v:.8,
   read:'n = '+n+'   /   L '+L.toFixed(2)+'   /   E '+E.toFixed(3)+'   /   ΔE '+gap.toFixed(3)}
 }
}
