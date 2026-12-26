export const XE=(()=>{
 // Schematic peritectic. All material fractions refer to conserved A and B units.
 const L=.45,C=.65,E=.20
 const temp=x=>x<E?65-200*x:x<L?25+120*(x-E):55+40*(x-L)/.55
 function cool(z,u){
  const left=z<C,begin=temp(z),amount=Math.min((1-z)/(1-C),(z-L)/(C-L))
  const pre=(1-z)/(1-L),end=left?pre-amount*(1-C)/(1-L):0
  let t,x=z,y=z,h=0,part=0
  if(u<.18)t=100-(100-begin)*u/.18
  else if(u<.4){
   t=begin-(begin-55)*(u-.18)/.22;x=L+(t-55)*.55/40;y=1;h=(z-x)/(1-x);part=1
  }else if(u<.65){
   t=55;x=L;h=1-pre+(pre-end)*(u-.4)/.25;y=(z-(1-h)*x)/h;part=2
  }else if(!left){t=55*(1-u)/.35;h=1;part=5}
  else if(u<.81){
   t=55-30*(u-.65)/.16;x=E+(t-25)/120;y=C;h=(z-x)/(C-x);part=3
  }else if(u<.91){
   t=25;x=E;h=1-(C-z)/(C-E)*(.91-u)/.1;y=(z-(1-h)*x)/h;part=4
  }else{t=25*(1-u)/.09;h=1;part=5}
  h=Math.max(0,Math.min(1,h));y=Math.max(0,Math.min(1,y))
  return {u,z,t,h,x,y,begin,amount,part,a:t/100,b:h,v:.9,read:t.toFixed(1)+' °C　固体 '+(h*100).toFixed(1)+'%'}
 }
 const stable=x=>x<.21?40.89-25.89*x/.21:x<=.5?31-16*((x-.5)/.29)**2:x<=.93?31-42*((x-.5)/.43)**2:-11+5*(x-.93)/.07
 return {temp,cool,L,C,E,stable,state:(m,u)=>cool([.55,.65,.8][Math.round(m)],u)}
})()
