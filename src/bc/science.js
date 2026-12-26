// Pressures in kPa, V in dm³, amounts in mol. dimer dissociation at 298.15 K.
export const BC={
 state(amount,u){
  const p=100-50*u,k=.1456,alpha=Math.sqrt(k/(k+4*p/100)),y=2*alpha/(1+alpha)
  const n=[1,.75,.5][amount]*(1+alpha),v=n*8.314462618*298.15/p
  return {u,p,k,alpha,y,n,v,pNO2:p*y}
 },
 partial(p,k=.1456){return 2*k*(p/100)/(Math.sqrt(k*k+4*k*p/100)+k)},
 carbon(alpha,p=101.325){return alpha**2/(1-alpha**2)*p/100},
 steam(p,k=2.51){return Math.sqrt(k/(k+p/100))},
 vessel(add,p=102.5,k=3.874){
  const b=add+100*k,delta=Math.sqrt(b*b+400*p*k),a=200*k/(delta+b)
  return {a,other:-(b+delta)/(2*p),A:p*(1-a),Y:add+p*a,Z:p*a}
 }
}
