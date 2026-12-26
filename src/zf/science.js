export const ZF={state(amount,u){
const theta=[300,600,1200][amount],T=100+900*u,r=Math.exp(-theta/T),mean=r/(1-r),E=8.31446261815324*theta*mean/1000
return {T,u,r,theta,mean,E,a:T/1000,b:E/8,v:.8,read:'T '+T.toFixed(0)+' K   /   n '+mean.toFixed(4)+'   /   U '+E.toFixed(4)+' kJ/mol'}
}}
