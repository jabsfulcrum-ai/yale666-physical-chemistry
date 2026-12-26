const steps=Object.fromEntries(COPY.filter(x=>x.route||x.id===PLAN.pages.at(-1).id).filter(x=>x.id!=='E03').map(x=>[+x.id.slice(1),3]))
const predictions=[
 ['同温下，向水中加少量乙醇，能使水的分压下降吗？','能','水的液相摩尔分数变小，按拉乌尔定律，水的分压也降低。',4],
 ['能把乙醇的亨利系数直接当成纯乙醇的饱和蒸气压吗？','不能','稀溶液中乙醇分子周围主要是水，纯乙醇中则全是乙醇。',13],
 ['只看水的分压下降，能断定蒸气总压下降吗？','不能','还要算入乙醇的贡献。',18]]
const quizzes=[
 ['溶剂分压降低时，蒸气总压一定降低。',false,'还要看溶质分压增加了多少。',18],
 ['亨利系数按分压除以组成定义。换组成标度要换系数。',true,'单位和数值都要与标度配套。',8],
 ['在富 B 端，稀溶质 A 用亨利定律。',true,'A 的摩尔分数趋于零。',15]]
const keyFor=p=>({3:'amount',4:'dose',5:'bulk',6:'axis',7:'bulk',8:'kindX',9:'gas',10:'air',11:'heat',12:'surface',13:'solute',14:'composition',15:'side',16:'mult',17:'precision',18:'predDose'})[p]
const recipe=()=>choice([[0,'乙醇'],[1,'不挥发'],[2,'弱挥发']],'amount',S.amount)
const fm=(x,d=2)=>x.toFixed(d).replace('-','−')
function live(u){
 const r=RH.state(S.amount,u),z=S.lock&&RH.state(S.lock.amount,S.lock.phase)
 return '<div class="cn-metrics">'+kpi('水分压',fm(r.a)+' kPa')+kpi('溶质分压',fm(r.b)+' kPa')+kpi('总压',fm(r.p)+' kPa')+'</div>'+hint('xB = '+fm(r.x,4)+(z?'　锁定对照　'+fm(z.p)+' kPa':'　 /　 相对纯水 '+fm(r.p-91.3)+' kPa'))
}
function lab(){
 return box(status('观察','蒸气分压比较仪',btn(S.vector?'三维装置':'切换线稿','vector',S.vector))+
 '<div class="cn-machine" data-drag="cylinder">'+svg(620,263,rotors(S.phase),'class="rig en-fig" aria-label="分压与总压"')+'</div><div class="ec-live">'+live(S.phase)+'</div>',
 status('操控','97.11 ℃　/　稀溶液')+recipe()+
 '<div class="cn-phase"><div>'+btn('纯水','phase:0')+btn('中途','phase:0.5')+btn('终点','phase:1')+'</div>'+slider('phase',0,1,.001,'配液进度')+'</div>'+
 '<div class="between">'+btn(playing?'暂停':S.phase===1?'重新演示 ▷':S.phase?'继续演示 ▷':'开始演示 ▷','play',false,'major')+btn('复原','origin')+btn(S.lock?'解锁':'锁定','lock',!!S.lock)+btn('撤销','undo',false,'',airUndo.length?'':'disabled')+'</div>'+hint('由左到右依次为水、溶质和合计读数。量程各异，不能直接比较指针角度。乙醇采用例题参数，另两组为对照模型。'))
}
function lessonPage(p){
 const k=keyFor(p),n=st(p),i=p===14?S.component:S[k],j=S.kindX,F=fm,x=(p===18?S.predDose:S.dose)/1000,r=RH.state(0,x/.02),b=S.bulk/10
 if(p===3)return lab()
 let title,art,rows,note,tagNo='',opts
 function show(t,img,eq,notes,buttons,ref=''){title=t;art=Array.isArray(img)?ladder(img,n):img;rows=eq;note=notes[n];opts=buttons;tagNo=ref}
 switch(p){
 case 4:show('拉乌尔　/　97.11 ℃',['纯水　91.3 kPa','xB = '+F(x,3),'xA = '+F(1-x,3),'水分压　'+F(r.a,3)+' kPa'],['xA + xB = 1','pA / pA* = xA','ΔpA = pA* − pA = pA*xB','pA = pA*xA = '+F(r.a,3)+' kPa'],['盐水的蒸气压较低，启发了同温下的比较。','拉乌尔在 1886—1890 年研究稀溶液，得到这个溶剂关系。','这里定义的是正的降低量。溶质能否挥发并不改变此近似。','星号指同温纯溶剂。式中用液相摩尔分数，有限稀度下近似成立。'],null,'1');break
 case 5:show('质量摩尔浓度',['取水 1 kg','加入 '+F(b,1)+' mol 乙醇','MA = 0.018015 kg/mol','xB = '+F(RH.fromB(b),6)],['bB = nB / mA = '+F(b,1)+' mol/kg','nA = mA / MA','xB = bB / (1/MA + bB)','xB = MA bB / (1 + MA bB)'],['分母只称溶剂，单位用 kg。','水的摩尔质量也要用 kg/mol。','从 xB = nB / (nA + nB) 出发，分子和分母同除以溶剂质量。','这是二组分精确关系。组成不变时，升温不改变 bB。']);break
 case 6:{
 const V=i?1.05:1,c=1/V,rho=1.046069/V
 show('物质的量浓度',['1 kg 水与 1 mol 乙醇','假设体积 '+F(V)+' L','密度 '+F(rho,5)+' kg/L','xB = '+F(RH.fromC(c,rho),6)],['cB = nB/V = '+F(c,5)+' mol/L','mA = ρV − MB nB','nA / V = (ρ − MB cB) / MA','xB = MA cB / [ρ + (MA − MB)cB]'],['体积取溶液总体积。也可用 mol/m³ 表示浓度。','溶液质量减去乙醇质量，MB = 0.046069 kg/mol。','液体受压的体积变化较小，温度引起的变化可能不可忽略。','用 nB/V 除以总物质的量浓度。体积增加，浓度下降，组成不变。'],['膨胀前','膨胀后']);break}
 case 7:{
 const z=.018015*b
 show('稀释近似',['bB = '+F(b,1)+' mol/kg','精确　'+F(RH.fromB(b),6),'近似　'+F(z,6),'相对高估　'+F(100*z)+' %'],['xB = MA bB / (1 + MA bB)','MA bB ≪ 1　⇒　xB ≈ MA bB','ρ → ρA，(MA − MB)cB → 0','xB ≈ MA bB ≈ MA cB / ρA'],['拖动比较数值。高浓度端仅用来检验换算误差。','忽略分母中的小量，使结果偏大。','体积标度要同时检查密度和浓度修正。','ρA 为纯溶剂密度。精度要求越高，越应检查被略去的量。']);break}
 case 8:{
 const h=['xB','bB','cB'][j],K=['kx','kb','kc'][j]
 show('亨利　/　1803 年',['固定温度与溶剂','选定标度　'+h,['无量纲','mol/kg','mol/m³'][j],['Pa','Pa·kg/mol','Pa·m³/mol'][j]],['pB = kx xB','xB ≈ MA bB ≈ MA cB / ρA',['kx = pB / xB','kb ≈ kx MA','kc ≈ kx MA / ρA'][j],'pB = '+K+' '+h],['稀溶液中，挥发性溶质的平衡分压与组成近似成正比。','同一杯溶液，只换横轴标度。','把换算式代回，合并组成前的系数。左下列出系数单位。','同一分压分别除以摩尔分数、质量摩尔浓度或浓度，得到不同的系数。'],['摩尔分数','质量标度','体积标度'],'2'+'abc'[j]);break}
 case 9:{
 const g=S.gas,s=S.solvent,h=RH.table[s][g],v=RH.gas(s,g,100)
 show('表 4.5.1　/　25 ℃',gasTable(g,s),['pB = 100 kPa = 0.0001 GPa',RH.gases[g]+'　/　'+(s?'苯':'水'),'kx = '+(h==null?'未列出':h+' GPa'),v==null?'缺数据，不能由表求解':'xB ≈ '+F(v*1e6,2)+' × 10⁻⁶'],['1 GPa = 10⁹ Pa。示例取相同气体分压。','拖动表下滑块选择气体，再切换溶剂。','横线表示原表未列数值，不代表零。','同温、同分压下，按本书定义，系数越小，溶解量越大。']);break}
 case 10:{
 const P=S.air
 show('干空气　/　25 ℃',['只考虑氮与氧','干气分压之和 '+P+' kPa','氮分压 '+F(.79*P)+' kPa','氧分压 '+F(.21*P)+' kPa'],['pN₂ = 0.79 p，pO₂ = 0.21 p','xN₂ ≈ '+F(RH.gas(0,1,.79*P)*1e6,3)+' × 10⁻⁶','xO₂ ≈ '+F(RH.gas(0,2,.21*P)*1e6,3)+' × 10⁻⁶','xN₂ / xO₂ ≈ '+F(.79*4.4/(.21*8.68))],['p 为扣除水蒸气后的压力。近似取氮氧比例 79∶21。','氮气用 8.68 GPa，代入氮气分压。','氧气用 4.40 GPa。两种溶质都很稀时分别计算。','一起加压时两者溶解量都增大，比例不变。']);break}
 case 11:show('温度效应　/　示意',['同种气体与溶剂','假设升温使系数增至两倍',i?'固定液相组成':'固定气相分压',i?'平衡分压增大':'溶解量减小'],['p₁ = k₁ x₁','p₂ = k₂ x₂，k₂ = 2 k₁',i?'x₂ = x₁':'p₂ = p₁',i?'p₂ = 2 p₁':'x₂ = x₁ / 2'],['溶解度还可用单位体积溶剂中溶入的气体折算到标准状况的体积表示。','许多气体在水中升温时系数增大，倍数为假设值。','比较前明确保持什么不变。','这是假设系数增大后的推论。具体温度关系要查该体系数据。'],['固定分压','固定组成']);break
 case 12:show('溶剂 A　/　微观解释',neighbours(false,n,i),['A 的近邻主要是 A','单位面积 A 的数目 ∝ xA','蒸发速率 ∝ xA，凝结速率 ∝ pA',i?'pA ≈ pA*xA':'xA = 1，pA = pA*'],['浅色圆点代表 A。比较加入少量 B 前后的分子环境。','在简化图像中，单个 A 的逸出概率近似不变。','单位时间内的蒸发和凝结在动态平衡时相等。','用纯 A 端点确定比例系数，即同温饱和蒸气压。'],['纯溶剂','稀溶液']);break
 case 13:show('溶质 B　/　微观解释',neighbours(true,n,i),[i?'近邻作用　B 与 B':'近邻作用　A 与 B',i?'纯 B：xB = 1':'稀 B：蒸发速率 ∝ xB','平衡时凝结速率 ∝ pB',i?'纯液体　pB = pB*':'稀溶质　pB ≈ kx xB'],['橙色为 B。比较同一个分子在两种环境中的近邻。','足够稀时，少量改变组成几乎不改变单个 B 的逸出概率。','平衡时蒸发与凝结速率相等，各自仍在进行。','一般 kx ≠ pB*。若温度高于 B 的临界温度，纯 B 甚至没有饱和蒸气压。'],['稀溶质','纯液体']);break
 case 14:{
 const X=S.composition/100,h=i?'B':'A',v=i?X:1-X,P=i?90:60
 show('图 4.5.1　/　示意 · kPa',diagram(X,i),['x'+h+' = '+F(v),'拉乌尔　'+F(P*v)+' kPa','亨利　'+F(P*Math.exp(.45)*v)+' kPa','模型曲线　'+F(RH.curve(X)[i])+' kPa'],['左端是纯 A，右端是纯 B。橙线突出所选组分。','长虚线经过纯组分端点。向中间延长仅作参照。','点线与该组分无限稀释端相切。系数由斜率的绝对值给出。','实际体系须测量。示意曲线满足两端规律，中段偏离直线。']);break}
 case 15:{
 const a=i?'B':'A',d=i?'A':'B'
 show('极限　/　交换角色',['富 '+a+' 端','溶剂　'+a,'溶质　'+d,'检验适用范围'],['x'+a+' → 1，x'+d+' → 0','p'+a+' / x'+a+' → p'+a+'*','p'+d+' / x'+d+' → kx,'+d,'kx,'+d+' 一般不等于 p'+d+'*'],['二组分完全互溶，左右两端都能找到稀溶液。','接近纯态时，溶剂用拉乌尔定律。','接近无限稀释时，溶质用亨利定律。','严格关系取极限。两组分性质越接近，近似可用范围通常越宽。'],['富 A 端','富 B 端']);break}
 case 16:{
 const m=100*S.mult
 show('例 4.5.1　/　乙醇水溶液',['取样量 '+F(m,0)+' g','水 '+F(.97*m,1)+' g','乙醇 '+F(.03*m,1)+' g','同除以总质量'],['wB = 0.03，wA = 0.97','nB = '+F(.03*m,1)+' / 46.069 mol','nA = '+F(.97*m,1)+' / 18.015 mol','xB = nB / (nA + nB) ≈ '+F(RH.ethanol(.03),5)],['取 100 g 为基准，也可用下方滑块成倍改变取样量。','乙醇摩尔质量为 46.069 g/mol。','水摩尔质量为 18.015 g/mol。','总质量约去，xB 由 wB/MB 除以两项 w/M 之和得到。']);break}
 case 17:{
 const X=i?RH.ethanol(.03):.01195,A=91.3*(1-X),B=101.325-A
 show('例 4.5.1　/　反求系数',portions(A,B,n),['xB = '+F(X,i?8:5)+'，p = 101.325 kPa','pA = 91.3 (1 − xB) ≈ '+F(A,5),'pB = p − pA ≈ '+F(B,5),'kx = pB / xB ≈ '+F(B/X,2)+' kPa'],['97.11 ℃ 下纯水饱和蒸气压 91.3 kPa。','水是溶剂，用拉乌尔定律。分压单位为 kPa。','取气相分压之和，剩余的是乙醇的贡献。','教材先将 xB 保留到 0.01195，再将系数取为约 930 kPa。'],['教材舍入','保留中间值']);break}
 case 18:show('例 4.5.1　/　预测总压',portions(r.a,r.b,n),['xB = '+F(x,3)+'，xA = '+F(1-x,3),'pA ≈ 91.3 xA = '+F(r.a,3)+' kPa','pB ≈ 930 xB = '+F(r.b,3)+' kPa','p = pA + pB ≈ '+F(r.p,1)+' kPa'],['题设新溶液给的是摩尔分数 0.02，可直接代入。滑块最右为题设。','同温，纯水的饱和蒸气压不变。','沿用同温、同溶剂的稀溶液系数。','在这个稀溶液模型中，930 > 91.3，乙醇分压的增量超过水分压的降幅。']);break
 }
 const range=(name,label)=>slider(name,limits[name][0],limits[name][1],name==='mult' ? .1 : 1,label)
 const extra=p===9?choice([[0,'水'],[1,'苯']],'solvent',S.solvent)+range('gas','选择气体'):p===14?choice([[0,'组分 A'],[1,'组分 B']],'component',i)+range(k,'液相 B 摩尔分数'):opts?choice(opts.map((v,t)=>[t,v]),k,S[k]):range(k,({bulk:'质量摩尔浓度',dose:'乙醇摩尔分数',predDose:'乙醇摩尔分数',air:'干气压力',mult:'取样倍数'})[k])
 const pretty=s=>s.replace(/([xpnbcwmM])([AB])/g,'$1<sub>$2</sub>').replace(/([p])<sub>([AB])<\/sub>\*/g,'$1<sub>$2</sub><sup>∗</sup>').replace(/k([xbc])(,[AB])?/g,'k<sub>$1$2</sub>').replace(/ρA/g,'ρ<sub>A</sub>')
 const equations=rows.slice(0,n+1).map((row,j)=>mathBlock(j===n?row.split(/(xA|xB|pA\*?|pB\*?|nB|MA|bB|cB|kx)/g).map((v,t)=>t%2?seg(v,pretty(v)):pretty(v)).join(''):pretty(row),j===n&&n===3?tagNo:'',j===n?'cn-result':'')).join('')
 return box(status(pad(p),title,btn('重置','reset'))+'<div class="en-plate">'+art+'</div>'+extra,status('推演',pad(n+1)+'　/　04')+'<div class="ec-work">'+equations+'</div>'+hint(pretty(note))+controls(p),'ec')
}
