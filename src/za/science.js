export const ZA={state(amount,u){
const n=Math.round(4*u),E=[[3,6,9,11,12][n],n*(n+1),n+.5][amount],g=[[1,3,3,3,1][n],2*n+1,1][amount]
 return {u,type:amount,n,E,g,a:E/20,b:g/10,v:.8,read:'n '+n+'   /   E '+E+'   /   g '+g}
}}
