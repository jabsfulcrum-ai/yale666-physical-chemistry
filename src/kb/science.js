export const KB={state(amount,u){
const t=10*u,n=amount,k=.1,C=[1-u,Math.exp(-u),1/(1+u)],c=C[n],half=[5,10*Math.LN2,10][n]
 return {u,n,t,k,c,C,half,a:u,b:c,v:.8,read:'t '+t.toFixed(2)+' s   /   c '+c.toFixed(3)+' mol/L   /   半衰期 '+half.toFixed(2)+' s'}
}}
