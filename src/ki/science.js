export const KI={state(amount,u){
const G=60+10*amount,T=280+120*u,k=1.380649e-23*T/6.62607015e-34*Math.exp(-1000*G/(8.314462618*T)),lg=Math.log10(k)
return {u,G,T,k,lg,a:u,b:(lg+3)/10,v:.8,read:'T '+T.toFixed(1)+' K   /   ΔG‡ '+G+' kJ/mol   /   k '+k.toExponential(3)+' s⁻¹'}
}}
