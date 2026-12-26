export const UC={state(amount,u){
const r=[25,50,100][amount],t=10*u,D=1.380649e-23*298.15/(6*Math.PI*.001*r*1e-9)*1e12,rms=Math.sqrt(2*D*t)
 const ds=Math.sqrt(2*D*10/79),path=[[0,0]]
 for(let i=0;i<79;i++){
  const a=2*Math.PI*((Math.sin(701.7*i+5)*44863.10)%1)
  const d=ds*Math.sqrt(-2*Math.log(Math.abs((Math.sin(353.135*i+5)*103435.243)%1)))
  path.push([path[i][0]+d*Math.cos(a),path[i][1]+d*Math.sin(a)])
 }
 return {u,r,t,D,rms,path,a:u,b:rms/15,v:.8,read:'t '+t.toFixed(1)+' s   /   D '+D.toFixed(2)+' μm²/s   /   单轴 '+rms.toFixed(2)+' μm'}
}}
