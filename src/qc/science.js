// Fig. 8.3.1 only: an undamped classical oscillator. k=4 N/m, A=0.1 m.
export const QC={
 state(amount,u){
  const m=[1,2,4][amount],period=Math.PI*Math.sqrt(m),time=u*period
  const x=u===0||u===.5||u===1?0:.1*Math.sin(2*Math.PI*u)
  const U=Math.min(.02,2*x*x),T=.02-U
  const velocity=u===.25||u===.75?0:.2/Math.sqrt(m)*Math.cos(2*Math.PI*u)
  return {u,m,x,U,T,period,time,velocity,a:U/.02,b:T/.02,v:.8,
   read:'x '+(x*100).toFixed(2)+' cm   /   U '+(1000*U).toFixed(2)+' mJ   /   T '+(1000*T).toFixed(2)+' mJ'}
 }
}
