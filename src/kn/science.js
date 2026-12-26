export const KN={state(amount,u){
const Km=[1,3,6][amount],S=12*u,vmax=100,rate=vmax*S/(Km+S)
return {u,Km,S,vmax,rate,a:u,b:rate/vmax,v:.8,read:'Kₘ '+Km+'   /   [S] '+S.toFixed(2)+' mmol/L   /   v '+rate.toFixed(2)+' μmol/min'}
}}
