// §7.12. Compare the two cathodic threshold potentials at 25 °C.
// a(Zn2+) = 1, eta(Zn) = 0, hydrogen at 101.325 kPa. Ignore hydrolysis.
// At equality the threshold comparison cannot select a unique product.
export const EM={
 state(amount,u){
  const pH=5+amount,eta=.7*u,EZn=-.762
  const eq=-.05916*pH-.05916/2*Math.log10(101.325/100)
  const EH=eq-eta,gap=EH-EZn
  const winner=Math.abs(gap)<1e-12?'并列':gap>0?'H₂':'Zn'
  return {u,pH,eta,EH,EZn,gap,winner,crossing:(eq-EZn)/.7,a:EH+1.2,b:EZn+1.2,v:.8,
   read:'H₂ '+EH.toFixed(4)+' V   /   Zn −0.762 V   /   '+(winner==='并列'?'并列':winner+' 优先')}
 }
}
