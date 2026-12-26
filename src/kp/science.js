export const KP={state(amount,u){
const center=[30,90,150][amount],angle=180*u,intensity=Math.exp(-.5*((angle-center)/20)**2)
return {u,center,angle,intensity,a:u,b:intensity,v:.8,read:'峰位 '+center+'°   /   探测角 '+angle.toFixed(1)+'°   /   相对强度 '+intensity.toFixed(4)}
}}
