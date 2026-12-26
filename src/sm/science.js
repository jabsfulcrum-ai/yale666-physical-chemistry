// Pressure coordinates in kPa, with p° = 100 kPa. Trial paths are not kinetics.
export const SM={
 trial(x,y){
  const hi=x-y,h2=y/2
  return {x,y,nh3:x,hi,h2,i2:h2,p:2*x,q1:x*hi/10000,q2:hi>0?h2/hi:null}
 },
 solve(k1=.22086,k2=.13694){
  const factor=1+2*k2,x=100*Math.sqrt(k1*factor)
  return this.trial(x,x*(2*k2/factor))
 },
 state(amount,u){
  const {x,y}=this.solve()
  const a=amount===0?x*u:amount===1?x:y+(x-y)*u
  return {u,...this.trial(u===1?x:a,amount===2?y:y*u)}
 }
}
