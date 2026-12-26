// 1 mmol exchangeable lithium for counting only. This fraction is not
// the lithium stoichiometry of the oxide or a battery capacity estimate.
export const EJ={
 state(amount,u){
  const f=[u,1-u,.5-.5*Math.cos(2*Math.PI*u)][amount]
  const dq=96.485*(f-(amount===1?1:0))
  return {u,f,dq,a:1-f,b:f,v:.8,
   read:'右侧 '+(100*f).toFixed(1)+'%   /   Δq '+(dq>0?'+':'')+dq.toFixed(3)+' C'}
 }
}
