// Absolute pressures in kPa for water, Pa for Hg, MPa for the applied pressure.
export const CP=(()=>{
 const R=8.314,H=40668,P=101.325,T=373.15
 const vap=t=>P*Math.exp(H/R*(1/T-1/t)),boil=p=>1/(1/T-R/H*Math.log(p/P))
 const angle=p=>Math.PI*(1.23-1.46*p/110)
 function cell(amount,u){const t=353.15+20*u,p=vap(t);return {p,t,a:angle(p),b:angle(amount),tb:boil(amount)}}
 const vi=18.015/.9168,vl=18.015/.9998,dv=vl-vi
 const ice=p=>273.15*Math.exp(dv*(p-.1)/6008)
 const vm=200.59/13.352,mercury=m=>36.4*Math.exp(vm*(m-36.4e-6)/(R*T))
 const drop=r=>Math.exp(2*.072*18e-6/(r*1e-9*R*298.15))
 return {R,H,P,T,vap,boil,cell,vi,vl,dv,ice,vm,mercury,drop}
})()
