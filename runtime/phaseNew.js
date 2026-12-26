import layouts from '../model/phase-layout.json'

// In scene units. Labels are engraved on the corresponding physical scales.
export function adjust(k,frame){
 const {u,z,motion:p}=frame
 switch(k){
  case 'va':p.moveXliquid=2.58*z.x;p.moveXvapour=2.58*z.y;break
  case 'vc':p.moveYlean=2.24*z.x;p.moveYrich=2.24*z.y;break
  case 'vd':p.moveXcool=2.56*z.a;break
  case 'xe':
   // Only compound formed at the peritectic arrest (not total compound after it).
   p.moveYreaction=2.46*z.amount*Math.min(1,Math.max(0,(u-.40)/.25))
   break
  case 'vf':
   // The absent phase's pointer retracts into its sheath.
   p.moveYliquid=z.part===2?-.19:2.28*z.x
   p.moveYsolid=z.part===0?-.19:2.28*z.y
   break
  case 'vg':
   if(!z.two)p.line=-1.46
   // Three bath composition gauges; their normalized mass fractions sum to one.
   for(let i=0;i<3;i++)p['moveY'+'ABC'[i]]=.85*z.z[i]
   break
  case 'xh':
   p.moveXcurie=2.78*(z.tc-200)/200
   p.moveXsample=2.78*(z.t-200)/200
   break
 }
 return frame
}

export function tracer(k,i,T,frame,pt){
 const oldAxis=k==='xe'||k==='vg'?2.292:-2.198
 return [layouts[k].axis+(pt[0]-oldAxis),pt[1],pt[2],pt[3],pt[4]]
}
