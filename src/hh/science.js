export const HH=(()=>{
 const ethanol=gas=>2*(-393.51)+3*(gas?-241.82:-285.83)+277.69
 const rt=8.314*298.15/1000
 const ammonia=T=>-46.11+(-26.55*(T-298.15)+.02337*(T*T-298.15**2)/2-.000002081*(T**3-298.15**3)/3)/1000
 const rise=T=>552.576*(T-298.15)+.177533*(T*T-298.15**2)/2-.000034093*(T**3-298.15**3)/3
 function state(amount,u){
  const n=(amount+1)*u,h=ethanol(false)*n/1000,q=h+rt*n/1000
  return {u,v:u,a:n/3,b:-q/4.2,read:(-q).toFixed(3)+' kJ',data:[n,h,-q]}
 }
 return {state,ethanol,rt,ammonia,rise}
})()
