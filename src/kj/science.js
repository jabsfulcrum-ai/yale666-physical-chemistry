export const KJ={state(amount,u){
const kr=[1,5,10][amount],ke=.5+19.5*u,p=kr/(ke+kr)
return {u,kr,ke,p,a:ke/20,b:p,v:.8,read:'kᵣ '+kr+'   /   kₑ '+ke.toFixed(2)+'   /   P '+(100*p).toFixed(2)+' %'}
}}
