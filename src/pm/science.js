// Volumes in cm³. B = water, C = ethanol. Classroom model, not a fit to measured composition curves.
export const PM=(()=>{
 const b=18.09,c=58.35,K=4.08
 function dose(mode,u){
  const left=mode?b/2:50,right=mode?c/2:50,end=mode?37.2:97
  return {left:left*(1-u),right:right*(1-u),v:end*u,ref:(left+right)*u,end,initial:left+right}
 }
 function mix(x,k=K){
  const ideal=(1-x)*b+x*c,v=ideal-k*x*(1-x),s=c-b+k*(2*x-1)
  return {ideal,v,s,B:b-k*x*x,C:c-k*(1-x)**2,db:-2*k*x,dc:2*k*(1-x)}
 }
 function add(a){const x=1/(1+a),m=mix(x);return {...m,x,total:m.v*(1+a)}}
 return {b,c,K,mix,add,dose}
})()
