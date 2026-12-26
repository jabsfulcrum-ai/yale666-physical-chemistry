import * as T from 'three'
export const fract=x=>x-Math.floor(x)
export function seed(i){i=Math.imul(i^0x6c8e9cf5,0x1b873593);i=Math.imul(i^(i>>>13),0x85ebca6b);return ((i^(i>>>16))>>>0)/4294967296}
export function path(nodes){
 const segments=nodes.slice(1).map((p,i)=>Math.hypot(...p.map((x,k)=>x-nodes[i][k])))
 const len=segments.reduce((s,n)=>s+n,0)
 return u=>{
  let x=Math.min(1,Math.max(0,u))*len,i=0
  while(i<segments.length-1&&x>segments[i]){x-=segments[i];i++}
  return nodes[i].map((p,k)=>p+(nodes[i+1][k]-p)*x/segments[i])
 }
}
// All trails sample the same path at smaller path coordinates. No straight-line cuts across elbows.
export class ParticleSystem{
 n=0
 geometry=new T.BufferGeometry()
 position=new T.BufferAttribute(new Float32Array(4096*3),3).setUsage(T.DynamicDrawUsage)
 data=new T.BufferAttribute(new Float32Array(4096*4),4).setUsage(T.DynamicDrawUsage)
 material=new T.ShaderMaterial({transparent:true,depthWrite:false,depthTest:true,toneMapped:false,
  uniforms:{pixels:{value:1},radius:{value:1},pixelRatio:{value:1}},
  vertexShader:`attribute vec4 sampleData;
   varying vec3 kind;
   uniform float pixels,radius,pixelRatio;
   void main(){
    vec4 eye=modelViewMatrix*vec4(position,1.);
    gl_Position=projectionMatrix*eye;
    gl_PointSize=clamp(sampleData.x*pixels/max(.1,gl_Position.w),pixelRatio*1.5,sampleData.w>0.?63.:23.);
    kind=sampleData.yzw;
   }`,
  fragmentShader:`varying vec3 kind;
   void main(){
    vec2 v=(gl_PointCoord-.5)*2.;
    float r=length(v);if(r>=1.)discard;
    vec3 col=kind.x<.5?vec3(1.,.30,.092):kind.x<1.5?vec3(.965,.953,.90):kind.x<2.5?vec3(.13,.13,.125):vec3(.89,.626,.298);
    if(kind.z>.5)col=mix(col,kind.x==1.?vec3(.12):vec3(1.,.975,.90),smoothstep(.59,.73,r));
    else col=mix(col,vec3(1.),.18*max(0.,1.-length(v+vec2(.26)) *1.65));
    gl_FragColor=vec4(col,kind.y*(1.-smoothstep(.74,1.,r)));
   }`})
 constructor(){
  this.geometry.setAttribute('position',this.position);this.geometry.setAttribute('sampleData',this.data)
  this.points=new T.Points(this.geometry,this.material);this.points.frustumCulled=false;this.points.renderOrder=4
 }
 start(){this.n=0}
 put([x,y,z],d=.08,id=0,a=1,lead=0){
  if(a<.004||this.n>=4096)return
  this.position.setXYZ(this.n,x,y,z);this.data.setXYZW(this.n++,d,id,a,lead)
 }
 trace(fn,u,d=.1,id=0,a=1,lead=false,stride=.004){
  const count=lead?13:4
  for(let i=count;i>0;i--)if(u>=stride*i)this.put(fn(u-stride*i),d*(.67-.36*i/count),id,a*.64*(1-i/(count+1)))
  this.put(fn(u),d,id,a,+lead)
 }
 line(fn,u,n,d=.1,id=0,a=1,step=.004){
  for(let i=0;i<n;i++)this.trace(fn,fract(i/n+u),i?d:1.67*d,id,i?a*.77:a,i===0,step)
 }
 end(px,r,dpr){
  const q=this.material.uniforms;q.pixels.value=px;q.radius.value=r;q.pixelRatio.value=dpr
  this.geometry.setDrawRange(0,this.n)
  for(const b of [this.position,this.data]){
   b.clearUpdateRanges();if(this.n)b.addUpdateRange(0,this.n*b.itemSize);b.needsUpdate=!!this.n
  }
 }
 dispose(){this.geometry.dispose();this.material.dispose()}
}
