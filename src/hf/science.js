export const HF=(()=>{
 const h=r=>-74.73*r/(r+1.789)
 const ratio=w=>98*(100-w)/(18*w)
 function state(amount,u){
  const r0=[2,4,8][amount],r=r0+8*u,q=h(r)-h(r0)
  return {u,v:u,a:r/16,b:-q/30,read:(-q).toFixed(2)+' kJ',data:[r,h(r),-q]}
 }
 return {state,h,ratio}
})()
