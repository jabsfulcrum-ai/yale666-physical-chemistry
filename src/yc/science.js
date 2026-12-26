export const YC={state(amount,u){
const K=[.01837,.009185,.03674][amount],p=100*u,theta=K*p/(1+K*p),Vm=41.84,V=Vm*theta,N=Math.round(80*theta)
 return {u,p,K,theta,Vm,V,N,a:p/100,b:theta,v:.8,read:'p '+p.toFixed(1)+' kPa   /   θ '+theta.toFixed(3)+'   /   Vᵃ '+V.toFixed(2)+' dm³/kg'}
}}
