// One initial mole of CH4; quantities in mol, L, K and kPa.
export const SH={
 methane(p,m=0){
  // (4P+K)α² + Kmα − K(1+m) = 0. Use the positive root.
  const k=.421,b=k*m,c=k*(1+m)
  return 2*c/(Math.sqrt(b*b+4*(4*p/100+k)*c)+b)
 },
 state(amount,u){
  const inert=amount?u:0,ref=101.325,a=this.methane(ref)
  let p=amount===0?ref*(1-u/2):ref
  const alpha=amount===2?a:this.methane(p,inert),n=1+alpha+inert
  if(amount===2)p=ref*n/(1+a)
  return {u,p,alpha,inert,n,v:n*8.314462618*773.15/p,pH2:p*2*alpha/n,pCH4:p*(1-alpha)/n}
 },
 ratios:[1/3,.5,1,2,3,4,5,6],
 table:[.067,.097,.160,.213,.223,.218,.207,.194],
 ammonia(r){
  // N₂ + 3H₂ ⇌ 2NH₃, initial N₂ = 1 mol. The quotient is increasing in ξ.
  let lo=0,hi=Math.min(1,r/3)
  for(let i=0;i<58;i++){
   const x=(lo+hi)/2,n=1+r-2*x
   if(4*x*x*n*n<1.406e-5*304**2*(1-x)*(r-3*x)**3)lo=x
   else hi=x
  }
  const x=(lo+hi)/2,n=1+r-2*x
  return {x,n,y:2*x/n,N:(1-x)/n,H:(r-3*x)/n,alphaH:3*x/r}
 }
}
