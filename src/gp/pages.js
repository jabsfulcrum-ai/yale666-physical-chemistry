const steps=Object.fromEntries(COPY.filter(x=>x.route||x.id===PLAN.pages.at(-1).id).filter(x=>x.id!=='E03').map(x=>[+x.id.slice(1),3]))
const predictions=[
 ['温度不变时，能只靠压缩提高纯理想气体的化学势吗？','能','摩尔体积为正，等温增压使化学势增大。',5],
 ['总压不同的两瓶理想气体，能让同一组分的化学势相等吗？','能','同温、分压相同即可。',8],
 ['只知道温度和分压，能直接套用理想公式算出真实混合气体的化学势吗？','不能','还需要沿总压积分，计算偏摩尔体积偏差的贡献。',14]]
const quizzes=[
 ['气体标准态必须是室温下的真实气体。',false,'在指定温度、标准压力下取纯理想气体作参照。',4],
 ['同温同总压，理想混合气体中某组分的比例减半，它的化学势降低 RT ln 2。',true,'分压减半，化学势变化为 RT ln(1/2) = −RT ln 2。',9],
 ['计算真实混合气体的体积修正时，积分上限取组分分压。',false,'按固定组成沿总压积分到系统总压。',14]]
const keyFor=p=>({3:'amount',4:'axis',5:'delta',6:'delta',7:'frac',8:'amount',9:'frac',10:'axis',11:'edge',12:'addB',13:'kindX',14:'frac',15:'edge'})[p]
const recipe=()=>choice([[0,'纯 B'],[1,'B 占 50%'],[2,'B 占 25%']],'amount',S.amount)
const fmtG=(x,d=1)=>x.toFixed(d).replace('-','−')
function live(u){
 const a=GP.state(S.amount,u),z=S.lock&&GP.state(S.lock.amount,S.lock.phase)
 return '<div class="cn-metrics">'+kpi('总压',fmtG(a.p)+' kPa')+kpi('B 的分压',fmtG(a.b)+' kPa')+kpi('μB − μ°B',fmtG(a.m/1000,3)+' kJ/mol')+'</div>'+hint(z?'锁定　/　分压 '+fmtG(z.b)+' kPa　　与锁定值相比 Δμ = '+fmtG((a.m-z.m)/1000,3)+' kJ/mol':'体积为初始的 '+fmtG(a.h*100)+'%　 /　 分压 = 总压 × 摩尔分数')
}
function lab(){
 return box(status('观察','等温压缩台',btn(S.vector?'三维装置':'切换线稿','vector',S.vector))+
 '<div class="cn-machine" data-drag="cylinder">'+svg(620,263,rotors(S.phase),'class="rig en-fig" aria-label="总压、活塞与分压"')+'</div><div class="ec-live">'+live(S.phase)+'</div>',
 status('操控','300 K　/　理想气体')+recipe()+
 '<div class="cn-phase"><div>'+btn('起点','phase:0')+btn('中途','phase:0.5')+btn('终点','phase:1')+'</div>'+slider('phase',0,1,.001,'压缩进度')+'</div>'+
 '<div class="between">'+btn(playing?'暂停':S.phase===1?'重新演示 ▷':S.phase?'继续演示 ▷':'开始演示 ▷','play',false,'major')+btn('复原','origin')+btn(S.lock?'解锁':'锁定','lock',!!S.lock)+btn('撤销','undo',false,'',airUndo.length?'':'disabled')+'</div>'+hint('左表显示总压，右表按配方换算分压。先锁定纯 B 的起点，再换成 B 占 25% 的样品，压到终点。'))
}
function lessonPage(p){
 if(p===3)return lab()
 const n=st(p),k=keyFor(p),f=S.amount,j=S.kindX,e=S.edge,b=S.axis,P=S.delta,y=S.frac,eps=S.addB,F=fmtG
 let title,art,rows,note,tagNo='',opts
 function show(t,img,a,x,ref='',choices){title=t;art=Array.isArray(img)?ladder(img,n):img;rows=a;note=x[n];tagNo=ref;opts=choices}
 switch(p){
 case 4:show('纯组分 B　/　参照条件',['给定温度 T','标准压力 p°','纯理想气体 B','标准化学势 μ°B(T)'],['T = '+(b?350:300)+' K','p° = 100 kPa','yB = 1，理想气体','μ°B = μ°B('+(b?350:300)+' K)'],['温度由问题指定，切换温度后仍可定义标准态。','100 kPa 是标准压力，不能直接用一个标准大气压替代。','混合物中的每种气体也各自采用纯理想气体参照。','标准化学势随温度而变。后续比较始终在同一温度进行。'],'',['300 K','350 K']);break
 case 5:show('纯理想气体　/　等温',pressurePlot(P,n,false),['μ* = Gₘ*','dμ* = −Sₘ* dT + Vₘ* dp','dT = 0，Vₘ* = RT / p','dμ* = RT dp / p = RT d ln(p/p°)'],['星号表示纯物质。沿用上一节的化学势定义。','对纯物质摩尔吉布斯函数求全微分。','代入理想气体状态方程，p 用 kPa 时摩尔体积用 L/mol。','同样升高一点压力，低压处变化更大。d ln p 表示 dp/p，积分时要写成压力比。'],'1');break
 case 6:show('从标准压力积分',pressurePlot(P,n,true),['μ* − μ° = ∫<sub>p°</sub><sup>p</sup> Vₘ* dq','Δμ = RT ∫<sub>p°</sub><sup>p</sup> dq/q','Δμ = RT ln('+P+'/100)','μ* = μ° + RT ln(p/p°)'],['q 是积分变量，表示途中压力。初态取同温度的标准态。','理想气体的体积随压力改变，不能直接拿终点的体积乘压差。','改用 Pa 时，分子分母都乘 1000，比值不变。','300 K 下相对标准态为 '+F(GP.mu(P))+' J/mol。终压低于标准压力时，有向面积为负。'],'2');break
 case 7:show('同温同体积　/　分压',mixture(200,y,n),['pV = nRT，pB V = nB RT','pB / p = nB / n = yB','pB = '+F(200*y)+' kPa','μB = μ°B + RT ln(pB/p°)'],['上条为等总压的纯气体对照，下条为混合物。分压是 B 单独占据原体积时的压力。','理想混合物中不计分子间作用，B 的化学势等于同温、压力为 pB 的纯理想气体的值。','用分压替换纯气体公式里的压力，标准态仍用纯 B。','这里 μB − μ°B = '+F(GP.mu(200,y))+' J/mol。'],'3');break
 case 8:{
 const z=GP.state(f,1)
 show('两瓶对照　/　300 K',mixture(400,z.y,n,true),['Ⅰ　pB = 100 kPa','Ⅱ　pB = 400 × '+z.y.toFixed(2)+' kPa','μⅡ − μⅠ = RT ln('+z.b+'/100)','μⅡ − μⅠ = '+F(z.m)+' J/mol'],['第一瓶是纯理想气体 B，恰在标准态。','第二瓶总压固定为 400 kPa。试着切换它的配方。','相同组分、同温度，标准化学势抵消。',z.b===100?'两瓶总压相差四倍，分压相等，所以化学势相等。':'第二瓶分压更高。哪一种配方能让两条橙色线段一样长？']);break}
 case 9:show('同温同总压　/　与纯 B 比',mixture(300,y,n),['pB = yB p','μB − μ* = RT ln(pB / p)','μB − μ* = RT ln yB','μB − μ* = '+F(GP.rt*Math.log(y))+' J/mol'],['纯 B 和混合物总压均为 300 kPa。','相减时消去共同的标准化学势。','yB 小于 1 时，对数为负，纯气体极限时为零。','把 yB 从 1 调到 0.5，化学势降低 RT ln 2。趋近零时差值趋向负无穷。']);break
 case 10:show('统一的气体标准态',['给定 T，p = p°','纯 B','检查理想性',b?'真实态仍需修正':'标准态'],['p = p°，yB = 1','RT ln(p/p°) = 0',b?'Vₘ* 一般不等于 RT/p':'Vₘ* = RT/p',b?'μ* − μ° 一般不为零':'μ* − μ° = 0'],['用同一标准态比较两种气体模型。','达到标准压力只保证理想项中的对数为零。','切换模型，观察摩尔体积是否始终等于理想值。','真实气体的标准态是假想的同温、标准压力下的纯理想气体。'],'',['理想气体','真实气体']);break
 case 11:{
 const q=[100,200,400][e]
 show('等温路径　/　纯气体',detour(false,n),['Δμ = I₁ + lim<sub>ε→0⁺</sub> (I₂ + I₃)','I₁ = RT ln('+q+'/100)','I₂ = ∫<sub>p</sub><sup>ε</sup> (RT/q) dq','I₃ = ∫<sub>ε</sub><sup>p</sup> Vₘ*(q) dq'],['虚线连接初末态。实线分段计算，取共同的正压力 ε，再令它趋于零。','先沿理想气体路径从标准压力到目标压力。','保持理想模型，反向降压到 ε。此段积分方向向下限压力移动。','沿真实单气相等温压回。有限 ε 处另有模型切换差，在低压极限消失。'],'',['100 kPa','200 kPa','400 kPa']);break}
 case 12:show('同一下限　/　先合并',areaFig(.1,eps,n),['I₂ = −∫<sub>ε</sub><sup>p</sup> (RT/q) dq','I₃ = ∫<sub>ε</sub><sup>p</sup> Vₘ*(q) dq','I₂ + I₃ = ∫<sub>ε</sub><sup>p</sup> (Vₘ* − RT/q) dq','I₂ + I₃ = '+F(GP.area(400,.1,eps),3)+' J/mol'],['把反向积分改写成负的正向积分，避免分别求两个无穷大。','积分变量 q 是途中压力，两段都用相同的 ε。','示例令体积差恒为 0.10 L/mol，终压 400 kPa。阴影只表示合并后的面积。','减小 ε，积分和趋向 40 J/mol。极限中低压切换差趋零，不把零压当作真实起点。']);break
 case 13:{
 const d=[-.1,0,.1][j]
 show('真实纯气体　/　体积修正',areaFig(d,0,n),['ΔV = Vₘ*(q) − RT/q','I = ∫<sub>0</sub><sup>p</sup> ΔV dq','I = '+F(GP.area(400,d))+' J/mol','μ* = μ° + RT ln(p/p°) + I'],['比较同温同压的真实与理想摩尔体积。','低压下积分理解为极限。这里用常量体积差帮助辨认面积符号。','1 kPa·L = 1 J。若差值沿途变号，需要把正负面积相加。','示例在 400 kPa 下，μ* − μ° = '+F(GP.mu(400)+GP.area(400,d))+' J/mol。'],'4',['负偏差','无偏差','正偏差']);break}
 case 14:show('固定气相组成　/　沿总压走',detour(true,n),['pB = yB p = '+F(400*y)+' kPa','Δμ理想 = RT ln(pB/p°)','I_B = ∫<sub>0</sub><sup>p</sup> (V_B − RT/q) dq','μB = μ°B + RT ln(pB/p°) + I_B'],['按固定的 yB，从该组分的标准态等温进入理想混合物。目标总压 400 kPa。','理想项为 '+F(GP.mu(400,y))+' J/mol。固定配比降压时，d ln(yB q) = dq/q。','再沿真实路径压回。V_B 是途中总压 q 下组分 B 的偏摩尔体积。','对数用分压，积分到总压。拖动配比，积分上限仍为 400 kPa，体积差本身却可能随组成变化。'],'5');break
 case 15:show('用特例检验通式',['真实混合气体',['只留纯 B','体积偏差消失','同时满足两条'][e],['pB = p','组分修正积分为零','pB = p，修正积分为零'][e],['真实纯气体','理想混合气体','理想纯气体'][e]],['μB = μ°B + RT ln(pB/p°) + I_B',['yB = 1','V_B = RT/q','yB = 1，V_B = RT/q'][e],['V_B = Vₘ*','pB = yB p','pB = p'][e],['μ* = μ° + RT ln(p/p°) + I','μB = μ°B + RT ln(pB/p°)','μ* = μ° + RT ln(p/p°)'][e]],['先看组成，再看沿途体积。','纯气体不等于理想气体。','理想混合气体中，偏摩尔体积等于 RT 除以总压。','对照前面的结论，确认对数项和修正项都正确。'],['4','3','2'][e],['纯真实','理想混合','纯理想']);break
 }
 const extra=k==='amount'?recipe():opts?choice(opts.map((v,i)=>[i,v]),k,S[k]):param(k,k==='frac'?'气相摩尔分数':k==='delta'?'终压':'低压下限',k==='delta'?1:.01)
 const pretty=s=>s.replace(/([μpny])B/g,'$1<sub>B</sub>').replace(/μ°B/g,'μ°<sub>B</sub>').replace(/([VI])_B/g,'$1<sub>B</sub>')
 const equations=rows.slice(0,n+1).map((row,j)=>mathBlock(pretty(j===n?row.split(/(Δμ|ΔV|RT|ln|dT|∫)/g).map((v,z)=>z%2?seg(v,v):v).join(''):row),j===n&&n===3?tagNo:'',j===n?'cn-result':'')).join('')
 return box(status(pad(p),title,btn('重置','reset'))+'<div class="en-plate">'+art+'</div>'+extra,status('推演',pad(n+1)+'　/　04')+'<div class="ec-work">'+equations+'</div>'+hint(pretty(note))+controls(p),'ec')
}
