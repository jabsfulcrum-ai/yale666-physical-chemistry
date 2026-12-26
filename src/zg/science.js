export const ZG={state(amount,u){
const N=[4,8,12][amount],n=Math.round(N*u)
let omega=1;for(let i=1;i<=n;i++)omega=Math.round(omega*(N-i+1)/i)
const s=Math.log(omega)
return {N,n,u,omega,s,a:omega/1000,b:s/7,v:.8,read:'L '+n+'   /   R '+(N-n)+'   /   W '+omega+'   /   S/k '+s.toFixed(4)}
}}
