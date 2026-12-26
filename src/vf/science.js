export const VF=(()=>{
 // Schematic Sb-Bi branches parameterized by normalized undercooling.
 const liquid=x=>630-360*x/(1.45-.45*x)
 const solid=x=>630-360*4*x/(1+3*x)
 function cool(z,u){
  const begin=liquid(z),finish=solid(z)
  const a=735-begin,b=a+(begin-finish)*1.9,time=u*(b+finish-200)
  const t=time<a?735-time:time<b?begin-(time-a)/1.9:finish-(time-b)
  const s=Math.max(0,Math.min(1,(630-t)/360))
  const l=1.45*s/(1+.45*s),r=s/(4-3*s)
  const part=time<a?0:time<b?1:2
  const x=part===1?l:z,y=part===1?r:z
  const h=part===0?0:part===2?1:Math.max(0,Math.min(1,(x-z)/(x-y)))
  return {u,z,t,x,y,h,begin,finish,part,a:t/800,b:h,v:.9,read:t.toFixed(1)+' °C　固体 '+(h*100).toFixed(1)+'%'}
 }
 function partial(z){
  const a=.15,b=.78,e=.41
  return {a,b,e,z,liquid:Math.max(0,Math.min((z-a)/(e-a),(b-z)/(b-e))),beta:Math.max(0,Math.min(1,(z-a)/(b-a)))}
 }
 return {liquid,solid,partial,cool,state:(m,u)=>cool([.30,.5,.7][Math.round(m)],u)}
})()
