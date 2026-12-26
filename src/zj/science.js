export const ZJ={state(amount,u){
const T=100+900*u,theta=[200,400,800][amount],p=1/(1+Math.exp(theta/T)),cv=(theta/T)**2*p*(1-p)
return {u,T,theta,p,cv,a:T/1000,b:p*2,v:.8,read:'T '+T.toFixed(1)+' K   /   p '+p.toFixed(4)+'   /   C/k '+cv.toFixed(4)}
}}
