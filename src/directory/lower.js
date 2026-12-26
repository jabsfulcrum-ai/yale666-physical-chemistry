function lowerPlate(n) {
  const w='#efece3',o='#ff501e',s='#858682',b='#111214';
  let g='';
  const fix=x=>Math.round(x*100)/100;
  function path(d,c=w,t=2,f='none',attr=''){g+='<path d="'+d+'" stroke="'+c+'" stroke-width="'+t+'" fill="'+f+'" '+attr+'/>'}
  const line=(x,y,X,Y,c=w,t=2,dashed=false)=>path('M'+[x,y]+' L'+[X,Y],c,t,'none',dashed?'stroke-dasharray="4 5"':'');
  function circ(x,y,r,c=w,t=2,f=b){g+='<circle cx="'+fix(x)+'" cy="'+fix(y)+'" r="'+r+'" stroke="'+c+'" stroke-width="'+t+'" fill="'+f+'"/>'}
  function txt(x,y,a,c=w,size=16){g+='<text x="'+x+'" y="'+y+'" fill="'+c+'" stroke="none" text-anchor="middle" font-family="Georgia, serif" font-size="'+size+'" font-style="italic">'+a+'</text>'}
  function arrow(x,y,X,Y,c=w,t=1.8){
    line(x,y,X,Y,c,t);
    const a=Math.atan2(Y-y,X-x);
    path('M'+[X,Y]+'l'+[-8*Math.cos(a-.43),-8*Math.sin(a-.43)]+'L'+[X-8*Math.cos(a+.43),Y-8*Math.sin(a+.43)]+'Z',c,1,c);
  }
  if(n===7){
    // Two half cells with an electrolyte bridge and a voltmeter.
    path('M101 121V84H299V121',w,2.4);
    circ(200,84,24,o,2.4);txt(200,92,'V',w,23);
    for(let i=0;i<2;i++){
      const x=i?285:115,j=i?299:101;
      path('M'+(x-58)+' 152h5v113q0 14 13 14h80q13 0 13-14V152h5');
      path('M'+(x-49)+' 184v80q0 11 10 11h78q10 0 10-11v-80Z','none',0,i?'#ff501e20':'#efece312');
      line(x-49,184,x+49,184,i?o:w,1.7);
      for(let k=0;k<4;k++)line(x-52,197+k*17,x-45,197+k*17,s,1.4);
      const c=i?o:w;
      path('M'+(j-10)+' 118h20v128h-20Z',c,2,i?'#692b18':'#373835');
      for(let k=0;k<10;k++)line(j-7,145+k*10,j+7,138+k*10,c,1.1);
      txt(j+(i?26:-26),137,i?'Cu':'Zn',c,17);
      txt(j,71,i?'+':'−',c,21);
      for(let k=0;k<5;k++){
        const cx=x+(i?-1:1)*[17,34,12,30,-5][k],cy=[220,232,247,258,263][k];
        circ(cx,cy,4.5,k%2?s:c,1.5,b);
      }
    }
    const bridge='M140 207V156C140 109 260 109 260 156V207';
    path(bridge,w,16);path(bridge,b,12);path(bridge,o,4,'none','stroke-dasharray="1 7"');
  } else if(n===8){
    // Stationary states in the same one-dimensional infinite well.
    const a=84,L=232;
    path('M55 54H84V284H316V54H345',w,2.7);
    for(let i=0;i<17;i++)for(const x of [68,316])line(x,75+i*12,x+16,59+i*12,s,1.1);
    for(let k=1;k<=3;k++){
      const y=280-k*k*22,h=25,c=k===2?o:w;
      line(a,y,a+L,y,s,1.3,true);
      for(let j=0;j<k;j++){
        const x=a+j*L/k,l=L/k;
        let d='M'+[x,y];
        for(let i=1;i<=36;i++)d+='L'+[fix(x+l*i/36),fix(y-h*Math.sin((j+i/36)*Math.PI))];
        path(d,c,k===2?3.3:2.3,c+(k===2?'33':'12'));
      }
      for(let j=0;j<=k;j++)circ(a+j*L/k,y,3,c,1.8,b);
      txt(342,y+5,'ψ'+['','₁','₂','₃'][k],c,18);
    }
    txt(84,306,'0',s);txt(316,306,'L',w);
  } else if(n===9){
    // Decreasing populations on evenly spaced energy levels, Ni proportional to exp(-Ei/kT).
    arrow(75,285,75,63);txt(59,73,'E');
    [16,11,7,5,3,2].forEach((count,k)=>{
      const y=270-37*k;
      line(69,y,81,y,w,1.8);
      line(98,y,341,y,s,1.35);
      for(let j=0;j<count;j++)circ(108+j*14.8,y-9,5.2,k<2?o:w,1.5,k===0?o:k===1?'#83321a':'#252628');
    });
    path('M104 290H337M104 286v8M337 286v8',s,1.4);
    txt(223,306,'N',w,15);
  } else if(n===10){
    // Spherical cap, radius 147, centre (200,301), contact plane at y=228.
    const r=147,dx=Math.sqrt(r*r-73*73),x=200-dx;
    path('M'+[x,228]+'A147 147 0 0 1 '+[200+dx,228],w,2.8,'#efece30d');
    path('M107 201Q130 171 184 166',s,1.3);
    line(45,228,355,228,w,2.6);
    for(let j=0;j<23;j++)line(49+13*j,244,62+13*j,231,s,1.4);
    line(x,228,x+78,228-78*dx/73,o,2,true);
    const angle=Math.atan2(dx,73);
    path('M'+[x+49,228]+' A49 49 0 0 0 '+[x+49*Math.cos(angle),228-49*Math.sin(angle)],o,3);
    txt(134,198,'θ',o,21);
    line(200,100,200,262,s,1.3,true);
    arrow(200,154,272,154,o,2.6);arrow(200,154,128,154,o,2.6);
    txt(199,128,'γ',o,23);
    circ(x,228,4,o,1.5,o);circ(400-x,228,4,o,1.5,o);
    circ(200,154,3.5,w,1.3,b);
  } else if(n===11){
    // Exothermic reaction, lower activation barrier for the alternative pathway.
    path('M69 62V281H345',w,1.8);
    arrow(69,98,69,58);arrow(329,281,348,281);
    txt(51,69,'E',w,18);txt(337,302,'ξ',w,18);
    line(85,191,211,191,s,1.3,true);
    line(109,75,206,75,s,1.3,true);
    line(185,246,329,246,s,1.3,true);
    arrow(122,190,122,77,w,1.6);
    txt(101,137,'Eₐ',w,18);
    path('M85 191H113C160 191 151 75 204 75C258 75 245 246 303 246H328',w,2.35);
    path('M85 191H113C156 191 164 143 204 143C251 143 247 246 303 246H328',o,3.2);
    line(204,75,204,143,s,1.3,true);
    for(const [x,y,c] of [[204,75,w],[204,143,o],[92,191,o],[321,246,o]])circ(x,y,4,c,2);
  } else if(n===12){
    // Aqueous micelle, hydrated heads at the outside and hydrocarbon tails directed inward.
    for(let k=0;k<32;k++){
      g+='<g transform="translate(200 175) rotate('+k*11.25+')">';
      path('M0 -100l-6 9 10 8-8 8 7 8-6 7 5 7-4 6 3 7',w,2.1);
      circ(0,-108,8.2,o,2,k%4===0?o:'#592615');
      g+='<g transform="rotate('+(-k*11.25)+' 0 -108)">';
      line(-3.4,-108,3.4,-108,k%4===0?'#18191a':'#fff8ee',1.4);
      g+='</g>';
      if(k%2===0){
        g+='<g transform="rotate('+(-k*11.25)+' 14 -126)">';
        line(11,-126,17,-126,s,1.6);line(14,-129,14,-123,s,1.6);
        g+='</g>';
      }
      g+='</g>';
    }
  }
  return '<g stroke-linejoin="round" stroke-linecap="round">'+g+'</g>';
}
