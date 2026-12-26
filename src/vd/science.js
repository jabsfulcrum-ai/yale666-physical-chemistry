export const VD=(()=>{
 // Gold / silicon, illustrative straight liquidus branches, textbook end labels.
 const E=.196,Te=364.6,Au=1064.2,Si=1441.1
 const liquidus=z=>Te+(z<E?(Au-Te)*(E-z)/E:(Si-Te)*(z-E)/(1-E))
 const salt=[[0,0],[6.52,-1.99],[17.10,-5.28],[28.97,-10.15],[34.47,-13.99],[39.75,-18.50],[41.22,0],[42.11,10],[43,20],[43.87,30],[44.8,40],[45.75,50],[46.64,60],[47.54,70],[48.47,80],[49.44,90],[50.42,100],[51.53,108.5]]
 function cool(z,u){
  const begin=liquidus(z),right=z>E,solid=+right,eut=right?(1-z)/(1-E):z/E
  const pure=z===0||z===1,eq=pure?begin:Te
  const a=(1600-begin),b=a+(begin-eq)*1.6,d=b+440*(pure?1:eut),time=u*(d+eq-150)
  let t,x=z,y=z,h=0,part=0
  if(time<a){t=1600-time}
  else if(time<b){
   part=1;t=begin-(time-a)/1.6
   x=right?E+(1-E)*(t-Te)/(Si-Te):E*(Au-t)/(Au-Te)
   y=solid;h=1-(z-y)/(x-y)
  }else if(time<d){
   part=2;t=eq;x=pure?z:E
   h=1-(pure?1:eut)*(d-time)/(d-b)
   y=h>1e-10?(z-(1-h)*x)/h:solid
  }else{t=eq-(time-d);h=1;part=3}
  h=Math.max(0,Math.min(1,h));y=Math.max(0,Math.min(1,y))
  return {u,z,t,h,x,y,begin,eut:pure?0:eut,part,a:t/1600,b:h,v:.9,read:t.toFixed(1)+' °C　固体 '+(h*100).toFixed(1)+'%'}
 }
 return {cool,E,Te,Au,Si,salt,liquidus,state:(m,u)=>cool([.15,E,.75][Math.round(m)],u)}
})()
