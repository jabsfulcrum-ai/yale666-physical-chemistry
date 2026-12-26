export const ZC={state(amount,u){
const N=[10,20,100][amount],M=Math.round(N*u)
const prob=k=>{let p=2**(-N);for(let j=1;j<=k;j++)p*= (N+1-j)/j;return p}
const P=prob(M),B=prob(N/2)
return {N,M,P,B,u,prob,a:M/N,b:P/B,v:.8,read:'M '+M+' / '+N+'   •   P '+P.toExponential(3)+'   •   P/B '+(P/B).toFixed(4)}
}}
