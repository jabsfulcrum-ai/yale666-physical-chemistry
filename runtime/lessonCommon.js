const pluck=field=>Object.fromEntries(Object.entries(rigs).map(([k,mod])=>[k,mod[field]]))
export const layout=pluck('layout'),keys=pluck('key'),stops=pluck('stops')
export function sample(k,science,t,S){
 const e=(a,b)=>ease(t,a,b),m=S?S.amount:e(6,7)+e(12,14)-2*e(22,24)
 const u=S?S.phase:e(1,3)-e(4,6)+e(7,9)-e(10,12)+e(15,17)-e(20,22)
 const z=science.state(Math.round(m),u)
 const motion={wheel:-1.5*Math.PI*u,selector:(1-m)*Math.PI/2,...rigs[k].motion(z,u,m,t)}
 return {z,u,m,top:0,fill:0,motion}
}
export function tracer(k,i,t,f){return rigs[k].tracer(i,f.z,t,f)}
