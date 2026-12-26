export const ZI={state(amount,u){
const g=2**amount,T=200+800*u,K=g*Math.exp(-5000/(8.31446261815324*T)),y=K/(1+K)
return {u,T,g,K,y,a:K/2.5,b:y,v:.8,read:'T '+T.toFixed(1)+' K   /   K '+K.toFixed(4)+'   /   B '+(y*100).toFixed(2)+'%'}
}}
