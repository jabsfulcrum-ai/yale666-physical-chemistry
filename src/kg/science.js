export const KG={state(amount,u){
const g=Math.round(5*u),m=amount,N=[1,2**g,g<3?1:0][m]
 return {u,g,N,m,a:g/5,b:N/32,v:.8,read:'第 '+g+' 代   /   当前传递者 '+N+'   /   '+['单链传递','二分支','第 3 代起终止'][m]}
}}
