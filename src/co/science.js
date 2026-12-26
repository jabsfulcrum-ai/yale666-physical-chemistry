// SI except for the gauge (kPa) and explicitly labelled mass inputs (mg).
export const CO={
 state(i,u){
  const c=i+1,pi=c*8.314*298.15/1000,p=pi*Math.max(0,2*u-1),h=(pi*Math.min(1,2*u)-p)/9.81
  return {c,pi,p,h,x:.5-h/2,y:.5+h/2}
 },
 // Constant transition enthalpy model. Choose H so the slope at b=0 agrees with the tabulated water constant.
 shift(b,boil=false){
  const t=boil?373.15:273.15,k=boil?.513:1.86,H=8.314*t*t*.018/k,s=boil?1:-1
  const linear=k*b,T=t/(1-s*linear/t),delta=s*(T-t)
  return {t,k,H,s,T,linear,delta}
 },
 freeze:[['水',1.86],['醋酸',3.63],['苯',5.07],['萘',7.45],['环己烷',20.8],['樟脑',37.8]],
 boil:[['水',.513],['甲醇',.86],['乙醇',1.23],['乙醚',2.20],['丙酮',1.80],['苯',2.64],['氯仿',3.80],['四氯化碳',5.26]],
 molar:mg=>5.07*(mg/1000)/(.2048*25),
 sucrose(kPa=252){
  const c=kPa*1000/(8.314*303.15),b=c/1000
  return {c,b,f:1.86*b,v:.513*b}
 }
}
