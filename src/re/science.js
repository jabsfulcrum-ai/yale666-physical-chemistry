// One mole, A ⇌ B, nB = ξ, ideal mixing at 300 K. G is measured relative to the minimum.
export const RE={
 state(i,u){
  const x=.05+.90*u,q=[.5,.3,.7][i],RT=8.314*300/1000
  const muA=RT*Math.log((1-x)/(1-q)),muB=RT*Math.log(x/q)
  const g=Math.max(0,(1-x)*muA+x*muB),slope=Math.abs(x-q)<1e-12?0:muB-muA
  return {x,q,g,slope,a:-slope,muA,muB}
 },
 at(i,x){return this.state(i,(x-.05)/.90)}
}
