export const UF={state(amount,u){
const gamma=[40.6,31.05,7.2][amount],r=5-4*u,A=3/r,G=gamma*A
 return {u,gamma,r,A,G,a:A/3,b:G/125,v:.8,read:'r '+r.toFixed(2)+' μm   /   A '+A.toFixed(2)+' m²   /   γA '+G.toFixed(2)+' mJ'}
}}
