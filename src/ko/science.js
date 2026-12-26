export const KO={state(amount,u){
const pb=[.1,1,5][amount],pa=10*u,D=1+pa+pb,ta=pa/D,tb=pb/D,rate=ta*tb
return {u,pa,pb,ta,tb,rate,a:u,b:4*rate,v:.8,read:'A '+pa.toFixed(2)+'   /   B '+pb+' bar   /   覆盖率乘积 '+rate.toFixed(4)}
}}
