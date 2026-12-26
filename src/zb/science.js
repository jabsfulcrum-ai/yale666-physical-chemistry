export const ZB={state(amount,u){
const list=[[[1,1,1]],[[0,0,3],[0,3,0],[3,0,0]],[[0,1,2],[0,2,1],[1,0,2],[1,2,0],[2,0,1],[2,1,0]]][amount],W=list.length,j=Math.min(W-1,Math.floor(u*W)),v=list[j]
return {u,v:.8,levels:v,W,j,a:j/5,b:W/6,read:'ABC '+v.join('  ')+'   /   '+(j+1)+' of '+W+'   /   U = 4.5 hν'}
}}
