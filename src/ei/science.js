// §7.8, Eq. (7.8.1), z=1. a(out)/a(in), rounded slope at 25 °C.
// The indicated membrane contribution omits reference-electrode offsets.
export const EI={
 state(amount,u){
  const pH=2+8*u,inside=[1,4,7][amount],E=59.16*(inside-pH)
  return {u,pH,inside,E,a:u,b:.5+E/1200,v:.8,
   read:'pH '+pH.toFixed(2)+'   /   内液 '+inside+'   /   E膜 '+(E>0?'+':'')+E.toFixed(2)+' mV'}
 }
}
