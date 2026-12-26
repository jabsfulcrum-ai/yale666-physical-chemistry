const steps=Object.fromEntries(COPY.filter(x=>x.route||x.id===PLAN.pages.at(-1).id).filter(x=>x.id!=='E03').map(x=>[+x.id.slice(1),3]))
const model=UG,modes=["无附着","附着3粒","附着6粒"]
const fm=(v,d=2)=>((Math.abs(v)<1e-12?0:v).toFixed(d)).replace('-','−')
function live(u){
 const z=model.state(S.amount,u),a=S.lock&&model.state(S.lock.amount,S.lock.phase)
 return '<div class="cn-metrics">'+measure(z).map(([key,val])=>kpi(key,val)).join('')+'</div>'+hint(a?'锁定 · '+modes[S.lock.amount]+'　'+a.read:'一只气泡已上升 '+fm(z.h,1)+' mm　/　携带 '+z.N+' 粒')
}
function lab(){
 return box(status('观察','泡沫浮选示意槽',btn(S.vector?'三维装置':'切换线稿','vector',S.vector))+
 '<div class="cn-machine" data-drag="cylinder">'+svg(620,263,rotors(S.phase),'class="rig en-fig" aria-label="泡沫浮选示意槽"')+'</div><div class="ec-live">'+live(S.phase)+'</div>',
 status('切换','选择已附着的粒子数')+'<div class="va-labels">'+choice(modes.map((x,i)=>[i,x]),'amount',S.amount)+'</div>'+
 '<div class="cn-phase"><div>'+btn('起点','phase:0')+btn('1/4','phase:0.25')+btn('半程','phase:0.5')+btn('3/4','phase:0.75')+btn('终点','phase:1')+'</div>'+slider('phase',0,1,.0001,'气泡上升高度')+'</div>'+
 '<div class="between">'+btn(playing?'暂停':S.phase===1?'重新演示 ▷':S.phase?'继续演示 ▷':'开始演示 ▷','play',false,'major')+btn('复原','origin')+btn(S.lock?'解锁':'锁定','lock',!!S.lock)+btn('撤销','undo',false,'',airUndo.length?'':'disabled')+'</div>'+hint('橙粒预先附着，亲水砂粒留底。上升高度不是计时，附着数也不是由接触角计算。'))
}

const predictions=[["固体里也能形成泡沫吗？","能","固体里也可以分散着许多气泡。",4],["能把浮选剂和起泡剂的作用看成一样吗？","不能","前者调节矿物的润湿性，后者有助于形成稳定泡沫。",7],["颗粒更易被水润湿，能因此更容易随气泡上浮吗？","不能","亲水颗粒通常留在水中。",8]]
const quizzes=[["稳泡剂可以吸附到气液界面。",true,"界面膜有助减慢破裂。",5],["单泡携带三粒表示总回收率为一半。",false,"还要知道投入与全部回收的量。",9],["某些生产过程需要抑泡。",true,"过多泡沫会妨碍操作。",11]]
const controlsByScene={"4":"set4","5":"set5","6":"set6","7":"set7","8":"set8","9":"set9","10":"set10","11":"set11"}
function contents(p,i,n,options,value,show){
 switch(p){
 case 4:{options(...["液体泡沫","固体泡沫"]);;show(flow(COPY[p-1].title,["气体分散",(i?'周围是熔体':'周围是液体'),(i?'连续相凝固':'维持液膜'),(i?'泡沫玻璃':'肥皂泡沫')],n),["内相为气体","常见尺度超过 1000 nm",(i?'固体包围气相':'液体包围气相'),(i?'气泡被固定':'泡壁可以流动')],["区别乳液。","属于粗分散系统。","辨认外相。","本节以液体泡沫为主。"]);break}
 case 5:{options(...["裸界面","有起泡剂"]);;show(foamUG(i),["气体分散于水",(i?'表面活性物吸附':'缺少保护膜'),(i?'界面张力降低':'新界面代价较大'),(i?'更易保持':'通常易破')],["看泡内和泡外。","比较保护层。","固定温度。","还受膜强度影响。"]);break}
 case 6:{options(...["洁净","颗粒覆盖"]);;show(foamUG(i?2:0),["固相与水接触",(i?'部分停在气液界面':'无固体覆盖'),(i?'形成颗粒层':'液膜直接相邻'),(i?'可能稳泡':'易并泡')],["比较两种表面。","颗粒需有合适润湿性。","形成额外阻隔。","不是所有粉末都稳泡。"]);break}
 case 7:{options(...["浮选剂","起泡剂"]);;show(flow(COPY[p-1].title,["矿物解离","形成矿浆",(i?'调气液界面':'调固液界面'),"气泡携带目标矿粒"],n),["教材举粒度低于 0.1 mm 的例子",(i?'气泡更易保持':'增加目标矿物疏水性'),"鼓入空气","分开泡沫层和尾矿"],["粒度取决于矿石。","角色不同。","气泡提供界面。","按附着差异分离。"]);break}
 case 8:{options(...["易润湿","较疏水"]);;show(riseUG(i,.5),[(i?'水膜较易排开':'水膜不易排开'),(i?'有机会附着':'倾向留在水中'),"气泡上升",(i?'可能进入泡沫层':'通常进尾矿')],["水侧接触角只是线索。","还需有效碰撞。","假定附着后不脱落。","不能把经验角当成普适阈值。"]);break}
 case 9:{options(...["无附着","三粒","六粒"]);;show(riseUG(i,.8),["h = 80 mm",('N携 = '+3*i),"N携 是单泡计数","不能直接给出回收率"],["同一高度。","计数不计质量。","没有给全部泡数。","需总量衡算。"]);break}
 case 10:{options(...["产品甲","产品乙"]);;show(bars('两种评价',['品位','回收率'],i?[90,45]:[75,75],100,'教学算例，单位 %',0,i),[(i?'精矿 10 g':'精矿 20 g'),(i?'目标 9 g':'目标 15 g'),(i?'品位 9/10 = 90%':'品位 15/20 = 75%'),(i?'回收率 9/20 = 45%':'回收率 15/20 = 75%')],["精矿总量。","其中有用量。","除以精矿总量。","再除以原有目标量。"]);break}
 case 11:{options(...["利用","抑泡","消泡"]);;show(flow(COPY[p-1].title,["确定工艺目的",(['保留气泡','减少起泡','缩短寿命'][i]),"比较气泡的形成与破裂","检查效果"],n),[(['利用泡沫','防止过量','处理已有泡沫'][i]),(['维持界面','抑制新生泡','促使泡壁破裂'][i]),"选择合适助剂","结合实际工况"],["先判需求。","目标各异。","需与体系相容。","不是越稳定越好。"]);break}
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
