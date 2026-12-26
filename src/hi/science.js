export const HI=(()=>{
 const sol=[-74.77,17.28,-37],solid=[-92.31,-436.50,-408.6]
 function state(amount,u){
  const q=sol[amount]*u
  return {u,v:u,a:u,b:(q+80)/100,read:q.toFixed(2)+' kJ',data:[u,sol[amount],q]}
 }
 return {state,sol,solid}
})()
