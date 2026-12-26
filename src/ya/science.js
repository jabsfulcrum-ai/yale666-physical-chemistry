export const YA={state(amount,u){
const gamma=20+10*amount,l=50,x=50*u,F=2*gamma*l/1000,A=2*l*x/100,W=F*x
 return {u,gamma,l,x,F,A,W,a:F/4,b:W/200,v:.8,read:'x '+x.toFixed(1)+' mm   /   F '+F.toFixed(2)+' mN   /   W '+W.toFixed(1)+' μJ'}
}}
