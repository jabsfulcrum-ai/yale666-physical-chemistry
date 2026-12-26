// §3.2. One mole, kPa · L = J. W is work done ON the gas.
const CN=(()=>{
  const R=8.31446261815324, Cv=1.5*R, ratio=1.5**1.5
  const volumes=[10,15,15*ratio,10*ratio,10], temperatures=[450,450,300,300,450]
  const heatIn=R*450*Math.log(1.5), heatOut=R*300*Math.log(1.5)
  function gas(phase){
    const s=Math.max(0,Math.min(4,phase)), i=Math.min(3,Math.floor(s)), f=s-i
    const V=f===1?volumes[i+1]:volumes[i]*(volumes[i+1]/volumes[i])**f
    const T=f===1?temperatures[i+1]:temperatures[i]*(temperatures[i+1]/temperatures[i])**f
    const Q=heatIn*Math.min(s,1)-heatOut*Math.min(1,Math.max(0,s-2))
    const U=Cv*(T-450)
    return {V,T,p:R*T/V,Q,W:U-Q,U}
  }
  function axes(compact){
    const w=compact?620:650,h=compact?250:410,b=h-34
    return {w,h,b,X:v=>66+(w-121)*(v-8)/22,Y:p=>b-(b-33)*(p-50)/350}
  }
  function point(phase,{compact}={}){
    const {V,p}=gas(phase),{X,Y}=axes(compact)
    return [X(V),Y(p)]
  }
  // Search every branch. At the common endpoint prefer the starting state.
  function nearest(x,y,options={}){
    const distance=s=>{const [u,v]=point(s,options);return (x-u)**2+(y-v)**2}
    let best=0, min=distance(0)
    function probe(s){const d=distance(s);if(d<min){best=s;min=d}}
    for(let i=0;i<4;i++){
      probe(i)
      let a=i,b=i+1
      for(let j=0;j<40;j++){
        const l=(2*a+b)/3,r=(a+2*b)/3
        if(distance(l)<distance(r))b=r
        else a=l
      }
      probe((a+b)/2)
    }
    return best
  }
  const ink='var(--ink,#111)',soft='var(--soft,#454540)',rule='var(--rule,#787872)',
    grid='var(--line,#ccc)', paper='var(--white,#f7f6ef)',sig='var(--signal,#b52f08)'
  const svg=(w,h,content,alt,cls)=>`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" class="cn-${cls}" width="100%" role="img" aria-label="${alt}">${content}</svg>`
  const path=(d,c=ink,w=1,dash='')=>`<path d="${d}" stroke="${c}" stroke-width="${w}" stroke-dasharray="${dash||'none'}" fill="none" stroke-linejoin="round"/>`
  const circle=(x,y,r,c,w,fill='none')=>`<circle cx="${x}" cy="${y}" r="${r}" stroke="${c}" stroke-width="${w}" fill="${fill}"/>`
  const label=(x,y,t,size=18,c=ink,a='middle',font='sans',wt=500)=>`<text x="${x}" y="${y}" text-anchor="${a}" style="font:${wt} ${size}px var(--${font},sans-serif);fill:${c}">${t}</text>`
  const math=(t,sub='')=>`<tspan style="font-family:var(--math,serif);font-style:italic">${t}</tspan>${sub?`<tspan dy="4" font-size="72%">${sub}</tspan><tspan dy="-4">&#8203;</tspan>`:''}`
  const head=(x,y,angle,c,L,H)=>`<path fill="${c}" transform="translate(${x} ${y}) rotate(${angle})" d="M0 0L-${L} -${H}v${H*2}Z"/>`
  const round=x=>+x.toFixed(2)
  // Cache static paths. Replaying the piston only moves the target.
  const cache=new Map()
  function geometry(compact){
    if(cache.has(compact))return cache.get(compact)
    const {w,h,b,X,Y}=axes(compact), pts=s=>point(s,{compact}).map(round)
    let frame='',bars=''
    for(let v=8;v<=30;v++){
      const x=X(v),major=v%5===0
      if(major)frame+=path(`M${x} ${b}V33`,grid,1,'2 5')+label(x,b+23,v,15,soft,'middle','mono')
      frame+=path(`M${x} ${b}v${major?7:4}`,soft)
    }
    for(let p=50;p<=400;p+=10){
      const y=Y(p),major=p%(compact?100:50)===0
      if(major){
        if(p!==50)frame+=path(`M66 ${y}H${X(30)}`,grid,1,'2 5')
        frame+=label(53,y+5,p,15,soft,'end','mono')
      }
      frame+=path(`M66 ${y}h-${major?7:4}`,soft)
    }
    frame+=path(`M66 12V${b}H${w-13}`,ink,1.7)+head(66,9,-90,ink,11,4)+head(w-10,b,0,ink,11,4)
    frame+=label(5,17,math('p')+' / kPa',16,ink,'start')+label(w-6,b+23,math('V')+' / L',17,ink,'end')
    const curves=Array.from({length:4},(_,i)=>Array.from({length:65},(_,j)=>pts(i+j/64)).join('L'))
    for(let v=10;v<volumes[2];v+=.32){
      const top=450*(15/Math.max(15,v))**(2/3),btm=300*(volumes[3]/Math.min(volumes[3],v))**(2/3)
      bars+=`M${round(X(v))} ${round(Y(R*top/v))}V${round(Y(R*btm/v))}`
    }
    const area=`<path d="M${curves.join('L')}Z" fill="${sig}" opacity=".14"/><g opacity=".48">${path(bars,sig,1.3)}</g>`
    const result={frame,area,curves}
    cache.set(compact,result)
    return result
  }
  function pv(phase,{compact=false,reverse=false,area=false,focus}={}){
    const {w,h,b}=axes(compact),at=s=>point(s,{compact})
    const {frame,curves,area:shade}=geometry(compact)
    let g=frame+(area?shade:'')
    const offsets=[[-23,5],[15,-12],[23,5],compact?[-23,19]:[-15,24]]
    for(let i=0;i<4;i++){
      const selected=focus===(i%2?'adi':'iso'),muted=(focus==='iso'||focus==='adi')&&!selected
      const c=selected?sig:muted?rule:ink
      const s=i+.5, [x,y]=at(s), [u,v]=at(s+(reverse?-.002:.002))
      const a=Math.atan2(v-y,u-x)
      g+=path('M'+curves[i],c,selected?3.6:muted?1.8:2.6)
      g+=head(x+7*Math.cos(a),y+7*Math.sin(a),a*180/Math.PI,c,15,6)
      const [px,py]=at(i),[dx,dy]=offsets[i]
      g+=circle(px,py,4.3,ink,2,paper)+label(px+dx,py+dy,i+1,19,ink,'middle','mono',700)
    }
    // Leaders sit outside the loop, leaving its area clear for comparison.
    const captions=[
      [.65,255,compact?46:69,math('T',1)+' = 450 K','start'],
      [1.37,440,compact?110:192,math('Q')+' = 0','start'],
      [2.60,212,b-11,math('T',2)+' = 300 K','end'],
      [3.45,136,compact?153:244,math('Q')+' = 0','end']
    ]
    captions.forEach(([s,x,y,t,a],i)=>{
      const [u,v]=at(s),sign=a==='start'?1:-1
      const c=focus===(i%2?'adi':'iso')?sig:soft
      g+=path(`M${u+sign*6} ${v-sign*7}L${x-sign*28} ${y-6}H${x-sign*6}`,rule,1.2)
      g+=label(x,y,t,compact?17:20,c,a)
    })
    const [x,y]=at(phase)
    g+=circle(x,y,12,sig,1.5)+circle(x,y,7.6,paper,2,sig)+circle(x,y,2,paper,0,paper)
    g+=`<rect class="cn-hit" x="65" y="10" width="${w-68}" height="${b-9}" fill="transparent" style="pointer-events:all;cursor:grab;touch-action:none"/>`
    return svg(w,h,g,(reverse?'逆向':'正向')+'卡诺循环，压强与体积关系图','pv')
  }
  // Qh, Qc enter the combined system. Output work is positive here.
  function balance(eta,reverse=true){
    const work=100*eta, k=reverse?-1:1
    const left={Qh:100,Qc:work-100,out:work}, right={Qh:k*100,Qc:-k*50,out:k*50}
    const net={Qh:left.Qh+right.Qh,Qc:left.Qc+right.Qc,out:left.out+right.out}
    return {left,right,net}
  }
  function flow(x,y,X,Y,n,c){
    if(!n)return ''
    const a=Math.atan2(Y-y,X-x),w=3+.115*Math.abs(n)
    return path(`M${x} ${y}L${X-14*Math.cos(a)} ${Y-14*Math.sin(a)}`,c,w)+head(X,Y,a*180/Math.PI,c,15,w/2+4.5)
  }
  const amount=n=>round(Math.abs(n))+' kJ'
  function network(mode,eta=.6,step=2){
    const netOnly=mode==='net',reverse=mode!=='pair'
    const {left,right,net}=balance(eta,reverse)
    const hot=netOnly?soft:sig,cold=step>=2||netOnly?ink:rule,work=step>=1||netOnly?sig:rule
    let g=''
    for(const [y,t,n,T] of [[8,'高温热源',1,600],[356,'低温热源',2,300]]){
      const edge=n===1?y+46:y
      g+=`<rect x="28" y="${y}" width="594" height="46" fill="var(--fill,#eaeae5)" stroke="${ink}" stroke-width="1.6"/>`
      g+=path(`M28 ${edge}h594`,n===1?hot:ink,3)
      g+=label(325,y+30,t+'　'+math('T',n)+' = '+T+' K',21)
    }
    function engine(x,name,sub,eff){
      return circle(x,205,56,ink,2.3,paper)+
        label(x,201,name+' '+math(sub),19,ink,'middle','sans',650)+
        label(x,228,eff,17,soft)
    }
    if(!netOnly){
      for(const [x,side,machine] of [[185,-1,left],[465,1,right]]){
        const back=machine.Qh<0,output=machine.out>0
        const mid=x+side*111
        g+=engine(x,side<0?'任意机':'可逆机',side<0?'i':'r',back?'逆向运行':math('η')+' = '+round(machine.out)+'%')
        g+=flow(x,back?145:58,x,back?58:145,machine.Qh,hot)
        g+=flow(x,back?352:265,x,back?265:352,machine.Qc,cold)
        g+=flow(x+side*(output?60:158),205,x+side*(output?158:60),205,machine.out,work)
        g+=label(x-side*27,109,(back?'放热 ':'吸热 ')+amount(machine.Qh),18,hot,side<0?'start':'end')
        g+=label(x-side*27,315,(back?'吸热 ':'放热 ')+amount(machine.Qc),18,cold,side<0?'start':'end')
        g+=label(mid,181,output?'输出功':'输入功',18,work)+label(mid,239,amount(machine.out),19,work)
      }
    }else{
      const n=net.out,positive=n>0
      g+=label(325,92,'高温热源净换热为 0',18,soft)
      g+=`<ellipse cx="325" cy="197" rx="131" ry="77" stroke="${rule}" stroke-width="1.7" stroke-dasharray="6 5" fill="none"/>`
      g+=path('M306 197h38',rule,2)
      for(const [x,id] of [[266,'i'],[384,'r']]){
        g+=circle(x,197,39,ink,2.3,paper)+label(x,205,math(id),28)
      }
      if(n){
        g+=flow(positive?460:615,197,positive?615:460,197,n,work)
        g+=flow(325,positive?352:278,325,positive?278:352,net.Qc,ink)
      }
      g+=label(537,176,n?(positive?'净输出功':'净输入功'):'净功',19,work)
      g+=label(537,230,amount(n),22,work)
      g+=label(353,322,(n?(positive?'净吸热 ':'净放热 '):'净换热 ')+amount(net.Qc),19,ink,'start')
      g+=label(102,191,'组合装置',19)+label(102,221,math('i')+' + '+math('r')+'（逆向）',17,soft)
    }
    return svg(650,410,g,netOnly?'两机组合后的净热量与净功':reverse?'任意热机正转，可逆机反转':'任意热机和可逆机分别正转','network')
  }
  return {R,gas,point,nearest,pv,balance,network}
})();
