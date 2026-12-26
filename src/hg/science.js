export const HG=(()=>{
 function state(amount,u){
  const k=[1,.5,2][amount],extent=u/k
  return {u,v:u,a:extent/2,b:u,read:extent.toFixed(3)+' mol',data:[u,extent,2*u]}
 }
 const delta=(nu,T)=>nu*8.314*T/1000
 return {state,delta}
})()
