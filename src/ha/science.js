export const HA=(()=>{const R=8.314462618
function state(amount,u){
 const p=[100,120,150][amount],T=300+150*u,V=R*T/p,v=V/(R*4.5),a=u,b=p/150,h=0,vals=[T.toFixed(1),p,V.toFixed(2)]
 return {u,v,a,b,h,read:vals.join(" / "),vals}
}
return {state,R}
})()
