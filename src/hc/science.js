export const HC=(()=>{const R=8.314462618
function state(amount,u){
 const T=300+60*u,p=amount?100:T/3,Q=amount===2?0:(amount?2.5:1.5)*R*60*u,v=(amount?T:300)/360,a=u,b=p/120,h=0,vals=[T.toFixed(1),p.toFixed(1),Q.toFixed(1)]
 return {u,v,a,b,h,read:vals.join(" / "),vals}
}
return {state,R}
})()
