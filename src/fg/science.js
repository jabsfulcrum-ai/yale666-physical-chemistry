export const FG={
 rt:8.314462618*300,
 state(i,u){const k=[-.0008,0,.0005][i],p=400*u,a=Math.exp(k*p);return {v:p,p,k,a,f:p*a,z:1+k*p,dm:this.rt*k*p}},
 match(){let a=100,b=200;for(let n=0;n<54;n++){const m=(a+b)/2;if(this.state(0,m/400).f<100)a=m;else b=m}return (a+b)/2},
 // Values estimated at selected nodes of Fig. 4.4.2, not property data.
 tables:[
 [[5,1,1.18,1.42,1.69,2.04,2.45,2.96],[6,1,1.16,1.35,1.59,1.86,2.19,2.59],[8,1,1.13,1.26,1.43,1.61,1.83,2.09],[12,1,1.09,1.18,1.29,1.40,1.53,1.67]],
 [[1.2,1,.67,.60,.54,.53,.54,.56,.59,.64,.69],[1.4,1,.84,.76,.72,.70,.71,.74,.79,.85,.93],[2,1,.95,.92,.92,.93,.96,1.01,1.06,1.12,1.20],[3.5,1,1.02,1.05,1.09,1.13,1.17,1.22,1.27,1.33,1.40]]
 ],
 read(g,i,p){const t=this.tables[g][i],q=p/(g?2:10),l=Math.min(t.length-3,Math.floor(q));return t[l+1]+(q-l)*(t[l+2]-t[l+1])}
}
