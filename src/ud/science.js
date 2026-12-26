export const UD={state(amount,u){
const t=200*u,speed=[3,-3,0][amount],x=speed*t/1000
 return {u,t,speed,x,a:u,b:(x+.6)/1.2,v:.8,read:'t '+t.toFixed(0)+' s   /   右界面 '+x.toFixed(3)+' mm   /   速度 '+speed+' μm/s'}
}}
