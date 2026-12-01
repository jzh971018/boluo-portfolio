(() => {
  const routes = {
    search: { code:'01', name:'检索线', color:'#ce492d', stops:['index','tokens','central','rights','traces'] },
    release: { code:'02', name:'发布线', color:'#16735f', stops:['dock','image','central','rollout','restore'] },
    field: { code:'03', name:'离线线', color:'#285aa5', stops:['field','draft','central','queue','merge'] }
  };
  const stations = {
    central:['菠萝总站','Boluo Central','软件工程师 · 杭州','我是菠萝吹雪。五年来，我给团队写搜索、发布和离线工具。这张图从同一个问题出发：怎样让每天的工作少绕几步。','在本站换乘','01 检索　02 发布　03 离线'],
    index:['拾页书库','Index Library','拾页 · 知识库检索','团队积累了十万篇文档，很多答案明明读过，却不知道存在哪儿。我负责改造检索链路，让大家凭一句印象也能找到原文。','搜索响应 P95','1.8 秒 → 240 毫秒'],
    tokens:['分词工场','Tokenizer Works','拾页 · 相关性排序','同事搜的是内部简称，文档写的却是全称。我整理别名、按标题和正文拆分权重，再拿过去的查询逐条回放。','技术','TypeScript / PostgreSQL'],
    rights:['权限闸口','Access Gates','拾页 · 权限过滤','把权限条件移入检索阶段。结果排序和总数共用同一组可见文档，翻页时不会突然出现一整页空结果。','技术','PostgreSQL / 权限模型'],
    traces:['查询观测','Query Observatory','拾页 · 耗时观测','把解析、检索和过滤拆成三段计时。看到慢请求时，值班同事能直接定位耗时阶段，并用相同查询做回归。','观测指标','分阶段耗时 / P95'],
    dock:['构建码头','Build Docks','码头 · 团队发布台','发布一次，要在多个窗口核对镜像、环境和变更。我把它们收进同一条发布记录，让每个环境都有明确的上线版本。','平均发布时间','18 分钟 → 4 分钟'],
    image:['镜像仓','Image Depot','码头 · 镜像归档','用不可变摘要标记镜像，把代码提交、构建日志和镜像摘要写到一条记录里。线上出了问题，可以追回当时的构建。','技术','Node.js / Docker'],
    rollout:['版本调度','Release Control','码头 · 发布编排','给每个环境单独加部署锁。两个团队同时发版时，后一个任务保留排队位置，界面清楚显示它在等哪次部署。','机制','按环境排队 / 幂等重试'],
    restore:['回滚港','Rollback Harbour','码头 · 版本恢复','保存最近一次稳定版本的镜像摘要。发现回归时，值班同事可以直接切回该版本，操作记录和发布日志一并归档。','恢复方式','稳定镜像一键回滚'],
    field:['折线营地','Field Base','折线 · 离线巡检','巡检员在地下机房经常遇到无信号区域。我把表单改成本地优先，让记录在断网和重新进场时都能接着填。','意外退出后草稿恢复率','72% → 99%'],
    draft:['本地草稿','Draft Stores','折线 · 本地写入','每次输入先写到 IndexedDB，并保留当前表单状态。退出页面再回来，已录入的仪表读数仍能继续编辑。','技术','React / IndexedDB'],
    queue:['重试队列','Retry Junction','折线 · 同步重试','恢复网络后按事件顺序提交改动。每条事件有稳定标识，重复发送会被识别，现场人员可以放心重试。','机制','事件重放 / 去重'],
    merge:['冲突调解','Merge Terminal','折线 · 协作冲突','两个人离线修改同一字段时，保留两个值并标出来源。巡检员逐项核对后再提交合并结果。','处理方式','字段对照 / 人工确认']
  };
  const desktop = {
    size:[760,450], cell:55,
    path:{search:[[51,231],[516,231],[589,158],[699,158]],release:[[73,68],[186,68],[350,232],[350,290],[442,382],[681,382]],field:[[99,390],[176,313],[269,313],[350,232],[489,93],[656,93]]},
    marks:{central:[350,232,0,39,'middle'],index:[76,231,0,-18,'middle'],tokens:[193,231,0,-18,'middle'],rights:[473,231,0,28,'middle'],traces:[672,158,0,27,'middle'],dock:[94,68,0,-17,'middle'],image:[242,124,-15,4,'end'],rollout:[422,362,-14,4,'end'],restore:[654,382,0,-17,'middle'],field:[107,382,12,18,'start'],draft:[213,313,0,29,'middle'],queue:[450,132,0,-19,'middle'],merge:[629,93,0,-18,'middle']},
    chips:{search:[40,248],release:[51,84],field:[63,388]},
    river:'M474 -24 C508 43 549 57 546 115 S523 183 573 218 S641 239 651 299 S641 368 721 457',waterText:[632,282,-44],north:[710,38]
  };
  const mobile = {
    size:[390,362],cell:40,
    path:{search:[[22,177],[272,177],[313,136],[367,136]],release:[[22,52],[71,52],[196,177],[196,231],[260,295],[369,295]],field:[[25,320],[93,252],[121,252],[196,177],[278,95],[369,95]]},
    marks:{central:[196,177,0,28,'middle'],index:[40,177,0,-13,'middle'],tokens:[112,177,0,-13,'middle'],rights:[261,177,0,22,'middle'],traces:[345,136,0,20,'end'],dock:[42,52,0,-15,'middle'],image:[120,101,-9,7,'end'],rollout:[231,266,-8,11,'end'],restore:[344,295,0,23,'middle'],field:[40,305,8,19,'start'],draft:[104,252,0,-15,'middle'],queue:[251,122,-8,-6,'end'],merge:[340,95,0,-15,'middle']},
    chips:{search:[18,188],release:[18,64],field:[21,331]},
    river:'M210 -13 C223 31 262 55 263 76 S241 103 274 131 S316 170 305 200 S286 235 319 263 S339 308 358 365',waterText:[311,229,-49],north:[360,28]
  };
  const namespace='http://www.w3.org/2000/svg';
  const svg=document.querySelector('#network');
  const filterBox=document.querySelector('#filters');
  const compact=matchMedia('(max-width:740px)');
  let selected='central';
  let filter='all';
  const allIds=['central',...Object.keys(stations).filter(id=>id!=='central')];
  function lineOf(id){return Object.keys(routes).find(key=>routes[key].stops.includes(id));}
  function shape(tag,attributes,parent=svg,words=''){
    const el=document.createElementNS(namespace,tag);
    for(const [key,value] of Object.entries(attributes))el.setAttribute(key,value);
    if(words)el.textContent=words;
    parent.appendChild(el);return el;
  }
  function roundedTrack(points,radius) {
    const result=['M '+points[0].join(' ')];
    for(let i=1;i<points.length-1;i++){
      const [x,y]=points[i], prev=points[i-1],next=points[i+1];
      const l1=Math.hypot(x-prev[0],y-prev[1]),l2=Math.hypot(next[0]-x,next[1]-y);
      const ratio1=Math.min(radius,l1/3,l2/3)/l1,ratio2=Math.min(radius,l1/3,l2/3)/l2;
      const start=[x+(prev[0]-x)*ratio1,y+(prev[1]-y)*ratio1],end=[x+(next[0]-x)*ratio2,y+(next[1]-y)*ratio2];
      result.push('L '+start.join(' '),'Q '+x+' '+y+' '+end.join(' '));
    }
    result.push('L '+points.at(-1).join(' '));return result.join(' ');
  }
  function draw(){
    const small=compact.matches, spec=small?mobile:desktop;
    const [w,h]=spec.size;
    svg.setAttribute('viewBox','0 0 '+w+' '+h);
    svg.replaceChildren();
    const defs=shape('defs',{});
    const grid=shape('pattern',{id:'mesh',width:spec.cell,height:spec.cell,patternUnits:'userSpaceOnUse'},defs);
    shape('path',{d:'M '+spec.cell+' 0 H0 V'+spec.cell,fill:'none',stroke:'#9ca991','stroke-opacity':'.29','stroke-dasharray':'2 3','stroke-width':'.8'},grid);
    shape('rect',{width:w,height:h,fill:'url(#mesh)'});
    shape('path',{d:spec.river,fill:'none',stroke:'#b7d6d2','stroke-width':small?11:19,'stroke-opacity':'.83'});
    const [wx,wy,ang]=spec.waterText;shape('text',{x:wx,y:wy,transform:'rotate('+ang+' '+wx+' '+wy+')',class:'rlabel'},svg,'QIANTANG R.');
    const [nx,ny]=spec.north;
    shape('path',{d:'M'+nx+' '+(ny+7)+'v-16m-4 7 4-8 4 8',stroke:'#47594b','stroke-width':'1.4',fill:'none'});
    shape('text',{x:nx+7,y:ny-2,class:'grid-label'},svg,'N');
    for(let x=spec.cell,i=0;x<w-32;x+=spec.cell*2,i++)shape('text',{x,y:12,class:'grid-label'},svg,String.fromCharCode(65+i));
    for(let y=spec.cell,i=1;y<h-16;y+=spec.cell*2,i++)shape('text',{x:5,y,class:'grid-label'},svg,String(i));
    for(const [key,line] of Object.entries(routes)){
      shape('path',{d:roundedTrack(spec.path[key],small?8:14),stroke:line.color,'stroke-width':small?6:8,class:'transit-line','data-line':key});
      const [x,y]=spec.chips[key];
      const g=shape('g',{class:'terminal-chip','data-line':key,'aria-hidden':true});
      shape('rect',{x,y,width:small?16:21,height:small?12:16,rx:1.5,fill:line.color},g);
      shape('text',{x:x+(small?8:10.5),y:y+(small?9:12),'text-anchor':'middle'},g,line.code);
    }
    for(const [id,[x,y,dx,dy,align]] of Object.entries(spec.marks)){
      const hub=id==='central';
      const line=hub?null:lineOf(id);
      const color=hub?'#182725':routes[line].color;
      const title=stations[id][0];
      const g=shape('g',{class:'station',role:'button',tabindex:'0','data-id':id,'aria-label':title+(hub?'，三线换乘':'，'+routes[line].name),style:'--color:'+color,transform:'translate('+x+' '+y+')'});
      shape('circle',{r:small?23:21,fill:'transparent'},g);
      shape('circle',{r:hub?(small?14.5:19):(small?10:13),class:'focus-ring','stroke-width':1.7},g);
      shape('circle',{r:hub?(small?8:11):(small?4.3:5.5),class:'ring','stroke-width':hub?(small?3.2:4.2):(small?2.4:3)},g);
      if(hub)shape('circle',{r:small?2.5:3.2,fill:color},g);
      shape('text',{x:dx,y:dy,'text-anchor':align,class:'station-label'+(hub?' hub-label':'')},g,title);
      g.addEventListener('click',()=>{navigateStation(id,true);});
      g.addEventListener('keydown',event=>{
        if(event.key==='Enter'||event.key===' '){event.preventDefault();navigateStation(id,small);return;}
        const movement={ArrowRight:1,ArrowDown:1,ArrowLeft:-1,ArrowUp:-1}[event.key];
        if(movement){
          event.preventDefault();
          const route=filter!=='all'?filter:hub?'search':line;
          const choices=routes[route].stops, next=choices[(choices.indexOf(id)+movement+choices.length)%choices.length];
          choose(next);svg.querySelector('[data-id="'+next+'"]').focus();
        }
      });
    }
    paint();
  }
  for(const [key,data] of [['all',{name:'全网'}],...Object.entries(routes)]){
    const btn=document.createElement('button');btn.type='button';btn.className='pick'+(key==='all'?' all':'');btn.dataset.filter=key;
    if(data.code){const badge=document.createElement('i');badge.className='badge';badge.style.setProperty('--color',data.color);badge.textContent=data.code;btn.append(badge);}
    btn.append(data.name);btn.addEventListener('click',()=>{filter=key;choose(key==='all'?'central':routes[key].stops[0]);});
    filterBox.append(btn);
  }
  function paint(){
    for(const btn of filterBox.children)btn.setAttribute('aria-pressed',String(btn.dataset.filter===filter));
    for(const el of svg.querySelectorAll('[data-line]'))el.classList.toggle('dim',filter!=='all'&&el.dataset.line!==filter);
    for(const el of svg.querySelectorAll('.station')){
      const id=el.dataset.id,active=id===selected;
      el.dataset.current=String(active);
      el.setAttribute('aria-pressed',String(active));
      el.classList.toggle('dim',filter!=='all'&&id!=='central'&&lineOf(id)!==filter);
    }
  }
  const el=id=>document.getElementById(id);
  function updateDetail(){
    const s=stations[selected],hub=selected==='central';
    const line=hub?null:routes[lineOf(selected)], position=hub?0:line.stops.indexOf(selected)+1;
    el('destination').style.setProperty('--clr',hub?'#24372b':line.color);
    el('code').textContent=hub?'BL / 00':line.code+' / '+String(position).padStart(2,'0');
    for(const [n,t] of ['stop-title','stop-en','case','narrative'].entries())el(t).textContent=s[n];
    const art=document.createElement('img');art.alt='';
    art.className=hub?'portrait':'work';
    const images={index:1,tokens:2,rights:1,traces:3,dock:4,image:5,rollout:6,restore:5,field:7,draft:9,queue:8,merge:9};
    art.src=hub?'../../assets/mascot/front.png':'../../reworks/media/study-'+images[selected]+'.webp';
    el('station-art').replaceChildren(art);
    const label=document.createElement('small'),value=document.createElement('strong');
    label.textContent=s[4];value.textContent=s[5];el('fact').replaceChildren(label,value);
  }
  function choose(id){
    if(!stations[id])return;
    selected=id;
    if(filter!=='all'&&id!=='central'&&!routes[filter].stops.includes(id))filter=lineOf(id);
    paint();updateDetail();
  }
  function navigateStation(id,move){
    choose(id);
    if(move&&compact.matches){el('destination').focus({preventScroll:true});el('destination').scrollIntoView({block:'start'});}
  }
  function step(delta){
    const ids=filter==='all'?allIds:routes[filter].stops;
    choose(ids[(ids.indexOf(selected)+delta+ids.length)%ids.length]);
  }
  el('next').addEventListener('click',()=>step(1));el('previous').addEventListener('click',()=>step(-1));
  const returnLink=document.querySelector('.map-return');
  returnLink.addEventListener('click',e=>{e.preventDefault();const target=svg.querySelector('[data-current=true]');el('map').scrollIntoView({block:'start'});target.focus({preventScroll:true});});
  if(compact.addEventListener)compact.addEventListener('change',draw);else compact.addListener(draw);
  draw();updateDetail();
})();
