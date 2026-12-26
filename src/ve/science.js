// A toluene, B benzene. Pressures kPa, temperatures °C. Ideal liquid and vapour.
export const VE={
 A:74.17,B:180.1,P:101.325,
 bubble(x,A=this.A,B=this.B){return A+(B-A)*x},
 dew(y,A=this.A,B=this.B){return 1/((1-y)/A+y/B)},
 // Two anchors per species, interpolate ln p* against reciprocal absolute T.
 sat(t){
  return [110.63,80.09].map((tb,i)=>this.P*Math.exp(Math.log((i?this.B:this.A)/this.P)*((tb-t)*373.15)/((tb-100)*(t+273.15))))
 },
 pair(p,A=this.A,B=this.B){
  const x=(p-A)/(B-A),y=B*x/p
  return {x,y}
 },
 point(z,p,A=this.A,B=this.B){
  const pb=this.bubble(z,A,B),pd=this.dew(z,A,B)
  const {x,y}=this.pair(p,A,B)
  const q=p>=pb-1e-9?0:p<=pd+1e-9?1:(z-x)/(y-x)
  return {p,z,pb,pd,x:q===0?z:p<pd-1e-9?null:x,y:q===1?z:p>pb+1e-9?null:y,q,region:p>pb+1e-9?'液相':p<pd-1e-9?'气相':!q?'泡点':q===1?'露点':'气液共存'}
 },
 state(amount,u){
  const z=[.3,.5,.7][amount],b=this.bubble(z),d=this.dew(z)
  const p=u<.15?b+8*(1-u/.15):u>.85?d-8*(u-.85)/.15:b-(b-d)*(u-.15)/.7
  const m=this.point(z,p)
  return {...m,u,liq:.86*(1-m.q),vap:168*m.q/p}
 },
 atT(z,t){return {...this.point(z,this.P,...this.sat(t)),t}},
 temp(z,vapour=false){
  let a=80.09,b=110.63
  for(let i=0;i<45;i++){
   const t=(a+b)/2,s=this.sat(t)
   if((vapour?this.dew(z,...s):this.bubble(z,...s))<this.P)a=t
   else b=t
  }
  return (a+b)/2
 }
}
