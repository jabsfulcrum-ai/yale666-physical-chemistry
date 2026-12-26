// Table 5.7.1, per mole of NH3. p is in MPa. Interpolation is illustrative.
export const RG={
 pressures:[1.01,3.04,5.07,10.13,30.4,50.67,101.13],
 temps:[450,475,500],
 table:[[.992,.978,.965,.929,.757,.512,.285],[.993,.982,.970,.941,.765,.538,.334],[.994,.985,.978,.953,.773,.578,.387]],
 factor(p,row=2){
  const P=this.pressures,f=this.table[row]
  if(p<=P[0])return f[0]
  for(let j=1;j<P.length;j++)if(p<=P[j])return f[j-1]+(p-P[j-1])/(P[j]-P[j-1])*(f[j]-f[j-1])
  return f.at(-1)
 },
 estimate(){return .94/(Math.sqrt(1.08)*1.09**1.5)},
 solve(p=30.4,phi=.773){
  const kp=.00375/phi,alpha=1-1/Math.sqrt(1+Math.sqrt(27)/4*kp*(p/.1))
  return {p,phi,kp,alpha,y:alpha/(2-alpha)}
 },
 state(amount,u){
  const p=amount===2?30.4:1.01+29.39*u,f=this.factor(p)
  const phi=amount===2?1+u*(f-1):amount===1?1:f
  return {u,...this.solve(p,phi),ideal:this.solve(p,1).y,real:this.solve(p,f).y}
 }
}
