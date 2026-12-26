// Ideal binary at fixed pressure. Synthetic saturation curves, never material property data.
export const VB=(()=>{
 const alpha=2.25
 const vapor=x=>alpha*x/(1+(alpha-1)*x)
 const liquid=y=>y/(alpha-(alpha-1)*y)
 const bubble=x=>100-30*Math.log1p((alpha-1)*x)/Math.log(alpha)
 const dew=y=>bubble(liquid(y))
 const azeo=(x,kind=1)=>x+kind*1.25*x*(1-x)*(.6-x)
 // Positive root of the material balance, rationalized to include either one-phase limit.
 function split(z,beta){
  const d=alpha-1,h=1+d*(beta-z)
  const x=2*z/(h+Math.sqrt(h*h+4*d*z*(1-beta))),y=vapor(x)
  return {z,beta,x,y,t:bubble(x)}
 }
 function state(amount,u){
  const z=(Math.round(amount)+1)/4,beta=.1+.8*u
  const f=split(z,beta),{x,y}=f
  return {...f,a:x,b:y,u,v:.9,read:'β '+beta.toFixed(3)+'　x '+x.toFixed(3)+'　y '+y.toFixed(3)}
 }
 function stages(z,first=.5,again=.5){
  const f=split(z,first),ll=[f],gg=[f]
  for(let j=1;j<3;j++){
   ll.push(split(ll[j-1].x,again))
   gg.push(split(gg[j-1].y,again))
  }
  return {ll,gg}
 }
 return {alpha,vapor,liquid,bubble,dew,azeo,split,state,stages}
})()
