export const VC=(()=>{
 // Fractions are dimensionless. Teaching parabola, not a fit to the water-phenol system.
 function layers(z,t){
  const r=.3*Math.sqrt(Math.max(0,(65-t)/40)),lo=.4-r,hi=.4+r
  const two=z>lo+1e-12&&z<hi-1e-12
  return {t,z,lo,hi,two,x:two?lo:z,y:two?hi:z,h:two?(z-lo)/(hi-lo):0,
   cloud:65-40*((z-.4)/.3)**2}
 }
 function state(amount,u){
  const t=25+50*u,c=layers([.55,.4,.25][amount],t)
  return {...c,u,a:t/100,b:c.y-c.x,v:.9,read:t.toFixed(2)+' °C　'+(c.two?'Δw = '+(100*(c.y-c.x)).toFixed(2)+'%':'单液相')}
 }
 // Dimensionless fractions throughout a closed heating path at the three-phase temperature.
 function boil(z,u,l=.08,g=.56,r=.70){
  const end=Math.min((z-l)/(g-l),(r-z)/(r-g))
  const vap=u*end
  const water=(r-z-(r-g)*vap)/(r-l),organic=1-water-vap
  const clean=v=>Math.abs(v)<1e-12?0:v
  return {water:clean(water),organic:clean(organic),vap:clean(vap),end:clean(end)}
 }
 // Simplified VLE geometry, ordinate in °C, abscissa in mass fractions of n-butanol.
 function vl(t,right=false){
  const s=Math.max(0,Math.min(1,(t-92)/(right?26:8)))
  return right?{l:.7+.30*Math.sqrt(s),g:.56+.44*s}:{l:.08*(1-Math.sqrt(s)),g:.56*(1-s)}
 }
 function path(z,t){
  const right=z>.56,dew=right?92+26*(z-.56)/.44:92+8*(.56-z)/.56
  const {l,g}=vl(t,right),f=t>=dew-1e-10?1:(z-l)/(g-l)
  return {l,g,f,dew,right}
 }
 return {state,layers,boil,vl,path}
})()
