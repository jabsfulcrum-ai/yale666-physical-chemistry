// Illustrative one-mole ideal binary liquid B ⇌ C at 298.15 K.
// p in MPa and volumes in cm³/mol give work in J/mol. K° = 1.
export const LQ={
 solve(p=100,dv=-20){
  const I=dv*(p-.1)/(8.314462618*298.15),factor=Math.exp(I),kx=Math.exp(-I),x=kx/(1+kx)
  return {p,dv,I,factor,kx,x,v:100+dv*x}
 },
 state(amount,u){return {u,...this.solve(.1+99.9*u,[-20,0,20][amount])}}
}
