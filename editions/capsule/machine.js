(() => {
  "use strict";
  const cases = [
    {id:"search", name:"拾页", label:"团队知识库", series:"01", color:"#f05b43", image:"front.png", stack:"TypeScript / PostgreSQL", summary:"团队同事常常只记得半句原文。我为十万份文档建立分字段索引，把标题、别名和正文分别打分，再用过去搜过的问题调整排序。", metric:"1.8 s → 240 ms", metricLabel:"P95 检索响应时间"},
    {id:"release", name:"码头", label:"团队发布台", series:"02", color:"#238b7d", image:"left.png", stack:"Node.js / Docker", summary:"发布要在多个窗口之间核对版本。我把构建、部署和回滚串进同一条记录，值班同事能从记录里找回上一次稳定镜像。", metric:"18 min → 4 min", metricLabel:"一次部署的耗时"},
    {id:"field", name:"折线", label:"离线巡检", series:"03", color:"#9265bd", image:"right.png", stack:"React / IndexedDB", summary:"地下机房里的网络并不可靠。我让每次输入先落到设备本地，回到地面后按顺序同步。有冲突的字段交给现场人员确认。", metric:"72% → 99%", metricLabel:"意外退出后的草稿恢复率"}
  ];
  const byId = id => document.getElementById(id);
  const machine = byId("machine"), knob = byId("knob"), action = byId("action"), prize = byId("prize");
  const modal = byId("reveal"), catalog = byId("catalog");
  const reduce = matchMedia("(prefers-reduced-motion: reduce)");
  const key = "boluo-capsule.collection.v1";
  let found = new Set();
  try {
    const saved = JSON.parse(localStorage.getItem(key) || "[]");
    if (Array.isArray(saved)) found = new Set(saved.filter(id => cases.some(item => item.id === id)));
  } catch {}
  let phase = "ready", current = null, cycle = [], opener = null;

  const positions = [
    [3,65,-27,0],[26,70,18,1],[48,67,-32,3],[72,66,16,2],
    [-6,44,19,3],[17,48,-20,2],[42,47,17,0],[65,45,-23,4],[90,48,38,1],
    [7,25,23,1],[32,28,-16,4],[57,23,33,2],[78,26,-20,0],
    [18,6,-17,0],[43,7,26,3],[66,6,-22,1]
  ];
  const colors = ["#f5654f","#efbd37","#7e9cde","#54b39b","#bb8dca"];
  const pieces = document.createDocumentFragment();
  positions.forEach(([x,y,rotation,c], i) => {
    const egg = document.createElement("span"); egg.className = "egg fill-egg";
    egg.style.cssText = `--x:${x}%;--y:${y}%;--angle:${rotation}deg;--shell:${colors[c]};--delay:${(i%5)*33}ms`;
    const top = document.createElement("span"); top.className = "egg-top";
    if (i === 5 || i === 10 || i === 15) {
      const toy = document.createElement("img"); toy.alt=""; toy.src = "../../assets/mascot/" + ["front.png","left.png","right.png"][[5,10,15].indexOf(i)]; top.append(toy);
    }
    const bottom = document.createElement("span");bottom.className="egg-bottom";
    const seal = document.createElement("span");seal.className="egg-seal";
    egg.append(top,bottom,seal); pieces.append(egg);
  });
  byId("stock").append(pieces);

  for (const item of cases) {
    const button = document.createElement("button");button.type="button";button.className="catalog-card";button.style.setProperty("--case-color",item.color);
    button.innerHTML = `<span class="swatch" aria-hidden="true"><img src="../../assets/mascot/${item.image}" alt=""></span><span class="catalog-copy"><small>NO. ${item.series} <i>／</i> ${item.label}</small><b>${item.name}</b><span class="ownership"></span></span><span class="read-arrow" aria-hidden="true">↗</span>`;
    button.addEventListener("click",() => showCard(item,button));
    catalog.append(button);
  }
  function refreshCollection() {
    byId("count").textContent = `${found.size} / ${cases.length}`;
    [...catalog.children].forEach((button,i) => {
      const collected = found.has(cases[i].id);
      button.classList.toggle("unlocked",collected);
      button.querySelector(".ownership").textContent=collected?"已收藏":"待抽取";
      button.setAttribute("aria-label", `阅读${cases[i].name}项目卡，${collected?"已收藏":"待抽取"}`);
    });
  }
  function choose() {
    const uncollected = cases.filter(item=>!found.has(item.id));
    if (uncollected.length) return uncollected[Math.floor(Math.random()*uncollected.length)];
    if (!cycle.length) cycle = [...cases];
    return cycle.splice(Math.floor(Math.random()*cycle.length),1)[0];
  }
  function paint(next) {
    phase=next; machine.dataset.phase=next;
    knob.disabled=next!=="ready"; prize.disabled=next!=="waiting"; prize.tabIndex=next==="waiting"?0:-1;
    action.disabled=next==="turning"||next==="opening";
    byId("action-label").textContent={ready:"转动旋钮",turning:"出蛋中…",waiting:"打开这颗扭蛋",opening:"打开中…"}[next];
    action.querySelector(".action-symbol").textContent=next==="waiting"?"✦":"↻";
  }
  function draw() {
    if (phase!=="ready" || modal.open) return;
    const focused=document.activeElement;
    current=choose();prize.style.setProperty("--shell",current.color);
    paint("turning");byId("status").textContent="旋钮已转动，扭蛋正在落下。";
    setTimeout(()=>{
      paint("waiting");byId("status").textContent="扭蛋到达出球口了，点一下就能打开。";
      if (!modal.open && document.activeElement===document.body && (focused===knob || focused===action)) {
        (focused===knob?prize:action).focus({preventScroll:true});
      }
      if(modal.open) byId("again").textContent="打开待取的扭蛋 ↗";
    },reduce.matches?0:880);
  }
  function openPrize() {
    if(phase!=="waiting")return;
    paint("opening");
    setTimeout(()=>{
      const item=current;
      if (!item) return;
      found.add(item.id); try{localStorage.setItem(key,JSON.stringify([...found]));}catch{}
      refreshCollection();paint("ready");current=null;
      byId("status").textContent=`已收藏「${item.name}」，共 ${found.size} / ${cases.length} 款。`;
      showCard(item,action);
    },reduce.matches?0:310);
  }
  function showCard(item,trigger) {
    if(modal.open || phase==="opening")return;
    opener=trigger;modal.style.setProperty("--case-color",item.color);
    byId("case-title").textContent=item.name;byId("kind").textContent=item.label;
    byId("summary").textContent=item.summary;byId("metric").textContent=item.metric;
    byId("metric-label").textContent=item.metricLabel;byId("stack").textContent=item.stack;
    byId("serial").textContent="NO. "+item.series;byId("card-mascot").src="../../assets/mascot/"+item.image;
    byId("again").textContent=phase==="waiting"?"打开待取的扭蛋 ↗":phase==="turning"?"回到出球口 ↗":"再扭一颗 ↻";
    modal.showModal();document.documentElement.classList.add("is-reading");
  }
  let resumeMachine = false;
  byId("close").addEventListener("click",()=>modal.close());
  byId("again").addEventListener("click",()=>{resumeMachine=true;modal.close()});
  modal.addEventListener("click",e=>{if(e.target===modal){const r=modal.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)modal.close()}});
  modal.addEventListener("close",()=>{
    document.documentElement.classList.remove("is-reading");
    if(resumeMachine){resumeMachine=false;action.focus({preventScroll:true});phase==="waiting"?openPrize():draw()}
    else if(opener?.isConnected)opener.focus({preventScroll:true});
  });
  action.addEventListener("click",()=>phase==="waiting"?openPrize():draw());
  knob.addEventListener("click",draw);
  let drag=null;
  function dialAngle(e){const r=knob.getBoundingClientRect();return Math.atan2(e.clientY-r.top-r.height/2,e.clientX-r.left-r.width/2)*180/Math.PI}
  knob.addEventListener("pointerdown",e=>{if(phase==="ready"&&e.button===0){drag={pointer:e.pointerId,last:dialAngle(e),distance:0};knob.setPointerCapture(e.pointerId)}});
  knob.addEventListener("pointermove",e=>{if(!drag||e.pointerId!==drag.pointer||phase!=="ready")return;const a=dialAngle(e);let diff=(a-drag.last+540)%360-180;drag.last=a;drag.distance=Math.min(180,Math.max(0,drag.distance+diff));knob.style.setProperty("--manual-turn",drag.distance+"deg");if(drag.distance>=115){drag=null;knob.style.removeProperty("--manual-turn");draw()}});
  const stopDrag=()=>{drag=null;knob.style.removeProperty("--manual-turn")};
  knob.addEventListener("pointerup",stopDrag);knob.addEventListener("pointercancel",stopDrag);knob.addEventListener("lostpointercapture",stopDrag);
  prize.addEventListener("click",openPrize);
  refreshCollection();paint("ready");
})();
