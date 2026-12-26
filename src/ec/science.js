export const EC=(()=>{
 const R=8.314,ln=Math.log
 function gas(P,u=1){
  const Cp=7*R,Cv=5*R,T=400*(2.5+P/200)/3.5,V0=2*R*400/200,V=2*R*T/P
  const a=Cp*ln(T/400),b=2*R*ln(200/P)
  return {P,T,V,V0,a,b,s:a+b,tv:Cv*ln(T/400)+2*R*ln(V/V0),pv:Cp*ln(V/V0)+Cv*ln(P/200),rev:400*(P/200)**(2/7),W:-P*(V-V0),v:V0+(V-V0)*u}
 }
 function ice(d){
  const T=273.15-d,a=75.3*ln(273.15/T),b=-6008/273.15,c=37.6*ln(T/273.15),q=-6008+37.7*d
  return {T,a,b,c,q,s:a+b+c,env:-q/T,sum:a+b+c-q/T}
 }
 function mix(h){
  const t=273.15+17.5*h/22.5,a=2*R*(2.5*ln(t/273.15)+ln(7/2)),b=5*R*(3.5*ln(t/(273.15+h))+ln(7/5))
  return {t,a,b,s:a+b,w:R*(3*(t-273.15)+12.5*(t-273.15-h))}
 }
 function cool(t){const q=87.3*(300-t),s=87.3*ln(300/t);return {q,s,env:-q/300,sum:s-q/300}}
 return {gas,ice,mix,cool,R}
})()
