export const AC={
 state(i,x){
  const A=[Math.log(23.3/27.78)/.16,0,.8][i],f=Math.exp(A*(1-x)**2),y=x*f
  return {x,y,f,p:46.3*y,ideal:46.3*x}
 },
 osm(b){
  const u=.018*b,phi=1-.25*b/(1+b),ln=-u*phi
  return {u,phi,ln,a:Math.exp(ln),x:1/(1+u),g:b?phi*u/Math.log1p(u):1}
 },
 dilute(t,fixed){
  const b=.1*t,c=fixed?.2:.2*t,gamma=Math.exp(-b-2*c)
  return {b,c,gamma,a:gamma*b}
 },
 pressure:p=>.074*(p-100),
 henry:b=>{const g=Math.exp(-2*b);return {g,a:b*g,p:80*b*g}},
 gas(p){const q=.4*p,k=Math.exp(-p/1000);return {q,k,f:q*k,lambda:2*q*k/100}},
 scales(i){const r=[.05,.045,.001][i],ref=[80,100,4200][i],a=3.6/ref;return {r,ref,a,g:a/r,mu:Math.log(ref/100)+Math.log(a)}}
}
