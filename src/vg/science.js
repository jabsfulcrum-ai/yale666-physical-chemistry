export const VG=(()=>{
 // Teaching family of nonintersecting tie lines. r = B / (A+B), c = C by mass.
 const mix=(r,c)=>[(1-c)*(1-r),(1-c)*r,c]
 function edge(s,shrink=1){
  const c=.40*shrink*(1-s*s),left=.32-.28*s*shrink,right=.32+.64*s*shrink
  return {left,right,low:mix(left,c*(1-.30*s)),high:mix(right,c*(1+.30*s))}
 }
 function split(r,c){
  const z=mix(r,c),end=(r-.32)/(r>=.32?.64:-.28)
  const e=edge(end),exit=r>=.32?e.high[2]:e.low[2]
  const single={z,low:z,high:z,h:0,two:false,r,c,exit}
  if(c>=exit-1e-12||end>=1)return single
  const trial=s=>{
   const {low,high,left,right}=edge(s)
   const f=(right-r)/(right-left)
   const h=f*(1-high[2])/(f*(1-high[2])+(1-f)*(1-low[2]))
   return {h,low,high,s,cc:h*low[2]+(1-h)*high[2]}
  }
  let a=end,b=1
  for(let j=0;j<52;j++){const t=(a+b)/2;if(trial(t).cc>c)a=t;else b=t}
  return {...single,...trial((a+b)/2),two:true}
 }
 function state(amount,u){
  const d=split([.60,.32,.18][amount],u*.5)
  return {...d,u,a:d.c,b:d.h,v:.9,read:'醋酸 '+(100*d.c).toFixed(2)+'%　'+(d.two?'下层 '+(100*d.h).toFixed(2)+'%':'单液相')}
 }
 return {state,edge,split,mix}
})()
