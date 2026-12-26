export const UH={state(amount,u){
const d=[5,10,20][amount],t=300*u,speed=(d*1e-6)**2*1320*9.807/(18*.001)*1000,h=speed*t
 return {u,d,t,speed,h,a:u,b:h/100,v:.8,read:'t '+t.toFixed(1)+' s   /   速度 '+speed.toFixed(4)+' mm/s   /   h '+h.toFixed(2)+' mm'}
}}
