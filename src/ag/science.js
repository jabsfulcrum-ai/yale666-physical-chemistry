export const AG=(()=>{
 const lift=(loss,u)=>{const out=10*u*(1-loss/100);return {out,h:.008*out,ang:.32*out,gen:10*u*loss/100/300}}
 function gas(t,rounded=true){
 const a=473.15,C=5*8.314,H=C*(t-a),ds=C*Math.log(t/a),s=rounded?+ds.toFixed(1):ds
 return {H,ds,s,s1:271.4,s2:271.4+s,G:H-(t*s+271.4*(t-a))}
 }
 return {lift,gas,ice:-5631+263.15*20.59,pressure:(v,t)=>v*8.314*t*Math.log(100/101.325)}
})()
