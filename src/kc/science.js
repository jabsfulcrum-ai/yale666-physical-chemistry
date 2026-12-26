export const KC={state(amount,u){
const times=[0,8.02,12.18,17.30,24.55,33,42.50,55.08,68.05,90.05,119]
 const pressures=[84.25,79.90,77.88,75.63,72.89,70.36,67.90,65.35,63.27,60.43,57.69]
 const i=Math.round(10*u),n=amount,t=times[i],p=pressures[i],pA=2*p-84.25
 const obs=pressures.map(q=>[2*q-84.25,Math.log(2*q-84.25),1/(2*q-84.25)][n]),y=obs[i]
 const avg=v=>v.reduce((a,b)=>a+b,0)/v.length,tx=avg(times),ty=avg(obs)
 const xx=avg(times.map(x=>(x-tx)**2)),xy=avg(times.map((x,j)=>(x-tx)*(obs[j]-ty))),yy=avg(obs.map(y=>(y-ty)**2))
 const slope=xy/xx,intercept=ty-slope*tx,r2=xy*xy/(xx*yy),lo=Math.min(...obs),span=Math.max(...obs)-lo
 return {u,i,t,p,pA,y,n,r2,times,obs,slope,intercept,lo,span,a:t/120,b:pA/90,v:.8,
 read:'t '+t.toFixed(2)+' min   /   pA '+pA.toFixed(2)+' kPa   /   R² '+r2.toFixed(5)}
}}
