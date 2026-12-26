export const ZH={state(amount,u){
const T=20+980*u,theta=[150,300,600][amount],x=theta/T,r=Math.exp(-x),Cv=3*8.31446261815324*x*x*r/(1-r)**2
return {T,u,theta,x,Cv,a:T/1000,b:Cv/25,v:.8,read:'T '+T.toFixed(1)+' K   /   Cᵥ '+Cv.toFixed(4)+' J/(mol K)'}
}}
