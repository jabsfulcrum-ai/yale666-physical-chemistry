export const MX=(()=>{
 const R=8.314,T=298.15,P=101.325
 const cell=(amount,u)=>{const t=250+200*u,s=amount*R/10,p=t*s;return {t,s,p,a:Math.PI*(1.23-1.46*p/500)}}
 function mercury(p){
  const v=14.82e-6,dp=(p-100)*1000,g=v*dp,s=-g*1.82e-4,u=s*T
  return {v,g,s,u,h:g+u}
 }
 const ammonia=(p=P,t=T)=>27/32*R*p/11350*(405.5/t)**3
 function path(log){
  const e=P*10**(-log),b=R*Math.log(P/e),d=ammonia(P)-ammonia(e)
  return {e,b,d,x:b+d,y:ammonia(e),z:-b}
 }
 function vd(v,a){
  const slope=R/(v-.04),p=T*slope-a/v**2
  return {slope,p,du:T*slope-p}
 }
 return {R,T,P,cell,mercury,ammonia,path,vd}
})()
