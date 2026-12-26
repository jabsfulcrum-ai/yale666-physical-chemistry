const steps=Object.fromEntries(COPY.filter(x=>x.route||x.id===PLAN.pages.at(-1).id).filter(x=>x.id!=='E03').map(x=>[+x.id.slice(1),3]))
const model=YE,modes=["脂肪酸","饱和酯","醇"]
const fm=(v,d=2)=>((Math.abs(v)<1e-12?0:v).toFixed(d)).replace('-','−')
function live(u){
 const z=model.state(S.amount,u),a=S.lock&&model.state(S.lock.amount,S.lock.phase)
 return '<div class="cn-metrics">'+measure(z).map(([key,val])=>kpi(key,val)).join('')+'</div>'+hint(a?'锁定 · '+modes[S.lock.amount]+'　'+a.read:'槽宽 10 cm　/　紧密面积 '+fm(z.tight,2)+' cm²')
}
function lab(){
 return box(status('观察','单分子膜压缩槽',btn(S.vector?'三维装置':'切换线稿','vector',S.vector))+
 '<div class="cn-machine" data-drag="cylinder">'+svg(620,263,rotors(S.phase),'class="rig en-fig" aria-label="单分子膜压缩槽"')+'</div><div class="ec-live">'+live(S.phase)+'</div>',
 status('切换','长链分子的类别')+'<div class="va-labels">'+choice(modes.map((x,i)=>[i,x]),'amount',S.amount)+'</div>'+
 '<div class="cn-phase"><div>'+btn('起点','phase:0')+btn('1/4','phase:0.25')+btn('半程','phase:0.5')+btn('3/4','phase:0.75')+btn('终点','phase:1')+'</div>'+slider('phase',0,1,.0001,'将挡板推至紧密排列')+'</div>'+
 '<div class="between">'+btn(playing?'暂停':S.phase===1?'重新演示 ▷':S.phase?'继续演示 ▷':'开始演示 ▷','play',false,'major')+btn('复原','origin')+btn(S.lock?'解锁':'锁定','lock',!!S.lock)+btn('撤销','undo',false,'',airUndo.length?'':'disabled')+'</div>'+hint('假设 0.100 μmol 分子全部留在单层。几何压缩只比较占地，无法从这里读出临界胶束浓度。'))
}

const predictions=[["理想稀溶液增浓时张力下降，能判断溶质正吸附吗？","能","浓度增大时张力下降，斜率为负。",9],["能直接把松散膜的平均可用面积当作分子横截面吗？","不能","还包含空隙。",12],["能只看单层压缩槽读出 CMC 吗？","不能","它没有模拟体相聚集。",17]]
const quizzes=[["吉布斯分界面使溶剂表面过剩量为零。",true,"本节以此为选面约定。",6],["水中正常胶束的疏水尾朝外。",false,"疏水尾倾向聚在内部。",17],["HLB 值较高通常表示亲水性较强。",true,"常适于水包油体系。",20]]
const controlsByScene={"4":"set4","5":"set5","6":"set6","7":"set7","8":"set8","9":"set9","10":"set10","11":"set11","12":"set12","13":"set13","14":"set14","15":"set15","16":"set16","17":"set17","18":"set18","19":"set19","20":"set20","21":"set21","22":"set22","23":"set23"}
function contents(p,i,n,options,value,show){
 switch(p){
 case 4:{options(...["升高","缓降","骤降"]);const g=graph('张力与浓度','相对浓度','相对张力',0,1,0,1),f=x=>[.7+.18*x,.7-.4*x,.2+.5*Math.exp(-12*x)][i];show(g.draw(g.series(f,signal),'定性比较，起点取同一溶剂'),[(['盐类','低级醇','长链表面活性剂'][i]),(i?'张力下降':'张力升高'),(i?'表面富集':'表面亏缺'),"表面活性看 −dγ/dc"],["比较水溶液。","方向由斜率决定。","与体相比较。","限定比较条件。"]);break}
 case 5:{value("总量 / μmol");const x=i-10;show(bars('假想体相与实测总量',['液相','气相','实测'],[9,1,i],12,'单位 μmol',1),["nᵅ = Vᵅcᵅ，nᵝ = Vᵝcᵝ","nᵅ + nᵝ = 10 μmol",('nˢ = '+fm(x,1)+' μmol'),('Γ = '+fm(x/2,2)+' μmol/m²')],["两侧均匀延伸。","合计参照量。","总量减参照量。","取面积二平方米。"]);break}
 case 6:{options(...["偏下","等面积","偏上"]);const t=5+i;show(bars('溶剂量的比较',['真实','参照'],[6,t],8,'单位相同，忽略气相',1),["n₁ˢ = n₀₁ − c₁hₛA",('溶剂过剩量 '+(6-t)),(i===1?'Γ₁ = 0':'还要移动分界面'),"Γ₂ = n₀₂/A − c₂hₛ"],["设横截面恒定。","高度改变参照量。","找等面积位置。","同一高度算溶质。"]);break}
 case 7:{options(...["内能","熵","吉布斯函数"]);const x=['U','S','G'][i];show(flow(COPY[p-1].title,["系统总量","减去两侧均匀体相","留下界面贡献","恒温恒压写出微分"],n),[(x+'ˢ = '+x+' − '+x+'ᵅ − '+x+'ᵝ'),"dGˢ = −SˢdT + Vˢdp + γdA + Σμⱼdnⱼˢ","dT = 0，dp = 0","dGˢ = γdA + Σμⱼdnⱼˢ"],["定义过剩量。","考虑可变组成。","固定温压。","留下两类项。"]);break}
 case 8:{options(...["面积项","组成项"]);;show(flow(COPY[p-1].title,["按比例放大","对乘积微分","减去基本微分式","除以界面面积"],n),["Gˢ = γA + Σμⱼnⱼˢ",(i?'d(μn) = μdn + ndμ':'d(γA) = γdA + Adγ'),"Adγ + Σnⱼˢdμⱼ = 0","dγ = −Γ₁dμ₁ − Γ₂dμ₂"],["固定强度量时积分。","允许各因子改变。","消去公共项。","得到表面相约束。"]);break}
 case 9:{options(...["活度","稀溶液"]);;show(flow(COPY[p-1].title,["取溶剂过剩为零","化学势改用活度","用对数微分","选择适用形式"],n),["dγ = −Γ₂dμ₂","dμ₂ = RT d ln a₂","Γ₂ = −(a₂/RT)dγ/da₂",(i?'Γ = −(c/RT)dγ/dc':'保留活度 a₂')],["二元体系。","恒温。","注意负号。","理想稀溶液中活度与浓度成正比。"]);break}
 case 10:{value("浓度 / mmol每升");const f=x=>72-8*Math.log(1+x),d=-8/(1+i),g=graph('示例非离子溶质','c / (mmol/L)','γ / (mN/m)',0,5,50,75,5,5);show(g.draw(g.series(f)+g.point(i,f(i))+line(g.X(i-.1),g.Y(f(i)-.1*d),g.X(Math.min(5,i+1)),g.Y(f(i)+Math.min(5-i,1)*d),3,'',signal),'T = 300 K，c 用图示单位的数值'),["γ = 72 − 8 ln(1 + c)",('斜率 '+fm(d,3)),('−c dγ/dc = '+fm(-i*d,3)+' mN/m'),('Γ = '+fm(-i*d*1000/2494.2,3)+' μmol/m²')],["对浓度数值求导。","注意负号。","消去浓度单位。","转到国际单位再除以 RT。"]);break}
 case 11:{value("乘积 kc");const g=graph('吸附等温线','kc','Γ / Γₘ',0,20,0,1),f=x=>x/(1+x);show(g.draw(g.series(f)+g.point(i,f(i)),'单层经验模型'),["Γ = Γₘkc/(1 + kc)","kc ≪ 1 时 Γ ≈ Γₘkc","kc ≫ 1 时 Γ ≈ Γₘ",('覆盖率 '+fm(f(i),4))],["识别上限。","忽略分母第二项。","忽略分母第一项。","看距饱和还差多少。"]);break}
 case 12:{value("饱和量 / μmol每m²");const f=x=>1/(.6022*x),g=graph('单层紧密排列','Γₘ / (μmol/m²)','aₘ / nm²',3,12,0,.6,3,3);show(g.draw(g.series(f)+g.point(i,f(i)),'L = 6.022 × 10²³ mol⁻¹'),["N/A = Γₘ L","aₘ = 1/(Γₘ L)","1 m² = 10¹⁸ nm²",('aₘ = '+fm(f(i),4)+' nm²')],["把微摩尔换成摩尔。","取倒数。","面积单位换算。","分子越密，占地越小。"]);break}
 case 13:{options(...["脂肪酸","饱和酯","醇"]);const x=[.205,.220,.216];show(bars('长链化合物',['脂肪酸','饱和酯','醇'],x,.25,'横截面积 / nm²',3,i),[(['—COOH','—COOR','—CH₂OH'][i]),('aₘ = '+fm(x[i],3)+' nm²'),('每 nm² 约 '+fm(1/x[i],2)+' 个'),"近似竖直排列"],["对照末端基团。","取表中代表值。","取倒数。","从面积推断取向。"]);break}
 case 14:{options(...["松散","紧密"]);const a=i?123.451:400;show(monoE(i),["N = 6.022 × 10¹⁶",('面积 '+fm(a,3)+' cm²'),('槽长 '+fm(a/10,3)+' cm'),('可用面积 '+fm(a/602.2,4)+' nm²')],["脂肪酸代表值。","紧密时分子数乘横截面。","除以槽宽。","松散时含空隙。"]);break}
 case 15:{options(...["阴离子","阳离子","两性","非离子"]);const x=['长链羧酸盐','长链铵盐','氨基酸型','聚氧乙烯醚'][i];show(flow(COPY[p-1].title,["溶于水","辨认长链部分","看极性基团",(x)],n),[(x),(['RCOO⁻','RNH₃⁺','含氨基与羧基','含多个醚氧'][i]),(['带负电','带正电','随酸度而变','靠极性作用'][i]),(['阴离子型','阳离子型','两性型','非离子型'][i])],["指出实例。","识别头基。","看水中状态。","按结构分类。"]);break}
 case 16:{options(...["纯水","油酸钠溶液"]);const a=[72.75,30];show(bars('293.15 K',['纯水','溶液'],a,80,'张力 / (mN/m)',2,i),[('c = '+i+' mmol/L'),('γ ≈ '+a[i]+' mN/m'),"降幅 = 72.75 − 30","相对下降约 58.8%"],["切换样品。","读取张力。","作差。","用纯水张力作分母。"]);break}
 case 17:{options(...["低浓度","转折区","较高浓度"]);;show(micE(i),[(['表面仍有空位','单层接近饱和','单层近似饱和'][i]),(['体相单体为主','开始形成胶束','胶束数目增加'][i]),"疏水尾倾向避开水",(['低于 CMC','接近 CMC','高于 CMC'][i])],["对照液面。","看液体内部。","区分头尾。","浓度为定性分档。"]);break}
 case 18:{options(...["张力","电导率","增溶"]);const g=graph('临界区','c / CMC','相对读数',0,2,0,1),f=x=>[.9-.65*Math.min(x,1),.6*Math.min(x,1)+.25*Math.max(x-1,0),.8*Math.max(x-1,0)][i];show(g.draw(g.series(f)+g.point(1,f(1)),'各自归一的趋势图，交点代表转折区'),["c ＜ CMC",(['张力下降','电导率增长较快','增溶弱'][i]),"c ＞ CMC",(['张力趋稳','电导率增长变缓','增溶增强'][i])],["先看左段。","识别斜率。","再看右段。","比较交点。"]);break}
 case 19:{options(...["低浓度","高浓度"]);;show(micE(i*2,true),[(i?'胶束较多':'尚无明显胶束'),"亲水头在外","疏水尾向内",(i?'疏水区可容纳油分子':'增溶能力有限')],["先看体相。","外层与水接触。","内部疏水。","比较低浓度和高浓度。"]);break}
 case 20:{options(...["油包水","润湿","水包油"]);const a=[5,9,15][i];show(bars('代表性 HLB 值',['油包水','润湿','水包油'],[5,9,15],18,'经验选择，范围会重叠',0,i),[('HLB = '+a),(['偏亲油','居中','偏亲水'][i]),(['油是连续相','帮助液体润湿','水是连续相'][i]),"还需实测配方"],["查表。","值大更亲水。","辨认用途。","仅是初筛。"]);break}
 case 21:{options(...["洗涤","抗静电","乳化","温和配方"]);;show(flow(COPY[p-1].title,["辨认应用","考虑材料表面","查看配伍","选择候选类型"],n),[(['去油污','负电纤维','两相分散','低刺激性'][i]),(['长链磺酸盐','季铵盐','吐温类','甜菜碱型'][i]),(['阴离子','阳离子','非离子','两性'][i]),"再查硬度与酸碱条件"],["按需求选。","举一个例子。","核对分类。","并非唯一答案。"]);break}
 case 22:{options(...["初始","卷起","带走"]);;show(washE(i),[(['油铺在固体上','水进入接触处','油滴离开固体'][i]),"水与固体的界面张力降低","水对固体的润湿改善","乳化分散减少再附着"],["从固体表面看。","吸附改变界面。","机械作用辅助。","油滴去向也重要。"]);break}
 case 23:{options(...["干磨","湿磨","加助磨剂"]);const g=graph('氧化铝粉碎','相对时间','相对比表面积',0,1,0,1),f=x=>[.38+.24*(1-Math.exp(-9*x))-.32*x*x,.4+.55*(1-Math.exp(-3*x)),.4+.58*(1-Math.exp(-4*x))][i];show(g.draw(g.series(f,signal),'按图 10.5.10 比较趋势，非实测刻度'),["粉碎使面积增加",(i?'液体帮助分散':'新表面易再聚集'),(i===2?'吸附层进入裂缝':'比较后期趋势'),"抑制再黏合有利于细化"],["生成高能表面。","区分介质。","助磨剂能产生劈裂作用。","不能只看研磨时间。"]);break}
 }
}

const keyFor=p=>controlsByScene[p]
function lessonPage(p){
 if(p===3)return lab()
 const n=st(p),k=keyFor(p),i=S[k],title=COPY[p-1].en
 let art,rows,extra,notes
 const show=(graphic,terms,expl)=>{art=graphic;rows=terms;notes=expl}
 const options=(...labels)=>extra='<div class="va-labels">'+choice(labels.map((text,j)=>[j,text]),k,i)+'</div>'
 const value=label=>extra=param(k,label,10**-limits[k][2])
 contents(p,i,n,options,value,show)
 const pretty=s=>s.replace(/\^(νᵢ|Δν|\([^()]+\)|[−+∞0-9-]+)/g,'<sup>$1</sup>').replace(/_([A-Za-z0-9\u4e00-\u9fff]+)/g,'<sub>$1</sub>')
 const equations=rows.slice(0,n+1).map((row,j)=>{
  const seen=new Map()
  const text=row.split(/(\^(?:νᵢ|Δν|\([^()]+\)|[−+∞0-9-]+)|[A-Za-zα-ωΑ-Ω̂]+(?:_[A-Za-z0-9\u4e00-\u9fff]+|[₀-₉ᵣᵢᵥₐₓ]+)?[²³]?)/g).map((v,t)=>{
   if(t%2===0)return pretty(v)
   const count=seen.get(v)||0;seen.set(v,count+1)
   const unit=/^(Pa|kPa|bar|J|kJ|mol|kg|K|m|m³|L|N|W|s|Hz|S|pH|ln|exp|THz)$/.test(v)
   const term=unit?'<span class="u">'+v+'</span>':pretty(v)
   return j===n?seg(v+count,term):term
  }).join('')
  return mathBlock(row.length>19?'<span class="'+(row.length>31?'eq-tiny':row.length>25?'eq-long':'eq-wide')+'">'+text+'</span>':text,'',j===n?'cn-result':'')
 }).join('')
 return box(status(pad(p),title,btn('重置','reset'))+'<div class="en-plate">'+art+'</div>'+extra,status('推演',pad(n+1)+'　/　04')+'<div class="ec-work">'+equations+'</div>'+hint(pretty(notes[n]))+controls(p),'ec')
}
