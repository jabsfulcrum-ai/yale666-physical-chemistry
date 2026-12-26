// All temperatures in K, C in J/K, q positive from A to B. u parametrizes heat, not time.
export const EN=(()=>{
 const C=100,R=8.31446261815324
 function pair(h,c,u){
  const max=C*(h-c)/2,q=u*max,A=h-q/C,B=c+q/C
  const a=C*Math.log1p(-q/(C*h)),b=C*Math.log1p(q/(C*c))
  const total=C*Math.log1p((q/C)*((h-c)-q/C)/(h*c))
  return {q,max,A,B,a,b,total,slope:1/B-1/A}
 }
 function engine(eta){
  const out=6*eta,release=out-600
  return {out,release,sum:(eta-50)/50}
 }
 function bank(loss){const Q=[600,180,loss?-480:-420],T=[600,450,300]
  const sum=i=>+Q.slice(0,i).reduce((s,x,j)=>s+x/T[j],0).toFixed(6)
  return {Q,T,sum,out:Q.reduce((a,b)=>a+b)}
 }
 function vacuum(r){const delta=R*Math.log(r);return {delta,heat:300*delta}}
 // s parametrizes fixed-entropy curves. S(s)-S(0) = 0.78 R s.
 function ideal(s,T){const v=10*Math.exp(.78*s)*(390/T)**1.5;return [v,R*T/v]}
 const branch=(s,top)=>320+158*s+(top?100:-70)*Math.sin(Math.PI*s)
 return {C,R,pair,engine,bank,vacuum,ideal,branch}
})()
