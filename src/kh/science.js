export const KH={state(amount,u){
const rA=.2,rB=.2,d=rA+rB,offset=[0,.3,.5][amount],sigma=Math.PI*d*d,hit=offset<d
 const end=hit?-Math.sqrt(d*d-offset*offset):2,x=-2+(end+2)*u
 return {u,rA,rB,d,offset,sigma,hit,x,a:(x+2)/4,b:offset/.6,v:.8,
 read:'x '+x.toFixed(3)+' nm   /   b '+offset.toFixed(1)+' nm   /   '+(hit?(u===1?'刚好接触':'将相撞'):'错开')}
}}
