export const ID=(()=>{
 const R=8.314
 function state(amount,u){
 const j=Math.round(amount)
 const t=203,V=1-.85*u,p=R*t/(V-(j===2?0:.0431))-(j===1?230.3/V**2:0),Z=p*V/(R*t)
return {u,v:V,t,p,x:0,h:0,a:p/17000,b:Z/1.5,V,Z,read:(p/1000).toFixed(3)+' MPa　Z '+Z.toFixed(3)}
 }
 return {state,R}
})()
