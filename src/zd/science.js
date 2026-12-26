export const ZD={state(amount,u){
const g=2**amount,T=100+900*u,q=1+g*Math.exp(-500/T),P=(q-1)/q
return {u,g,T,q,P,a:T/1000,b:P,v:.8,read:'T '+T.toFixed(1)+' K   /   q '+q.toFixed(3)+'   /   P '+P.toFixed(4)}
}}
