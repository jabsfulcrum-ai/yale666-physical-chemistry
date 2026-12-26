export const UE={state(amount,u){
const cc=[49.5,.7,.093][amount],c=2*cc*u,ratio=2*u,threshold=c>=cc,power=49.5/cc
 return {u,c,cc,ratio,threshold,power,a:u,b:power/550,v:.8,read:'c '+c.toFixed(3)+' mol/m³   /   相对能力 '+power.toFixed(1)+'   /   '+(threshold?'达到阈值':'低于阈值')}
}}
