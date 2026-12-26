import layout from '../model/thermal-layout.json'

export function adjust(k,f){
 const {motion,z}=f
 if(k==='hd'){
  delete motion.piston
  motion.moveXTemp=3.2*z.a
 }else if(k==='he'){
  delete motion.piston
  // The mass of ice fixes the thickness. Its top is free to move.
  motion.moveYWater=f.fill+1.2
 }else if(k==='hh'){
  motion.moveYHeat=.911*z.b
 }else if(k==='hj'){
  motion.moveYLoad=1.44*z.a
 }
 return f
}

export function tracer(k,i,t,f,pt){
 const X=layout[k].axis
 const a=i*2.39996323, v=((i+.51)*.61803398875)%1
 if(k==='hd'){
  // Both end plates are fixed. Temperature changes the oscillation rate.
  const u=t*Math.sqrt(1+80*f.z.a/300)
  const b=a+.72*Math.sin(i*3.7+u*1.23)
  return [X+1.66*Math.sin(i*7.39+u*1.81),-.23+.85*Math.sqrt(v)*Math.cos(b),.85*Math.sqrt(v)*Math.sin(b),2,1]
 }
 if(k==='he'){
  const y=-1.2+.05+(f.fill+1.10)*(.5+.49*Math.sin(i*7.39+t*.96))
  return [1.75*Math.sin(a+t*.39),y,.775*Math.sin(i*4.13+t*.42),2,.95]
 }
 if(k==='hh'){
  // Keep the stirred bath outside the bomb and clear of the impeller and RTD.
  const r=.87+.67*v,b=.45+(Math.PI-.9)*(.5+.5*Math.sin(a+t*.41))+(i%2?Math.PI:0)
  return [X+r*Math.cos(b),-.28+.84*Math.sin(i*7.39+t*1.12),r*Math.sin(b),2,1]
 }
 return pt
}
