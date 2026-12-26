export const KK={state(amount,u){
const ks=[1,5,20][amount],d=10+490*u,km=1000/d,K=ks*km/(ks+km),ratio=km/(ks+km)
return {u,ks,d,km,K,ratio,a:d/500,b:K/20,v:.8,read:'δ '+d.toFixed(1)+' μm   /   cₛ/c '+ratio.toFixed(3)+'   /   K '+K.toFixed(3)+' μm/s'}
}}
