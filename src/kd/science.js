export const KD={state(amount,u){
const T=300+100*u,dE=[5,10,0][amount],ratio=Math.exp(1000*dE/(8.314*T))
 return {u,T,dE,ratio,a:u,b:ratio/60,v:.8,read:'T '+T.toFixed(1)+' K   /   ΔE '+dE+' kJ/mol   /   k₂/k₁ '+ratio.toFixed(3)}
}}
