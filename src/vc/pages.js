const steps=Object.fromEntries(COPY.filter(x=>x.route||x.id===PLAN.pages.at(-1).id).filter(x=>x.id!=='E03').map(x=>[+x.id.slice(1),3]))
const predictions=[['在恒压下加热，能让原本互溶的两种液体分层吗？','能','有低会溶点时，升温可以进入分层区。',8],['已知总组成和三相温度，能唯一确定三相的量吗？','不能','汽化量不同，总组成和温度仍可相同。',16],['两种不互溶液体能在低于各自沸点时一起沸腾吗？','能','两种饱和分压相加，可更早达到外压。',21]]
const quizzes=[['两层共存时，增加 B 一定使两层都变得更富 B。',false,'恒温恒压下，先改变的是相量。',4],['若 G 在两液相组成之外，受热时有一层可以增多。',true,'中间点转变为两端的相，另一液层增加。',19],['共沸汽化时，起初量较少的一层总先耗尽。',false,'还要比较两层实际的消耗比。',23]]
const keyFor=p=>p>=4&&p<=24?'d'+({5:4,23:22}[p]||p):null
const fm=(v,d=2)=>((Math.abs(v)<1e-12?0:v).toFixed(d)).replace('-','−')
const model=VC,modes=['B 占 55%','B 占 40%','B 占 25%'],temperatures={8:[14,24,50],9:[55,120,220],10:[130,195,250]}
function live(u){
 const z=model.state(S.amount,u),a=S.lock&&model.state(S.lock.amount,S.lock.phase)
 return '<div class="cn-metrics">'+measure(z).map(([key,val])=>kpi(key,val)).join('')+'</div>'+hint(a?'锁定 · '+modes[S.lock.amount]+'　'+a.read:'自拟模型　/　层高示意质量比　/　橙点表示 B')
}
function lab(){
 return box(status('观察','分层平衡釜',btn(S.vector?'三维装置':'切换线稿','vector',S.vector))+
 '<div class="cn-machine" data-drag="cylinder">'+svg(620,263,rotors(S.phase),'class="rig en-fig" aria-label="分层平衡釜"')+'</div><div class="ec-live">'+live(S.phase)+'</div>',
 status('总组成','B 的质量分数')+choice(modes.map((x,i)=>[i,x]),'amount',S.amount)+
 '<div class="cn-phase"><div>'+btn('起点','phase:0')+btn('半程','phase:0.5')+btn('终点','phase:1')+'</div>'+slider('phase',0,1,.0001,'升温进度')+'</div>'+
 '<div class="between">'+btn(playing?'暂停':S.phase===1?'重新演示 ▷':S.phase?'继续演示 ▷':'开始演示 ▷','play',false,'major')+btn('复原','origin')+btn(S.lock?'解锁':'锁定','lock',!!S.lock)+btn('撤销','undo',false,'',airUndo.length?'':'disabled')+'</div>'+hint('右表显示两层中 B 的质量分数之差。单液相时右表归零。'))
}
function lessonPage(p){
 if(p===3)return lab()
 const n=st(p),k=keyFor(p),i=S[k],F=fm
 let title=COPY[p-1].en,art,rows,note,notes,extra
 const show=(pic,...eq)=>{art=Array.isArray(pic)?ladder(pic,n):pic;rows=eq}
 const adjust=unit=>param(k,unit,10**-limits[k][2])
 const pick=(...labels)=>choice(labels.map((s,j)=>[j,s]),k,i)
 const feed=[.32,.56,.64][S.d15]
 switch(p){
 case 4:{
 extra=adjust('总组成 w / %')
 const c=model.layers(i/100,25)
 notes=['将两种组分记作 A、B。横轴从左到右，B 的质量分数增大。','固定外压，液液平衡还可选一个温度。','再定温，水平线与两条溶解度曲线相交。','两层互相饱和，称为共轭溶液。试移动总组成，看两端是否移动。']
 show(layerPlot(c),'温度固定在 25 °C','F = 2 − 2 + 1 = 1','两端　'+pct(c.x)+'、'+pct(c.y),'总组成 w = '+pct(c.z));break}
 case 5:{
 extra=adjust('总组成 w / %')
 const c=model.layers(i/100,25),m=100*c.h
 notes=['以 m 表示富 B 层的克数。共 100 g，富 A 层有 100 − m 克。','两层中的 B 加起来，就是全部的 B。','移项后除以两端组成差，得到富 B 层质量。','分别靠近两个端点，确认靠近哪层，哪层质量就大。']
 show(columns('两层质量　/　g',['富 A 层','富 B 层'],[100-m,m],1),'B 共 '+F(i,1)+' g','0.10(100 − m) + 0.70m = '+F(i,1),'m = ('+F(i,1)+' − 10) / 0.60','富 B 层　'+F(m)+' g');break}
 case 6:{
 extra=adjust('温度 t / °C')
 const c=model.layers(S.d4/100,i),r=S.d4>40?'富 A 层先消失':S.d4<40?'富 B 层先消失':'两层组成趋同'
 notes=['同一份试样升温，系统点沿竖线移动。','两相组成趋近，试样的总组成仍不变。','到达边界后，只剩一个液相。边界由自拟抛物线给出。','检查总组成在峰左还是峰右。正对峰顶时另看下一幕。']
 show(layerPlot(c),'总组成　'+pct(c.z),c.two?pct(c.x)+' 至 '+pct(c.y):'单液相　'+pct(c.z),'边界温度约 '+F(c.cloud)+' °C',r);break}
 case 7:{
 extra=adjust('温度 t / °C')
 const c=model.layers(.4,i)
 notes=['总组成取峰顶对应的临界组成。','观察水平线的长度，临界点两端合一。','对称模型才给出这一条等质量路径。','继续加热到峰顶以上，任意组成均可互溶。']
 show(layerPlot(c),'临界组成　40%',c.two?'两端相差 '+F((c.y-c.x)*100)+' 个百分点':'两相区已结束',c.two?'两层质量比　1 ∶ 1':'只存在一个液相','高会溶温度　65 °C');break}
 case 8:{
 extra=pick(...temperatures[p].map(t=>t+' °C'))
 notes=['水为 A，三乙胺为 B。示例固定在图中竖线。','留意这条曲线向上开口。','从低温端升温，穿过边界后形成两层。','高温时仍须检查组成是否在两支曲线之间。']
 show(gaps(p,i),'水 + 三乙胺','低会溶温度　18.6 °C','所选温度　'+temperatures[p][i]+' °C',i?'该配比形成两层':'任意配比均互溶');break}
 case 9:{
 extra=pick(...temperatures[p].map(t=>t+' °C'))
 notes=['水为 A，烟碱为 B。这里把分层区简画成封闭环。','下端是低会溶点。','上端是高会溶点。','保持竖线对应的组成，依次穿过下、上两条边界。']
 show(gaps(p,i),'水 + 烟碱','低会溶温度　61 °C','高会溶温度　210 °C',temperatures[p][i]+' °C　'+(i===1?'环内两液相':'环外单液相'));break}
 case 10:{
 extra=pick(...temperatures[p].map(t=>t+' °C'))
 notes=['这里横轴换成摩尔分数。两条曲线分属两个分层区。','下方拱顶是高会溶点。','上方谷底是低会溶点。','中间温区所有配比都互溶。上下两区是否分层还要看组成。']
 show(gaps(p,i),'苯 + 硫','下方峰顶　163 °C','上方谷底　230 °C',temperatures[p][i]+' °C　'+(i===1?'完全互溶':'此配比分层'));break}
 case 11:{
 extra=pick('固定温度','固定压力')
 notes=['气相也要计入相数。记组分数为 C，相数为 P。','三相平衡只有一个独立强度变量。',i?'恒压时三相温度随之确定。':'恒温时平衡压力也已确定。','固定温度或压力后，各相组成已定，各相的量仍可改变。']
 show(['两种组分','两层液体和一种气相',i?'另固定外压':'另固定温度','三相点由此确定'],'C = 2，P = 3','F = C − P + 2 = 1',i?'给定 p，确定 T':'给定 T，确定 p','剩余自由度为 0');break}
 case 12:{
 extra=pick('G 在中间','G 在外侧')
 notes=['L₁、L₂ 代表两个液相，G 代表蒸气。以下组成均为自拟值。','按横坐标从小到大排好三个相点。','转变前后 B 守恒，居中点的组成是两侧点的加权平均。','冷却时方向相反。两个图用的组成基准不同，各自在同一基准下守恒。']
 show(orderBar(i,null,n),i?'G < L₁ < L₂':'L₁ < G < L₂',i?'居中的是 L₁':'居中的是 G',i?'G 和 L₂ 可配成 L₁':'L₁ 和 L₂ 可配成 G',i?'加热　L₁ → G + L₂':'加热　L₁ + L₂ → G');break}
 case 13:{
 extra=pick('泡点线','露点线','叠加')
 notes=['P、Q 分别取纯水和纯正丁醇的沸点。','实线从两侧纯物质沸点通向两个液相点。','切到露点线，虚线从两侧汇入气相点 G。','在三相线附近，左侧气相与富水液层平衡，右侧与富醇液层平衡。']
 show(vlPlot(i),'纯水 100 °C，醇约 118 °C','L₁ 为 8%，L₂ 为 70%','气相 G 为 56%','共沸温度　92 °C');break}
 case 14:{
 extra=adjust('生成蒸气 / g')
 notes=['以 m 表示消耗的富醇层克数。','蒸气里的醇来自两层，先列醇的质量守恒。','消去总质量项，左臂除以全长。','另一层贡献剩余质量。两层消耗比等于对侧臂之比。']
 show(orderBar(false,null,n),'蒸气质量 M = '+i+' g','0.08(M − m) + 0.70m = 0.56M','m = M × 48 / 62 = '+F(i*48/62)+' g','富水层消耗 '+F(i*14/62)+' g');break}
 case 15:{
 extra=pick('投料 32%','投料 56%','投料 64%')
 const c=model.boil(feed,0)
 notes=['橙色靶心是总组成，G 是共沸蒸气的组成。','沿三相线左、右端做液液杠杆计算。','再比较两层初始质量比与消耗比 14 ∶ 48。','气相点左侧富醇层先耗尽。右侧则相反。']
 show(orderBar(false,feed,n),'以 100 g 液体为基准','富水层　'+F(100*c.water)+' g','富醇层　'+F(100*c.organic)+' g',['富醇层先耗尽','两层同时耗尽','富水层先耗尽'][i]);break}
 case 16:{
 extra=adjust('平台进度 / %')
 const c=model.boil(feed,i/100)
 notes=['从第 15 幕选择的配料出发，在 92 °C 延续汽化。','每增 1 g 蒸气，两层按 14 ∶ 48 减少。','横轴为质量分数，因此用克数衡量相量。','总量始终为 100 g。相量为零就表示该相已消失或尚未出现。']
 show(columns('投料 '+pct(feed)+'　/　质量 g',['富水层','富醇层','蒸气'],[c.water*100,c.organic*100,c.vap*100],2),'平台最多汽化 '+F(c.end*100)+' g','已生成 '+F(100*c.vap)+' g 蒸气','两层共余 '+F((1-c.vap)*100)+' g','液体 + 蒸气 = 100 g');break}
 case 17:{
 extra=adjust('温度 t / °C')
 const c=model.path(feed,i)
 notes=['从三相平台的末端开始。沿竖线保持总组成，温度才再次升高。','留意剩余的液层在图的哪一侧。','系统点触及露点线时，最后一滴液体消失。','再往上只有气相。回第 15 幕改成 56%，看看平台末端还有没有液体。']
 show(vlPlot(2,feed,i),'总组成　'+pct(feed),c.f===1?'单气相':c.right?'气相 + 富醇层':'气相 + 富水层','露点约 '+F(c.dew)+' °C','气相质量占 '+pct(c.f));break}
 case 18:{
 extra=pick('液液边界','高压下叠加')
 notes=['下方拱顶表示高会溶点。图中仅比较高低次序。','加压使泡点上移，液液边界变化较小。','切到叠加图，最低泡点已高过高会溶温度。','两块区域之间有单液相区。最低点只涉及气液两相。']
 show(topology('high',i),'压力增大','泡点升高','最低泡点 > 高会溶温度','先合层，后沸腾');break}
 case 19:{
 extra=adjust('消耗 L₁ / mol')
 notes=['本图横轴为摩尔分数。G、L₁、L₂ 依次取 0.15、0.40、0.80。','气体 G 更贫 B，余下的 B 必须进入更富 B 的 L₂。','生成气量占比等于右侧臂除以全长。','检查两种产物物质的量之和，再逆向读冷却过程。']
 show(topology('side',0),'加热　L₁ → G + L₂','气量占比 = (80 − 40) / 65','产生气 '+F(i*40/65)+' mol','增加 L₂ '+F(i*25/65)+' mol');break}
 case 20:{
 extra=pick('部分互溶','溶解度小','完全不溶')
 notes=['先找三相线上两个液相点。','溶解度减小时，两个端点各自趋向纯组分。','完全不互溶时，两条泡点支线退到两侧的轴上。','极限图内有四区。下方两液相，上方气相，两翼各有一个气液区。']
 show(topology('limit',i),'横轴　B 的摩尔分数','左端 '+[.18,.08,0][i]+'　右端 '+[.82,.92,1][i],'不互溶极限　0 和 1','A(液) + B(液) ⇌ 气');break}
 case 21:{
 extra=pick('水','氯苯','两液共存')
 notes=['各自沸腾时，纯液饱和蒸气压等于外压。','两液同时存在时，每种组分在自己的纯液相上达到饱和。','每个分压都比外压低，但相加后能达到外压。','共同沸腾所需温度就低于两个纯液的沸点。']
 show(columns('常压下的沸点　/　°C',['水','氯苯','共沸'],[100,130,91],i,0),'外压 101.325 kPa',['p_A* = p','p_B* = p','p_A* + p_B* = p'][i],'沸点约 '+[100,130,91][i]+' °C','91 °C < 100 °C < 130 °C');break}
 case 22:{
 extra=adjust('水的量 / mol')
 notes=['B 固定为 1 mol，另取自拟的饱和分压。','理想气相中，分压除以总压给出摩尔分数。','只要两层均在，改变加入的水量不改变共沸气相组成。','冷凝前，要区分总体组成和气相组成。']
 show(columns('共沸起点　/　B 的摩尔分数',['总组成','气相'],[1/(i+1),.25],1,3),'p = 75 + 25 = 100 kPa','y_B = p_B* / p','y_B = 25 / 100 = 0.25','总组成　'+F(1/(i+1),3));break}
 case 23:{
 extra=adjust('水的量 / mol')
 const g=Math.min(i/.75,4)
 notes=['水为 A。共沸时每 1 mol 蒸气消耗 0.75 mol 水和 0.25 mol B。','分别用存量除以气相摩尔分数。','较小的结果决定共沸阶段的最大气量。','试将水调到 2 mol。水虽多于 B，但消耗得更快。']
 show(columns('平台终点　/　物质的量 mol',['余水','余 B','蒸气'],[i-.75*g,1-.25*g,g],2),'消耗比 A ∶ B = 3 ∶ 1','水可供 '+F(i/.75)+' mol 蒸气','B 可供 4 mol 蒸气',i<3?'水先耗尽':i===3?'两者同时耗尽':'B 先耗尽');break}
 case 24:{
 extra=pick('共沸','冷凝','分层')
 notes=['水在较低的温度就能提供可观的蒸气分压。','难溶于水的高沸点物质也要能贡献一定的分压。','蒸气冷凝后，水与有机液体再次分层。','可用较低温度分离热敏物质。留意有机层未必在上面。']
 show(steam(i),'两种液体近似不互溶','两种蒸气共同提供压力','共沸温度低于各自沸点','冷凝 → 分层 → 分离');break}
 }
 note=notes[n]
 const pretty=s=>s.replace(/_([A-Za-z₀-₉]+)/g,'<sub>$1</sub>').replace(/\^([αβγδ])/g,'<sup>$1</sup>')
 const equations=rows.slice(0,n+1).map((row,j)=>{
  const seen=new Map()
  const text=j===n?row.split(/([A-Za-zα-ωΑ-Ω]+(?:_[A-Za-z0-9]+|[₀-₉ᵣᵢᵥₐₓ]+)?[²³]?)/g).map((v,t)=>{
   if(t%2===0)return pretty(v)
   const count=seen.get(v)||0;seen.set(v,count+1)
   return seg(v+count,pretty(v))
  }).join(''):pretty(row)
  return mathBlock(row.length>20?'<span class="'+(row.length>26?'eq-long':'eq-wide')+'">'+text+'</span>':text,'',j===n?'cn-result':'')
 }).join('')
 return box(status(pad(p),title,btn('重置','reset'))+'<div class="en-plate">'+art+'</div>'+extra,status('推演',pad(n+1)+'　/　04')+'<div class="ec-work">'+equations+'</div>'+hint(pretty(note))+controls(p),'ec')
}
