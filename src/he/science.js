export const HE=(()=>{const R=8.314462618
function state(amount,u){
 const h=(80-15*amount-40*u)/100,a=u,b=h,v=(1+.09*h)/1.072,vals=[(u*13.34).toFixed(2),(100*h).toFixed(1),(100-100*h).toFixed(1)]
 return {u,v,a,b,h,read:vals.join(" / "),vals}
}
return {state,R}
})()
