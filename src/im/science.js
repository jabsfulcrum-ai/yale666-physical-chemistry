export const IM={
 R:8.314462618,T:300,
 state(i,x){const [A,B]=[[40,80],[60,60],[80,40]][i],a=A*(1-x),b=B*x,p=a+b;return {A,B,a,b,p,x,y:b/p}},
 mu(x){return x>0?this.R*this.T*Math.log(x):null},
 correction(p){return .1*(p-100)},
 mix(x,m=1){const h=t=>t===0?0:t*Math.log(t),L=m*(h(x)+h(1-x)),s=-this.R*L,g=-this.T*s;return {L,s,g}},
 contrast(x){return [40*(1-x)*Math.exp(.52*x*x),80*x*Math.exp(.52*(1-x)**2)]}
}
