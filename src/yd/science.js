export const YD={state(amount,u){
const gamma=[30,50,70][amount],theta=30+120*u,rad=theta*Math.PI/180,cos=Math.cos(rad)
 const Wi=gamma*cos,Wa=gamma+Wi,S=Wi-gamma
 const R=.79*Math.cbrt(2/((1-cos)**2*(2+cos)))
 return {u,gamma,theta,rad,cos,Wa,Wi,S,R,a:theta/180,b:(70+Wi)/140,v:.8,
 read:'θ '+theta.toFixed(1)+'°   /   浸湿功 '+Wi.toFixed(1)+'   /   S '+S.toFixed(1)+' mJ/m²'}
}}
