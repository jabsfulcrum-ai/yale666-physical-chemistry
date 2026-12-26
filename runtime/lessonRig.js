import {ease} from './system'
import * as ka from './kaMotion'
import * as kb from './kbMotion'
import * as kc from './kcMotion'
import * as kd from './kdMotion'
import * as ke from './keMotion'
import * as kf from './kfMotion'
import * as kg from './kgMotion'
import * as kh from './khMotion'
import * as ki from './kiMotion'
import * as kj from './kjMotion'
import * as kk from './kkMotion'
import * as kl from './klMotion'
import * as km from './kmMotion'
import * as kn from './knMotion'
import * as ko from './koMotion'
import * as kp from './kpMotion'
import * as ua from './uaMotion'
import * as ub from './ubMotion'
import * as uc from './ucMotion'
import * as ud from './udMotion'
import * as ue from './ueMotion'
import * as uf from './ufMotion'
import * as ug from './ugMotion'
import * as uh from './uhMotion'
import * as ui from './uiMotion'
import * as uj from './ujMotion'
import * as uk from './ukMotion'
import * as ya from './yaMotion'
import * as yb from './ybMotion'
import * as yc from './ycMotion'
import * as yd from './ydMotion'
import * as ye from './yeMotion'
import * as za from './zaMotion'
import * as zb from './zbMotion'
import * as zc from './zcMotion'
import * as zd from './zdMotion'
import * as ze from './zeMotion'
import * as zf from './zfMotion'
import * as zg from './zgMotion'
import * as zh from './zhMotion'
import * as zi from './ziMotion'
import * as zj from './zjMotion'
const rigs={ka,kb,kc,kd,ke,kf,kg,kh,ki,kj,kk,kl,km,kn,ko,kp,ua,ub,uc,ud,ue,uf,ug,uh,ui,uj,uk,ya,yb,yc,yd,ye,za,zb,zc,zd,ze,zf,zg,zh,zi,zj}
const pluck=field=>Object.fromEntries(Object.entries(rigs).map(([k,mod])=>[k,mod[field]]))
export const layout=pluck('layout'),keys=pluck('key'),stops=pluck('stops')
export function sample(k,science,t,S){
 const e=(a,b)=>ease(t,a,b),m=S?S.amount:e(6,7)+e(12,14)-2*e(22,24)
 const u=S?S.phase:e(1,3)-e(4,6)+e(7,9)-e(10,12)+e(15,17)-e(20,22)
 const z=science.state(Math.round(m),u)
 const motion={wheel:-1.5*Math.PI*u,selector:(1-m)*Math.PI/2,...rigs[k].motion(z,u,m,t)}
 return {z,u,m,top:0,fill:0,motion}
}
export function tracer(k,i,t,f){return rigs[k].tracer(i,f.z,t,f)}
