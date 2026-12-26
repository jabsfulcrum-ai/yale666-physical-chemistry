export const UG={state(amount,u){
const N=3*amount,h=100*u
 return {u,N,h,a:u,b:N/6,v:.8,read:'上升 '+h.toFixed(1)+' mm   /   携带 '+N+' 粒'}
}}
