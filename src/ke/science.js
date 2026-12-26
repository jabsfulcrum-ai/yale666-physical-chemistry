export const KE={state(amount,u){
const t=4*u,k1=amount===0?6:1,k2=amount===1?6:1,A=Math.exp(-k1*t)
 const B=k1===k2?t*A:k1*(A-Math.exp(-k2*t))/(k2-k1),C=1-A-B,tmax=k1===k2?1:Math.log(k2/k1)/(k2-k1)
 return {u,t,k1,k2,A,B,C,tmax,a:u,b:B,v:.8,read:'t '+t.toFixed(2)+' s   /   B '+B.toFixed(3)+' mol/L   /   峰时 '+tmax.toFixed(3)+' s'}
}}
