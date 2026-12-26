export const UK={state(amount,u){
const V0=10,limit=2+2*amount,q=1+(limit-1)*u,V=q*V0
 return {u,V0,V,q,limit,a:V/60,b:q/6,v:.8,read:'干体积 10 cm³   /   V '+V.toFixed(1)+' cm³   /   V/V₀ '+q.toFixed(2)}
}}
