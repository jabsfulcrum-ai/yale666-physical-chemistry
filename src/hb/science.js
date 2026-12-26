export const HB=(()=>{const R=8.314462618
function state(amount,u){
 const Q=600*(1+amount)*u,T=300+Q/(2.5*R),v=T/(300+1800/(2.5*R)),a=Q/1800,b=a,h=0,vals=[Q,.4*Q,.6*Q].map(x=>x.toFixed(1))
 return {u,v,a,b,h,read:vals.join(" / "),vals}
}
return {state,R}
})()
