const steps=Object.fromEntries(seqArray(4,22).concat(24).map(i=>[i,3]))
function seqArray(a,b){return Array.from({length:b-a+1},(_,i)=>i+a)}
const predictions=[
 ['绝热膨胀时，气体的熵能增加吗？','能','存在有限压差时，绝热膨胀仍可产生熵。',10],
 ['不同理想气体混合后，能靠等温压缩抵消这份熵增吗？','能','例二压回一半，系统熵变合计为零，气体仍混合。',14],
 ['水自发结冰时，自身的熵能减少吗？','能','环境吸热，增加的熵超过水减少的熵。',21]]
const quizzes=[
 ['恒压、仅做体积功，就能直接用实际焓变除以末温求系统熵变。',false,'恒压只能说明此时 Qₚ = ΔH。求熵变要沿可逆路径，把每一小份热除以当时的温度再相加。',22],
 ['两侧都是相同温度和压力的纯氮气，抽去隔板时熵变为零。',true,'相同粒子无法按原来所在的一侧区分。',14],
 ['在平衡凝固点可逆结冰时，水和环境合计的熵变为零。',true,'把过冷度调到零，两项大小相等、符号相反。',21]]
const keyFor=p=>p<=10?'press':p===11||p===22?'temp':p===12?'ratio':p===14?'same':p===13?null:p<17?'delta':p===17?'portion':'cold'
const metrics=(...a)=>'<div class="cn-metrics">'+a.map(x=>kpi(...x)).join('')+'</div>'
function live(g){
 return metrics(['体积 / L',g.v.toFixed(2)],['功 / J',fmt(-g.P*(g.v-g.V0),1)],['温度 / K',S.phase===1?g.T.toFixed(2):S.phase?'—':'400'])+
 hint(S.lock?'已锁定　'+S.lock.press+' kPa　 /　 末温 '+EC.gas(S.lock.press).T.toFixed(2)+' K':'绝热　Q = 0　 /　拖动活塞观察体积变化')
}
function lab(){
 const g=EC.gas(S.press,S.phase)
 return box(status('例一','双原子理想气体　2 mol',btn(S.vector?'三维装置':'切换线稿','vector',S.vector))+
 '<div class="cn-machine" data-drag="cylinder">'+svg(620,263,cylinder(g),'class="rig en-fig" aria-label="气缸剖面"')+'</div><div class="ec-live">'+live(g)+'</div>',
 status('初态','400 K　·　200 kPa')+param('press','恒定外压')+
 '<div class="cn-phase"><div>'+['初态','一半','停稳'].map((v,i)=>btn(v,'phase:'+i/2)).join('')+'</div>'+slider('phase',0,1,.001,'活塞行程')+'</div>'+
 '<div class="between">'+btn(playing?'暂停':S.phase===1?'重新演示 ▷':S.phase?'继续膨胀 ▷':'释放活塞 ▷','play',false,'major')+btn('复原','origin')+btn(S.lock?'解锁':'锁定末温','lock',!!S.lock)+btn('撤销','undo',false,'',airUndo.length?'':'disabled')+'</div>'+hint('保持外压不变，等活塞停稳。中途只跟踪体积和功，末态再读温度。'),'en-lab ec')
}
function lessonPage(p){
 if(p===3)return lab()
 const n=st(p),k=keyFor(p),g=EC.gas(S.press),m=EC.mix(S.delta),i=EC.ice(S.cold),t=S.temp,h=EC.cool(t),r=S.ratio,b=4*EC.R*Math.log(2),a=EC.R*Math.log(r),v=S.portion*40700/373.15
 const D=(v,d=3)=>fmt(v,d),F=(v,d=2)=>v.toFixed(d),T=F(g.T),z=F(m.t),L='ln(T₂/T₁)',V='ln(V₂/V₁)',P='ln(p₁/p₂)'
 let title,fig,rows,why
 function show(label,art,list,note){title=label;fig=art;rows=list;why=note}
 const gas=()=>gasFig(p,n,g)
 switch(p){
 case 4:show('端态与可逆路径',gas(),['dS = δQᵣ/T，δQᵣ = dU + p dV','T dS = dU + p dV','dH = dU + p dV + V dp','T dS = dH − V dp'],'固定组成、仅有体积功。两式都联系相邻平衡态，实际热量未必等于 T dS。');break
 case 5:show('理想气体　/　T，V',gas(),['dS = (dU + p dV) / T','dU = nCᵥ dT， p / T = nR / V','dS = nCᵥ dT/T + nR dV/V','ΔS = nCᵥ '+L+' + nR '+V],'热容恒定才能直接提出积分号。变温时第一项一般为 n∫ Cᵥ(T) dT/T。');break
 case 6:show('理想气体　/　T，p',gas(),['dS = (dH − V dp) / T','dH = nCₚ dT， V / T = nR / p','−ln(p₂/p₁) = ln(p₁/p₂)','ΔS = nCₚ '+L+' + nR '+P],'恒热容近似下，降压项为正。横轴向右表示压强降低。');break
 case 7:show('理想气体　/　p，V',gas(),['T₂/T₁ = p₂V₂ / (p₁V₁)',L+' = '+V+' − '+P,'Cᵥ + R = Cₚ','ΔS = nCₚ '+V+' − nCᵥ '+P],'同一对端态，三式算得 ΔS = '+D(g.pv)+' J/K。压强比倒转时，符号也随之改变。');break
 case 8:show('两组末态　/　T 对末压',gas(),['δQᵣ = 0   ⇒   ΔS = 0','Cₚ '+L+' = R ln(p₂/p₁)','T₂/T₁ = (p₂/p₁)²⁄⁷','T₂,可逆 = '+F(g.rev)+' K'],'双原子气体 Cₚ = 7R/2。可逆绝热还满足 TV<sup>γ−1</sup> 为常数，γ = Cₚ/Cᵥ。图中曲线连接各次实验的末态。');break
 case 9:show('例一　/　外压与边界功',gas(),['Q = 0， W = −p₂(V₂ − V₁)','nCᵥ(T₂ − T₁) = W','3.5 T₂ = (2.5 + p₂/p₁) T₁','T₂ = '+T+' K'],'2 mol，初温 400 K，初压 200 kPa。Cᵥ = 2.5R。1 kPa·L = 1 J。');break
 case 10:show('例一　/　两项相加',gas(),['ΔS = 7R '+L+' + 2R '+P,'7R ln('+T+'/400) ≈ '+D(g.a),'2R ln(200/'+g.P+') ≈ '+D(g.b),'ΔS = '+D(g.s,4)+' J/K'],g.P===150?'教材取 371.4 K，得到约 0.466 J/K。这里用未舍入的末温相加。':'把外压调回 150 kPa 可对照教材。调到 200 kPa，压差和熵产生一起消失。');break
 case 11:show('示例　/　1 mol 恒压升温',thermal(p,t),['恒容　ΔS = n∫ Cᵥ dT/T','恒压　ΔS = n∫ Cₚ dT/T','Cₚ(T) = 19 + 0.02 T','ΔS = '+D(19*Math.log(t/300)+.02*(t-300))+' J/K'],'示例热容单位为 J/(mol·K)。从 300 K 积分，得 19 ln(T/300) + 0.02(T−300)。');break
 case 12:show('等温增压　/　1 mol',bars([['理想气体',-a],['铜 · 近似',0],['差值大小',a]],'压力贡献   /   J K⁻¹'),['dS = nCₚ dT/T − (∂V/∂T)ₚ dp','理想气体　(∂V/∂T)ₚ = nR/p','ΔS = −R ln '+F(r,1),'ΔS ≈ '+D(-a)+' J/K'],'普通压差下，铜等凝聚态物质可近似忽略压力项。高压或热膨胀明显时要保留它。');break
 case 13:show('例二　/　刚性绝热容器',particlesFig(p,n),['Q = W = ΔU = 0','T₂ = T₁ = 300 K','ΔSᵢ = 2R ln 2 = '+F(b/2,3),'ΔS混 = 4R ln 2 = '+F(b)+' J/K'],'两种理想气体各 2 mol，初温均为 300 K，各占 1 dm³。移板后每种都占 2 dm³，熵变可按可逆等温膨胀计算。');break
 case 14:show('例二　/　对照实验',particlesFig(p,n),S.same?['T₁ = T₂， p₁ = p₂','N₂  +  N₂   →   N₂','ΔV总 = 0','ΔS移板 = 0']:['ΔS混 = '+D(b,2)+' J/K','ΔS压 = 4R ln(1/2)','ΔS压 = '+D(-b,2)+' J/K','ΔS合计 = 0'],S.same?'只移除隔板。相同气体不能按来源重复计数。':'将混合气体从 2 dm³ 等温压到 1 dm³。熵回到原值，但两种气体仍混在一起。');break
 case 15:show('例三　/　100 kPa 恒压混合',bars([['单原子　2 mol',5*EC.R*(m.t-273.15)],['双原子　5 mol',17.5*EC.R*(m.t-273.15-S.delta)],['合计',0]],'ΔH   /   J'),['Qₚ = ΔH = 0','5R(T − 273.15) + 17.5R(T − '+F(273.15+S.delta)+') = 0','T = 273.15 + (17.5/22.5) ΔT','T = '+z+' K'],'绝热且只做体积功。两侧定压热容分别为 2 × 2.5R 和 5 × 3.5R，末温更接近热容较大一侧的初温。');break
 case 16:show('例三　/　分压与变温',bars([['单原子',m.a],['双原子',m.b],['合计',m.s]],'ΔS   /   J K⁻¹'),['pᵢ = xᵢ p， x₁ = 2/7， x₂ = 5/7','ΔSᵢ = nᵢ[Cₚᵢ ln(T/Tᵢ) − R ln xᵢ]','ΔS = '+D(m.s,2)+' J/K','W = ΔU = '+D(m.w,2)+' J'],'两种初压都是 100 kPa，末温 '+z+' K。由 Σ nᵢCᵥᵢ(T−Tᵢ) 核对功。负号表示气体对外做功。');break
 case 17:show('例四　/　10 mol 水',phaseFig(),['ΔS相变 = Qᵣ / T相变','Qᵣ = n Δ汽化Hₘ','Qᵣ = '+S.portion+' × 40700 J','ΔS = '+D(v,1)+' J/K'],'相平衡时才能直接用相变焓除以相变温度。逆向凝结时，焓变与熵变同时反号。');break
 case 18:show('例五　/　101.325 kPa',iceFig(n,i),['A → D　水 → 冰','A → B　T → 273.15 K','B → C　ΔH = −6008 J','C → D　273.15 K → '+F(i.T)+' K'],'1 mol 水，默认过冷度 10 K。两条路的状态函数变化相同，沿可逆绕行计算熵差。');break
 case 19:show('例五　/　三段可逆路径',iceFig(n+1,i),['75.3 ln(273.15/T) = '+D(i.a),'−6008 / 273.15 = '+D(i.b),'37.6 ln(T/273.15) = '+D(i.c),'ΔS水 = '+D(i.s)+' J/K'],'液态水与冰的热容分别取 75.3 和 37.6 J/(mol·K)。过冷度为零时，两段变温的熵变都为零。');break
 case 20:show('例六　/　恒温环境',bars([['水',i.q],['热源',-i.q],['合计',0]],'Q   /   J'),['Q环境 = −Q系统','ΔS环境 = Q环境 / T环境','T环境 = '+F(i.T)+' K','ΔS环境 = '+D(i.env)+' J/K'],'系统与恒温热源交换热量。若环境也变温，就要沿环境的可逆路径积分。下一幕核算实际放热量。');break
 case 21:show('例六　/　水与热源',bars([['系统',i.s],['环境',i.env],['合计',i.sum]],'ΔS   /   J K⁻¹'),['ΔH(T) = ΔH(273.15) + ∫ ΔCₚ dT','Qₚ = −6008 + 37.7 × '+S.cold+' = '+F(i.q,1)+' J','ΔS总 = '+D(i.s)+' + '+F(i.env,3),'ΔS总 = '+D(i.sum)+' J/K'],'冰的热容比水小 37.7 J/(mol·K)。从冰点向低温积分，两个负号相消，所以焓变要加上修正项。');break
 case 22:show('例七　/　3 mol 氢气',n<2?thermal(p,t):bars([['氢气',h.s],['大气',h.env],['合计',h.sum]],'ΔS   /   J K⁻¹'),['Qₚ = 3 × 29.1(300 − '+t+') J','ΔS气 = 87.3 ln(300/'+t+') = '+D(h.s),'ΔS环境 = '+F(-h.q,1)+' / 300 = '+F(h.env,3),'ΔS总 = '+D(h.sum)+' J/K'],'大气保持 300 K。氢气的摩尔定压热容取 29.1 J/(mol·K)。初温越接近环境，熵产生越小。');break
 }
 const label={press:'末压',temp:p===11?'末温':'初温',ratio:'压力比 p₂ / p₁',delta:'两气体初温差',portion:'已汽化',cold:'过冷度'}
 const extra=p===14?choice([[0,'异种　/　压缩'],[1,'同种　/　移板']],'same',S.same):p===13?btn(n?'放回隔板':'移开隔板',n?'jump:0':'jump:1'):param(k,label[k],k==='ratio'?.1:1)
 return box(status(pad(p),title,btn('重置','reset'))+'<div class="en-plate">'+fig+'</div>'+extra,
 status('推演',pad(n+1)+'　/　04')+'<div class="ec-work">'+rows.slice(0,n+1).map((r,j)=>mathBlock(r.split(/(ln\([^)]*\)|ΔS|T₂|Cₚ|Cᵥ|dS|dH|dU)/g).map((term,x)=>x%2?seg(j+'-'+x,term):term).join(''),'',j===n?'cn-result':'')).join('')+'</div>'+hint(why)+controls(p),'ec')
}
