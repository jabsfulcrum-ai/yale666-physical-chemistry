export const KA={state(amount,u){
const t=10*u,r=.08,nu=[-1,-3,2][amount],rate=Math.abs(nu)*r,cN=1-r*t,cH=3*cN,cA=2*r*t
 return {u,t,cN,cH,cA,r,nu,rate,a:rate/.3,b:r/.1,v:.8,read:'t '+t.toFixed(1)+' s   /   组分 '+rate.toFixed(2)+'   /   反应 '+r.toFixed(2)+' mmol/(L·s)'}
}}
