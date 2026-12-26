export const RH={
 state(i,u){const x=.02*u,k=[930,0,40][i],a=91.3*(1-x),b=k*x;return {x,k,a,b,p:a+b}},
 ethanol(w){const n=w/46.069;return n/(n+(1-w)/18.015)},
 gases:['H₂','N₂','O₂','CO','CO₂','CH₄','C₂H₂','C₂H₄','C₂H₆'],
 table:[[7.2,8.68,4.40,5.79,.166,4.18,.135,1.16,3.07],[.367,.239,null,.163,.114,.0569,null,null,null]],
 gas(s,i,p){let k=this.table[s][i];return k==null?null:p*1e-6/k},
 curve(x){return [60*(1-x)*Math.exp(.45*x*x),90*x*Math.exp(.45*(1-x)**2)]},
 fromB(b){return .018015*b/(1+.018015*b)},
 fromC(c,rho){return .018015*c/(rho+(.018015-.046069)*c)}
}
