export const PR=(()=>{
 function state(amount,u){
  const x=.8-.6*u,dy=.18*x
  const cores=Array.from({length:4},(_,i)=>{
   const gap=.08*((i>=2)*Math.min(1,amount)+(Math.floor(i/2)+i%2)*Math.max(0,amount-1))
   return {y:.8+dy-(i+.5)*.545*x-gap,h:1.09*x}
  })
  return {u,x,dy,cores,ice:100*x,water:100*(1-x),blocks:2**amount,P:2,F:0}
 }
 function count(S,P,R=0,H=0,N=2){
  const C=S-R-H
  return {S,P,R,H,N,C,F:C-P+N,vars:P*(S-1)+N,links:S*(P-1)}
 }
 const iodide=(y,x=1)=>[x,x-2*y,y,y]
 const ammonia=(z,r=3)=>[1-z,r-3*z,1+2*z]
 return {state,count,ammonia,iodide}
})()
