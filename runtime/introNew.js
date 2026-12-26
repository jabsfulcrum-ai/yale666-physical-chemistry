// Only the readout mechanisms move. In particular changing a pressure unit
// never moves a wall, creates gas or recolours an existing tracer.
export function adjust(k,f){
 if(k==='oa')f.motion.moveYfraction=2.54*f.z.x
 if(k==='ob')f.motion.moveYrise=2.4*f.z.h
 if(k==='oc')f.motion.moveXunits=.78*f.m
 return f
}
export function tracer(k,i,T,f,p){
 const a=i*2.399963+.24*Math.sin(T*1.15+i*2.7),d=(i*.41421356237+.015)%1
 if(k==='oa'){
  const r=1.151*Math.sqrt(d)
  return [-1.94+r*Math.cos(a),.23+r*Math.sin(a),.23+.244*Math.sin(i*1.113+T),p[3],1]
 }
 if(k==='ob'){
  const r=.86*Math.sqrt(d)
  return [1.85+r*Math.cos(a),.07+1.12*Math.sin(i*1.77923+.72*T),r*Math.sin(a),p[3],1]
 }
 const latitude=Math.asin(2*d-1),r=1.248*Math.cbrt(.51+.477*Math.sin(T*1.87+3.14*i+i*.21))
 return [2.05+r*Math.cos(latitude)*Math.cos(a),.26+r*Math.sin(latitude),r*Math.cos(latitude)*Math.sin(a),p[3],p[4]]
}
