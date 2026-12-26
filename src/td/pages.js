const steps={4:3,5:3,6:3,7:3,8:4,9:3,10:3,11:7,12:3,13:3,14:3,15:3,16:3,17:3,19:3}
const predictions=[
 ['只要是纯物质，就能把它在零开尔文时的熵规定为零吗？','不能','还要满足完美晶体条件。纯净的玻璃也可能保留无序。',5],
 ['沸腾时温度不变，物质的熵还能增加吗？','能','环丙烷的汽化项贡献了 83.50 J/(mol·K)。',11],
 ['标准摩尔反应熵为负，升温时它还能增大吗？','能','本例热容差为正，升温后反应熵由 −172.95 变为 −168.23。',17]]
const quizzes=[
 ['凝聚系统的恒温过程在低温极限下熵差趋零，足以确定熵的绝对零点。',false,'平移两条曲线，差值不变。确定零点还需要第三定律。',4],
 ['在正常沸点求气体的标准摩尔熵，可以省略汽化项。',false,'可以省去气相升温，仍需计入汽化熵。',11],
 ['物相不变，整个温区的反应热容差都为零，标准摩尔反应熵保持不变。',true,'温度修正是热容差除以温度的积分，此时为零。',15]]
const keyFor=p=>({4:'low',5:'glass',6:'free',9:'limit',10:'press',12:'mult',13:'x',14:'temp',15:'temp',17:'temp'})[p]
const metrics=(...a)=>'<div class="cn-metrics">'+a.map(x=>kpi(...x)).join('')+'</div>'
function live(u){
 return metrics(['固定格点','12'],['选中分子',S.flip],['转角',Math.round(180*u)+'°'])+
 hint(S.lock?'锁定对照　'+S.lock.flip+' 个　/　'+Math.round(S.lock.phase*180)+'°':'暗端 N　 /　 亮端 O　 ·　左右拖动可转动')
}
function lab(){
 return box(status('观察','NO 分子取向',btn(S.vector?'三维装置':'切换线稿','vector',S.vector))+
 '<div class="cn-machine" data-drag="cylinder">'+svg(620,263,rotors(S.phase),'class="rig en-fig" aria-label="取向演示仪"')+'</div><div class="ec-live">'+live(S.phase)+'</div>',
 status('操控','格点位置保持不变')+param('flip','选中分子数')+
 '<div class="cn-phase"><div>'+['初态','直角','反向'].map((v,i)=>btn(v,'phase:'+i/2)).join('')+'</div>'+slider('phase',0,1,.001,'转角')+'</div>'+
 '<div class="between">'+btn(playing?'暂停':S.phase===1?'重新演示 ▷':S.phase?'继续转动 ▷':'转动样品 ▷','play',false,'major')+btn('复原','origin')+btn(S.lock?'解锁':'锁定','lock',!!S.lock)+btn('撤销','undo',false,'',airUndo.length?'':'disabled')+'</div>'+hint('先转动部分分子，再把选中数调到 12，重新演示。两次都翻转了分子，规律性一样吗？'),'en-lab ec')
}
function lessonPage(p){
 if(p===3)return lab()
 const n=st(p),k=keyFor(p),t=S.temp,T=t.toFixed(2),u=(t-TD.ref)/202,x=S.x/100,f=S.low/15,d=S.limit,m=S.mult,c=p===15?S.cp:TD.cp
 const D=(v,i=2)=>fmt(v,i),mol=' J/(mol·K)',heat='ΔᵣCₚ,ₘ',ds='ΔᵣS°ₘ',s0='S°ₘ',corr=c*Math.log(t/TD.ref)
 let title,art,rows,note,extra
 function show(a,b,r,h){title=a;art=b;rows=r;note=h}
 const thermal=()=>chart('反应熵的温度修正','T','δS',u,r=>.5+c*Math.log(1+202*r/TD.ref)/12,'298.15 → '+T+' K',()=>.5)
 switch(p){
 case 4:{
 const b=n===3?.27:0
 show('能斯特热定理',chart('两种凝聚态　/　示意','T','S',f,r=>b+.7*r**3,'熵差 ∝ T³　 /　 '+S.low+' K',r=>b+.29*r**3),
 ['同温比较　ΔS = S₂ − S₁','T → 0 K， 两条曲线靠近','lim (S₂ − S₁) = 0','(S₂ + C) − (S₁ + C) = ΔS'],['1902 年，理查兹从低温电池反应观察到熵差缩小。','把示意曲线外推到 0 K，观察间距怎样变化。','1906 年，能斯特提出凝聚系统恒温过程的熵变在绝对零度极限趋于零。','把两条曲线同时上移。熵差不变，单凭这个极限无法决定共同的零点。'][n]);break}
 case 5:show('第三定律',specimens(S.glass,n),['1911　普朗克的零点假定','1920　路易斯、吉布森补充条件','纯物质　·　完美晶体　·　0 K',S.glass?'玻璃　/　不能据此赋零':'S*(0 K，完美晶体) = 0'],'完美晶体无缺陷，基态排列唯一。玻璃也属凝聚态，仅凭物态和纯度还不够。');break
 case 6:show('二取向模型',optionsFig(S.free),['m 个独立格点，各有两种等能取向','Ω = 2ᵐ = '+2**S.free,'S = k<sub>B</sub> ln Ω = m k<sub>B</sub> ln 2','S / k<sub>B</sub> = '+(S.free*Math.LN2).toFixed(3)],'按等概率计算。其余格点取向固定。m 调至零，唯一排列对应的熵为零。');break
 case 7:show('规定熵与标准态',stairs(Math.min(4,n+1)),['S(0 K，完美晶体) = 0','S(T,p) = ∫ δQᵣ/T','1 mol，p° = 100 kPa','标准摩尔熵　'+s0+'(T)'],'从零点沿可逆路径累积，得到规定熵。标准态可以选定不同温度，常用表值在 298.15 K。');break
 case 8:{
 const labels=['固体升温','熔化','液体升温','汽化','气体升温'],terms=['∫₀<sup>Tf</sup> Cₚ,ₘ(s) dT/T','Δ熔Hₘ / Tf','∫<sub>Tf</sub><sup>Tb</sup> Cₚ,ₘ(l) dT/T','Δ汽Hₘ / Tb','∫<sub>Tb</sub><sup>T</sup> Cₚ,ₘ(g) dT/T']
 show('相变与升温',stairs(n),['p = 101.325 kPa','第 '+(n+1)+' 段　'+labels[n],'ΔS₍'+(n+1)+'₎ = '+terms[n],['0 K → 熔点','T = Tf','熔点 → 沸点','T = Tb','沸点 → T'][n]],'Tf 是熔点，Tb 是沸点。只有一种晶型时，三段升温加两次平衡相变。竖直台阶代表恒温吸热。');break}
 case 9:show('德拜低温外推',chart('Cₚ,ₘ / T　·　示意','T','',d/15,r=>.82*r*r+.08*S.metal,'0 — '+d+' K'),['Cₚ,ₘ ≈ Cᵥ,ₘ ≈ aT³'+(S.metal?' + bT':''),'Cₚ,ₘ / T ≈ aT²'+(S.metal?' + b':''),'ΔSₘ = aT³/3'+(S.metal?' + bT':''),'ΔSₘ = '+TD.debye(d,S.metal).toFixed(3)+mol],'低温段示例以环丙烷首项定 a，金属另加示例 b = 0.020 J/(mol·K²)。15 K 以上接实测积分。');break
 case 10:show('理想化与变压',chart('等温变压　/　对数修正','p','', (S.press-90)/20,r=>.5+TD.pressure(90+r*20)/2,'90 — 110 kPa',()=>.5),['⑥　实际气体 → 理想气体','⑦　理想气体　p → p°','ΔS₇ = R ln(p/p°) = '+D(TD.pressure(S.press),3),s0+'(g,T) = ΔS₁ + ⋯ + ΔS₇'],'第六项需气体物性数据。旧表 101.325 kPa 转到 100 kPa，约加 0.109 J/(mol·K)。滑杆只改变第七项。');break
 case 11:{
 const j=Math.max(n-1,0),tokens=['0 → 15 K　德拜外推','15 → 145.54 K　热容积分','5436 / 145.54','145.54 → 240.30 K　热容积分','20065 / 240.30','气体理想化　查物性','R ln(101.325/100)']
 show('例一　/　C₃H₆(g)',sumFig(n),n?['第 '+n+' 项　'+TD.labels[j],tokens[j],'本项　+'+TD.terms[j].toFixed(j?2:3), (n===7?'S°ₘ = ':'累计　')+TD.partial(n).toFixed(n===7?2:3)+mol]:['完美晶体　0 K','目标　240.30 K，100 kPa','S°ₘ = Σ ΔSᵢ'],'按表中舍入值加和。固体升温拆成两段，目标温度就是正常沸点，汽化后无需再升温。');break}
 case 12:show('一摩尔反应进度',equationFig(m),['a A + b B → y Y + z Z','生成物　y S°ₘ(Y) + z S°ₘ(Z)','减去　a S°ₘ(A) + b S°ₘ(B)',ds+' = Σ νᵢ S°ₘ,ᵢ'],'生成物系数为正，反应物为负。按所选倍数，298.15 K 时反应熵为 '+D(TD.base*m)+mol+'。');break
 case 13:show('理想气体混合对照',mixed(S.x),['p = p°， pᵢ = xᵢ p','纯气体 → 混合物','Δ混Sₘ = −R Σ xᵢ ln xᵢ','Δ混Sₘ = '+D(TD.mix(x),3)+mol],'此处只混合，不反应。标准摩尔反应熵按各物质各自的标准态求差，未包含实际混合效应。');break
 case 14:show('状态函数法',cycle(n,t),[ds+'(T) = ΔS₁ + ΔᵣS°ₘ(298.15) + ΔS₂','ΔS₁ = −∫ C反 / T dT','参考态　反应物 → 产物','ΔS₂ = +∫ C产 / T dT'],'两式积分限都取 298.15 K 到目标温度。C反 和 C产 分别是按系数加权的两侧定压热容。');break
 case 15:show('热容差对照',thermal(),[heat+' = Σ νᵢ Cₚ,ₘ,ᵢ',ds+'(T) − '+ds+'(298.15) = ∫ ΔᵣCₚ,ₘ dT/T','常数近似　'+D(c)+' ln('+T+'/298.15)','温度修正　'+D(corr,3)+mol],'积分从 298.15 K 到 T。切换热容差的符号，比较修正方向。下一例采用题给热容。');break
 case 16:show('例二　/　298.15 K',equationFig(1,n<2?1:2),['2 × 213.60 − 2 × 197.56 − 205.03',ds+' = '+D(TD.base)+mol,'2 × 49.96 − 2 × 29.29 − 32.22',heat+' = '+D(TD.cp)+mol],'上两行查标准摩尔熵，下两行用题给摩尔定压热容。氧气的标准摩尔熵不能漏掉。');break
 case 17:show('例二　/　温度校正',thermal(),[ds+'(298.15 K) = −172.95','δS = 9.12 ln('+T+'/298.15)','δS = '+D(corr,3)+mol,ds+' = '+D(TD.rx(t))+mol],'本例按题给热容近似。标准摩尔反应熵随温度升高而增大，符号仍为负。单靠它不能判定自发方向。');break
 }
 const labels={low:'温度',free:'可选格点',limit:'积分上限',press:'起始压力',temp:'目标温度',x:'A 摩尔分数'}
 extra=k==='glass'?choice([[0,'完美晶体'],[1,'玻璃']],k,S.glass):k==='mult'?choice([[.5,'减半'],[1,'原式'],[2,'加倍']],k,m):k?param(k,labels[k],k==='press'?.125:1):hint(({7:'参考态　/　纯物质完美晶体，0 K',8:'图 3.5.1　/　按步骤追踪各段',11:'数据为教材表值　/　横条长度表示贡献',16:'S°ₘ 与 Cₚ,ₘ 的单位均为 J/(mol·K)'})[p])
 const toggle=p===9?choice([[0,'非金属'],[1,'金属']],'metal',S.metal):p===15?choice([[-9.12,'负'],[0,'零'],[9.12,'正']],'cp',S.cp):''
 const count=steps[p],visible=p===11||p===8?rows:rows.slice(0,n+1)
 const ctrl=p===11?'<div class="between">'+btn('上一步','step:-1',false,'',n?'':'disabled')+sliderForSum(n)+btn(n===7?'下一幕 →':'下一项 →',n===7?'next':'step:1',false,'major')+'</div>':controls(p)
 return box(status(pad(p),title,btn('重置','reset'))+'<div class="en-plate">'+art+'</div>'+extra,
 status('推演',pad(n+1)+'　/　'+pad(count+1))+toggle+'<div class="ec-work">'+visible.map((r,j)=>mathBlock(r.split(/(ΔᵣS°ₘ|ΔᵣCₚ,ₘ|Ω|ΔS|S°ₘ|T₂|Cₚ,ₘ|ln)/g).map((a,b)=>b%2?seg('eq'+j+'-'+b,a):a).join(''),'',j===visible.length-1?'cn-result':'')).join('')+'</div>'+hint(note)+ctrl,'ec')
}
function sliderForSum(n){return '<b class="mono">'+n+' / 7</b>'}
