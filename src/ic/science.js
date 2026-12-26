export const IC=(()=>{
 const R=8.314
 function state(amount,u){
 const j=Math.round(amount)
 const tr=.9+.1*j,t=tr*304.2,V=3-2.42*u
const L=.603401903178,G=2.3488423762,pr=!j&&V>=L&&V<=G?.64699835187:8*tr/(3*V-1)-3/(V*V)
const p=pr*7375,y=j?0:Math.max(0,Math.min(1,(G-V)/(G-L))),h=y*L/Math.max(L,V)
return {u,v:V/3,t,p,x:y,h,a:p/25000,b:t/350,V,pr,y,l:y,read:t.toFixed(1)+' K　'+(p/1000).toFixed(3)+' MPa　Vᵣ '+V.toFixed(2)}
 }
 return {state,R}
})()
