export const YB={state(amount,u){
const r=[1,.5,2][amount],h=5+10*u,gamma=25.044,hydro=1600*9.807*h/1000,dp=2*gamma/r,pmax=hydro+dp
 return {u,r,h,gamma,hydro,dp,pmax,mode:amount,a:dp/110,b:pmax/350,v:.8,read:'h '+h.toFixed(1)+' mm   /   Δp '+dp.toFixed(2)+' Pa   /   最大表压 '+pmax.toFixed(2)+' Pa'}
}}
