export const HD=(()=>{const R=8.314462618
function state(amount,u){
 const Q=900*u,d=Q/([1.5,2.5,3][amount]*R),v=1,a=d/80,b=u,h=0,vals=[(300+d).toFixed(1),Q.toFixed(1),d.toFixed(1)]
 return {u,v,a,b,h,read:vals.join(" / "),vals}
}
return {state,R}
})()
