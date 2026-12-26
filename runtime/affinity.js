import {ease,pose} from './system'
import {MU} from '../src/mu/science'
const full=[0,-.14,0,10.3,6,17,10,1],front=[0,-.14,0,9.4,5.45,0,0,0],side=[-1.92,.12,.4,4.5,3.9,4,4,0],centre=[1.92,.12,.5,4.5,3.9,0,0,0]
export const affinity={
 model:'affinity',title:'双相化学势比较仪',en:'PHASE COMPARATOR',fig:'04 / 02',duration:24,
 stops:[[0,'起点','蔗糖晶体与未饱和溶液接触。'],[3,'定标','以晶体中蔗糖的化学势为零点。'],[4,'比较','右表低于零，蔗糖向溶液转移。'],[9,'途中','标尺向右，溶液中蔗糖的化学势升高。'],[12,'观察','请预判表针会在哪里停下。'],[17,'共存','两表重合，净转移停止。'],[19,'回放','倒放仅用于复查读数。']],
 key:'相对化学势以 kJ/mol 计。仪表为教学示意，时间不代表溶解速率。',
 render(r,d,c){
 const film=c.mode==='film',lab=c.mode==='lab',t=c.time
 const u=lab?c.S.phase:film?.5*(ease(t,4,9)+ease(t,12,17))*(1-ease(t,19,23)):.5-.5*Math.cos(c.clock*.83)
 const z=MU.state(lab?c.S.amount:0,u)
 r.at('solid').rotation.z=0;r.at('solution').rotation.z=-z.v*Math.PI/3;r.at('extent',2.4*z.q,0)
 const view=film?pose(t,[0,full],[3,side],[4,front],[9,front],[12,centre],[16,centre],[17,front],[19,front],[24,full]):lab?front.slice():full.slice()
 return {view,phase:u,v:z.v,read:'Δμ   /   '+z.v.toFixed(2)+' kJ/mol'}
 }}
