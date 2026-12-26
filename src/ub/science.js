export const UB={state(amount,u){
const lambda=[450,550,650][amount],angle=180*u,I=(550/lambda)**4*(1+Math.cos(Math.PI*u)**2)
 return {u,lambda,angle,I,a:u,b:I/5,v:.8,read:'λ '+lambda+' nm   /   α '+angle.toFixed(1)+'°   /   相对强度 '+I.toFixed(3)}
}}
