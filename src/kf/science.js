export const KF={state(amount,u){
const k1=1,k2=[20,5,1][amount],t=4*u,A=Math.exp(-t)
 const B=k2===1?t*A:(A-Math.exp(-k2*t))/(k2-1),Bss=A/k2
 return {u,t,k1,k2,A,B,Bss,a:B,b:Bss,v:.8,read:'t '+t.toFixed(2)+' s   /   B '+B.toFixed(4)+'   /   稳态估计 '+Bss.toFixed(4)+' mol/L'}
}}
