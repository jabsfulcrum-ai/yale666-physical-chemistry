export const HJ=(()=>{
 // Unit basis: 1 mol. V0 p0 = RT/3. For finite steps only external pressure is shown.
 function state(amount,u){
  const x=1+2*u,p=amount===0?1:amount===1?(x<1.5?2:1):3/x
  const out=amount===0?(x-1)/3:amount===1?(x-1+Math.min(x-1,.5))/3:Math.log(x)
  return {u,v:x/3,a:p/3,b:out/1.2,read:out.toFixed(3)+' RT',data:[x,p,out]}
 }
 const comp=(p,g=1.4)=>{
  const T=8000/(4*8.314),z=p/50,t=T*z**(1-1/g),v=160*z**(-1/g),w=4*8.314*(t-T)/(g-1)
  return {T,t,v,w,h:w*g}
 }
 return {state,comp}
})()
