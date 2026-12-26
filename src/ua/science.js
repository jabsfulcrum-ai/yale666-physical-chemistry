export const UA={state(amount,u){
const j=Math.round(4*u),q=2**amount,res=(1+q)**(-j),left=100*res
 return {u,j,q,res,left,a:j/4,b:res,v:.8,read:'第 '+j+' 轮   /   外水 '+q+' 倍   /   剩余 '+left.toFixed(2)+'%'}
}}
