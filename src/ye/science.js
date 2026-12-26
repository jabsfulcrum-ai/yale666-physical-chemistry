export const YE={state(amount,u){
const am=[.205,.220,.216][amount],n=.1,tight=n*6022*am,A=400*(1-u)+tight*u,L=A/10,area=A/(n*6022)
 return {u,am,n,L,A,area,tight,a:A/400,b:area/.7,v:.8,
 read:'L '+L.toFixed(2)+' cm   /   A '+A.toFixed(1)+' cm²   /   '+area.toFixed(3)+' nm²'}
}}
