export const ZE={state(amount,u){
const theta=[2699,798,307][amount],T=200+400*u,r=Math.exp(-theta/T),q0=1/(1-r),q=q0*Math.sqrt(r)
return {T,u,theta,q0,q,a:q/2.6,b:q0/2.6,v:.8,read:'T '+T.toFixed(1)+' K   /   q '+q.toFixed(4)+'   /   q0 '+q0.toFixed(4)}
}}
