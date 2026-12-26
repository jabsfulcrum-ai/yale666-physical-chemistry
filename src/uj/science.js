export const UJ={state(amount,u){
const c=1,z=2**amount,c0=10*u,x=c0*c0/(z*c+2*c0),Pi=(z*c+c-2*c0+4*x)*8.314*298.15/1000
 return {u,c,z,c0,x,Pi,a:u,b:Pi/13,v:.8,read:'初始盐 '+c0.toFixed(2)+'   /   x '+x.toFixed(2)+' mol/m³   /   Π '+Pi.toFixed(2)+' kPa'}
}}
