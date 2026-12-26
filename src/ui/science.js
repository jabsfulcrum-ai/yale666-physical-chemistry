export const UI={state(amount,u){
const eff=[.7,.95,.99][amount],M=100*u,caught=M*eff,out=M-caught
 return {u,eff,M,caught,out,a:caught/100,b:out/100,v:.8,read:'输入 '+M.toFixed(1)+' mg   /   捕集 '+caught.toFixed(2)+'   /   排出 '+out.toFixed(2)+' mg'}
}}
