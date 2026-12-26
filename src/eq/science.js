// A(g) ⇌ B(g), 300 K, p=100 kPa. The scan proceeds in log(Jp), not time.
export const EQ={
 rt:8.314462618*300/1000,
 state(amount,u){
  const k=[1,.5,2][amount],j=4**(2*u-1),pA=100/(1+j),pB=j*pA
  const ln=Math.log(j/k),eq=.5+Math.log(k)/Math.log(16)
  return {u,j,k,pA,pB,ln,g:this.rt*ln,g0:-this.rt*Math.log(k),eq}
 },
 reforming(steam,hydrogen){
  // CH4, H2O, CO, H2 amounts in mol. Fixed total pressure, p = p°.
  const n=2+steam+hydrogen
  return hydrogen**3/(steam*n**2)
 },
 constants(k,d,T,p,N){
  // kPa, mol, dm³ and c°=1 mol/dm³. d is the signed sum of gaseous coefficients.
  return {kp:k*100**d,kc:k*(100/(8.314462618*T))**d,ky:k*(100/p)**d,kn:k*(100*N/p)**d}
 }
}
