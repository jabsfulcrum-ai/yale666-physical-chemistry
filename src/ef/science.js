// §7.5. A is common negative; the high end C of the slide wire is positive.
// The three values and 0.017 V/cm are illustrative, not a temperature table.
export const EF={
 state(amount,u){
  const E=[1.0186,1.10,.85][amount],U=1.70*u
  const delta=Math.abs(E-U)<1e-14?0:E-U
  return {u,E,U,delta,selected:amount,a:u,b:.5+delta/2.5,v:.8,
   read:'AB '+(100*u).toFixed(3)+' cm   /   U '+U.toFixed(4)+' V   /   '+(delta===0?'G = 0':delta>0?'G ＞ 0':'G ＜ 0')}
 }
}
