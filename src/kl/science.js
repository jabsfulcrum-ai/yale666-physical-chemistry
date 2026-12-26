export const KL={state(amount,u){
const phi=[.2,1,2][amount],A=3*u,frac=1-10**(-A),rate=100*phi*frac
return {u,phi,A,frac,rate,a:u,b:rate/200,v:.8,read:'A '+A.toFixed(3)+'   /   吸收 '+(100*frac).toFixed(2)+'%   /   速率 '+rate.toFixed(2)+' μmol/s'}
}}
