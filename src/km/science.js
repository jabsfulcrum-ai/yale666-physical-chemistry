export const KM={state(amount,u){
const drop=10*amount,T=300+300*u,factor=Math.exp(drop*1000/(8.314462618*T))
return {u,drop,T,factor,a:u,b:Math.log10(factor)/4,v:.8,read:'T '+T.toFixed(1)+' K   /   正 '+(80-drop)+'、逆 '+(100-drop)+' kJ/mol   /   倍率 '+factor.toFixed(2)}
}}
