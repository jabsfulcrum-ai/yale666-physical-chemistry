// §7.2, Fig. 7.2.1. Ideal 1:1 electrolyte with two inert electrodes.
// q = Q/F in mol, with unit faradaic efficiency and no mixing or diffusion.
export const EB={
 state(amount,u){
  const q=4*u,t=[.75,.5,.25][amount],cat=6-(1-t)*q,mid=6,an=6-t*q
  return {u,q,t,an,mid,cat,a:cat/6,b:an/6,v:.8,read:[cat,mid,an].map(x=>x.toFixed(2)).join(' / ')+' mol'}
 }
}
