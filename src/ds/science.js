export const DS={
 rt:2494.2,
 state(i,u,m=1){
  const K=[2,1,.5][i],y=u/(1+m*K),x=K*y
  return {K,x,y,p:u*100,ratio:u?x/y:null}
 },
 correction:p=>.05*(p-100),
 iodine:[[.00032,.02745],[.000503,.0429],[.000763,.0654],[.00115,.101],[.00134,.1196]],
 assoc(b){const d=10*b*b;return {a:2*b,d,total:b+2*d}}
}
