export const GP={
 rt:8.314462618*300,
 mu(p,y=1){if(!(p>0&&y>0&&y<=1))throw RangeError('positive pressure and mole fraction required');return this.rt*Math.log(p*y/100)},
 state(i,u){const y=[1,.5,.25][i],p=100+300*u;return {v:p,y,p,b:p*y,h:100/p,m:this.mu(p,y)}},
 area(p,d,lo=0){return d*(p-lo)}
}
