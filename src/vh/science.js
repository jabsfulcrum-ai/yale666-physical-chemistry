// Pressures in kPa, molar thermodynamic functions in J, absolute temperatures in K.
export const VH={
 state(amount,u){
  const T=900+300*u,ext=[101.325,50,150][amount],k=this.lime(T)
  return {u,T,k,p:100*k,ext,threshold:this.cross(ext)}
 },
 lime(T){return Math.exp(-130400/(8.314*298.15)+178320/8.314*(1/298.15-1/T))},
 cross(ext){return 178320/((178320-130400)/298.15-8.314*Math.log(ext/100))},
 zinc(T){
  const h=163470-10.3*(T-298.15),s=58.8-10.3*Math.log(T/298.15),g=h-T*s
  return {h,s,g,k:Math.exp(-g/(8.314*T))}
 },
 ratio(T1,T2,h){return Math.exp((1/T1-1/T2)*h/8.314)},
 poly(i,T){
  const [a,b,c]=[[10,.02,.00003],[10,.02,0],[10,0,0]][i],R=8.314
  const F=t=>a*t+b*t*t/2+c*t**3/3,h0=20000-F(300)
  const f=t=>-h0/(R*t)+a/R*Math.log(t)+b*t/(2*R)+c*t*t/(6*R),I=-f(300)
  return {h0,h:h0+F(T),I,l:f(T)+I,g:-R*T*(f(T)+I)}
 }
}
