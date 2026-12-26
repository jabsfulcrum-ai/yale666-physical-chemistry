export const MU={
 state(i,u){const a=2*(i-1),q=(1-i)*u;return {a,q,v:a+2*q,g:q*(a+q)}},
 G(x){return x*x+x}
}
