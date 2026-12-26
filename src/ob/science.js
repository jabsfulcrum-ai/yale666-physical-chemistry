// Ideal electric calibration. Vessel and contents equilibrate; no loss or work other than electric input.
export const OB=(()=>{
 function state(m,u){
  const E=600*u,C=[100,200,300][m],dT=E/C
  return {E,C,dT,u,v:.9,a:u,b:dT/6,h:dT/6,read:E.toFixed(1)+' J　升温 '+dT.toFixed(3)+' K'}
 }
 return {state}
})()
