function upperPlate(n) {
  const W='#efece3', G='#858682', O='#ff501e', B='#101112';
  const a=[];
  const path=(d,c=W,w=2,f='none',attr='')=>a.push('<path d="'+d+'" stroke="'+c+'" stroke-width="'+w+'" fill="'+f+'" '+attr+'/>');
  const ring=(x,y,r,c=W,w=2,f='none',attr='')=>a.push('<circle cx="'+x+'" cy="'+y+'" r="'+r+'" stroke="'+c+'" stroke-width="'+w+'" fill="'+f+'" '+attr+'/>');
  const t=(x,y,s,c=W,z=19)=>a.push('<text x="'+x+'" y="'+y+'" font-size="'+z+'" font-family="Georgia,Times New Roman,serif" font-style="italic" fill="'+c+'" stroke="none" text-anchor="middle">'+s+'</text>');
  const dash='stroke-dasharray="4 5"';
  const arrow=(x,y,X,Y,c=W,w=2.2,l=10)=>{
    const an=Math.atan2(Y-y,X-x),u=Math.cos(an)*l,v=Math.sin(an)*l;
    path('M'+x+' '+y+'L'+X+' '+Y,c,w);
    path('M'+X+' '+Y+'l'+(-u-v*.42)+' '+(-v+u*.42)+'l'+(v*.84)+' '+(-u*.84)+'Z',c,1,c);
  };
  const bead=(x,y,r,c=W)=>{
    ring(x,y,r,c,2.2,B);
    path('M'+(x-r*.68)+' '+(y-r*.15)+'a'+r*.73+' '+r*.73+' 0 0 1 '+r*.64+' '+(-r*.55),c,1.5);
  };
  const axes=(v,h)=>{
    arrow(78,269,78,56);arrow(78,269,334,269);
    for(let j=1;j<=9;j++)path('M'+(78+j*25)+' 269v6M72 '+(269-j*21)+'h6',G,1.25);
    t(59,71,v);t(328,294,h);
  };
  switch(Number(n)){
    case 0: { // Bent H2O geometry
      const q=52.25*Math.PI/180,x=145*Math.sin(q),y=145*Math.cos(q);
      path('M200 50V292M47 117H353',G,1.2,'none',dash);
      for(const k of [-1,1]){
        const cx=200+k*x,cy=117+y;
        path('M200 117L'+cx+' '+cy,G,10);
        path('M200 117L'+cx+' '+cy,W,4);
        bead(cx,cy,31);t(cx,cy+8,'H',W,24);
        path('M'+cx+' '+(cy+35)+'V278',G,1.2,'none',dash);
      }
      ring(200,117,57,O,1.35,'none',dash);bead(200,117,48,O);t(200,126,'O',O,30);
      path('M'+(200-x*.57)+' '+(117+y*.57)+'A82.65 82.65 0 0 0 '+(200+x*.57)+' '+(117+y*.57),O,2.6);
      t(200,231,'104.5°',W,20);
      path('M'+(200-x)+' 269H'+(200+x),G,1.3);
      for(const px of [200-x,200+x])path('M'+(px-5)+' 274l10 -10',W,2);
      break;
    }
    case 1: { // Ideal-gas isotherms pV = const.
      axes('p','V');
      for(let j=1;j<4;j++)path('M'+(78+j*60)+' 70V269M78 '+(269-j*50)+'H318',G,.7,'none',dash);
      for(const [k,c] of [[4200,G],[8100,W],[13400,O]]){
        let d='';
        for(let x=k/195;x<=238;x+=1.2)d+=(d?'L':'M')+(78+x)+' '+(269-k/x);
        path(d,c,c===O?3.4:2.1);
        ring(213,269-k/135,4,c,1.8,B);
      }
      t(256,93,'pV = nRT',W,22);
      arrow(270,171,285,143,O,2.2,8);
      t(298,151,'T',O,18);
      break;
    }
    case 2: { // Heat input, expansion work output
      path('M96 90V243H304V90H293V232H107V90Z',W,2,B);
      for(let j=0;j<12;j++)path('M96 '+(102+j*11)+'l11 -11M293 '+(102+j*11)+'l11 -11',G,1);
      path('M109 181H291',G,1.4,'none',dash);
      path('M189 117V67H211V117M109 117H291V141H109Z',W,2,B);
      path('M110 123H290M110 135H290M195 69V115',G,1.4);
      for(const [x,y] of [[126,160],[153,208],[179,165],[206,193],[219,155],[255,170],[276,210],[126,195],[185,216],[243,217],[267,149]])ring(x,y,3.3,O,1,O);
      arrow(248,110,248,51,O,3.2);t(270,73,'W',O,22);
      for(let i=-1;i<=1;i++)arrow(200+i*35,292,200+i*35,250,O,2.7);
      t(259,284,'Q',O,22);
      path('M80 141H61V181H80',G,1.4);t(63,167,'',G);
      break;
    }
    case 3: { // Heat engine
      path('M88 54H280V92H88Z',O,2.3,B);
      path('M88 258H280V296H88Z',W,2.3,B);
      for(let i=0;i<8;i++)for(const x of [96,226])path('M'+(x+6*i)+' 61l-4 23',O,1.2);
      for(let i=0;i<8;i++)for(const x of [96,226])path('M'+(x+6*i)+' 266l-4 23',G,1.2);
      t(184,81,'T₁',O,23);t(184,285,'T₂',W,23);
      ring(184,175,43,W,2.2,B);ring(184,175,36,G,1.1);
      path('M166 181a19 19 0 1 1 28 10',O,2.6);
      path('M201 181l-9 11 14 -1',O,1.2,O);
      arrow(184,95,184,126,O,4,11);arrow(184,224,184,253,W,2.4,9);
      arrow(234,175,321,175,O,3.2,11);
      t(213,118,'Q₁',O);t(213,245,'Q₂');t(281,157,'W',O,23);t(92,181,'T₁ > T₂',W,18);
      break;
    }
    case 4: { // Binary mixture
      path('M148 54H252V68H239V123L330 260Q347 289 311 289H89Q53 289 70 260L161 123V68H148Z',W,2.2,B);
      path('M161 68H239M169 76V125L87 250M232 76V125L310 241',G,1.25);
      path('M129 184Q150 177 174 184T221 184T271 184L320 262Q331 281 306 281H94Q69 281 80 262Z',O,1.6,'#ff501e','fill-opacity=".10"');
      for(let row=0;row<3;row++)for(let i=0;i<5+row;i++){
        const x=200+(i-2-row*.5)*31,y=204+row*28+(i%2?3:-2);
        if((i+row*2)%3===0)ring(x,y,7,O,1.7,O);else ring(x,y,8,W,1.8,B);
      }
      ring(84,109,8,W,2,B);t(105,115,'A');
      ring(292,109,7,O,1.7,O);t(314,115,'B',O);
      path('M196 99h35m-25 13h25m-35 13h35',G,1.4);
      break;
    }
    case 5: { // Equal nonzero forward and reverse rates
      axes('v','t');
      for(const [i,c] of [[-1,O],[1,W]]){
        let d='';
        for(let x=0;x<=232;x+=2)d+=(x?'L':'M')+(78+x)+' '+(171+i*94*Math.exp(-x/43));
        path(d,c,i<0?3.1:2.4);
      }
      path('M78 171H320M241 171V269',G,1.2,'none',dash);
      ring(241,171,5,O,2.3,B);
      arrow(201,93,272,93,O,2.35);arrow(272,106,201,106,W,2.35);
      t(180,106,'A',W,23);t(292,106,'B',W,23);
      t(139,123,'v₊',O,22);t(139,232,'v₋',W,22);
      t(241,219,'v₊ = v₋',W,20);
      break;
    }
    case 6: { // Isobaric binary T-x-y diagram
      axes('T','x');
      const curves=[[],[]];
      for(let j=0;j<=100;j++){
        let x=j/100;
        curves[0].push([78+225*x,78+160*x*x]);
        curves[1].push([78+225*x,78+160*(2*x-x*x)]);
      }
      path('M'+curves[0].join('L')+'L'+curves[1].slice().reverse().join('L')+'Z','none',0,O,'fill-opacity=".12"');
      path('M'+curves[0].join('L'),W,2.3);path('M'+curves[1].join('L'),O,3);
      const l=78+225*(1-Math.SQRT1_2),r=78+225*Math.SQRT1_2;
      path('M78 158H'+r+'V269M'+l+' 158V269M303 238V269',G,1.4,'none',dash);
      path('M'+l+' 158H'+r,O,2.5);
      for(const [x,y,c] of [[78,78,W],[303,238,W],[l,158,O],[r,158,W]])ring(x,y,4.4,c,2,B);
      t(249,91,'V',W,23);t(132,235,'L',W,23);t(190,146,'L + V',W,17);
      t(78,294,'0',G,16);t(303,294,'1',G,16);
      break;
    }
  }
  return '<g fill="none" stroke-linecap="round" stroke-linejoin="round">'+a.join('')+'</g>';
}
