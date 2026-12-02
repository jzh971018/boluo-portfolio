(() => {
  const stations = {
    search: {
      index:'01', name:'拾页湾', english:'Index Bay', project:'拾页 · 团队知识库', result:'搜索 P95 从 1.8 秒降至 240 毫秒',
      wave:[1.46,1.02,4.45,.21,2,.07], colors:['#8de4dd','#36b7c1','#15899e'],
      events:[
        [0,'留住没找到的那句话','同事记得原文的一句话，却记不清标题。我把这些无结果的搜索留下来，和十万篇文档一起建成测试集。'],
        [360,'拆开标题与正文','先用 PostgreSQL 为标题、正文和别名建立索引，再分别打分。只有正文命中的长文，终于不会挤掉同名的操作手册。'],
        [630,'把旧问题重新搜一遍','拿团队过去问过的问题做回放，逐条比较前五个结果。给简称补上别名后，一些总要问人的问题第一次出现在首页。'],
        [915,'在查询里核对权限','把可见范围放进查询条件。排序和分页使用同一组可见文档，翻到下一页时也能得到完整的结果。'],
        [1185,'拆解两百四十毫秒','把耗时分成解析、检索和过滤三段。相同查询集上，P95 从 1.8 秒降到 240 毫秒；下次慢下来时也有迹可循。']
      ]
    },
    release: {
      index:'02', name:'码头港', english:'Release Harbour',project:'码头 · 团队发布台',result:'平均发布时间从 18 分钟缩短至 4 分钟',
      wave:[1.52,.85,1.85,.25,12,.12], colors:['#8fe4eb','#44c1d6','#108ea9'],
      events:[
        [0,'追一遍深夜发布','跟着值班同事发一次版本，记录他们切过的窗口。最费时间的是反复确认镜像、分支和目标环境。'],
        [310,'为构建留一张收据','将提交号、构建日志和镜像摘要写进同一条记录。开发和测试可以沿着同一份记录回答“这版跑的是什么”。'],
        [600,'让同一环境排队','为每个部署环境各设一把锁，同时提交的任务顺序执行。界面同时展示当前发布和后面等候的版本。'],
        [865,'找回上一版镜像','把稳定版本保存为不可变镜像摘要。发现回归时，值班同事可直接恢复到上一次成功部署的版本。'],
        [1140,'核对整条发布时间','对照发布日志中从确认到上线的时间，平均值由 18 分钟缩短到 4 分钟。值班交接也只需传递同一个发布编号。']
      ]
    },
    field: {
      index:'03',name:'折线礁',english:'Relay Reef',project:'折线 · 离线巡检',result:'意外退出后的草稿恢复率从 72% 升至 99%',
      wave:[1.36,.98,7.1,.17,17,.09],colors:['#b3e8ce','#63cbbb','#239fa6'],
      events:[
        [0,'走进没有信号的机房','现场巡检需要带着手机在设备间移动。网络中断后，一半填好的表格很容易跟着页面一起消失。'],
        [275,'把输入先写到本地','用 IndexedDB 保存每次表单变更。离线状态下也能继续记录，锁屏、切换应用后会回到刚才的字段。'],
        [565,'让重试只算一次','给每个设备记录分配稳定的事件标识。网络恢复后按序重放，同一条记录反复上传也不会生成重复工单。'],
        [855,'并排放上两个读数','两名巡检员都改了同一个字段时，保留两条记录和各自的时间，交给现场人员核对仪表后择一确认。'],
        [1180,'用断网和退出复测','在机房重演断网、锁屏和意外退出，再逐个恢复草稿。测试中草稿恢复率从 72% 提高到了 99%。']
      ]
    }
  };
  const find=id=>document.getElementById(id);
  const plot=find('plot'),svg=find('tide-chart'),slider=find('time');
  const ns='http://www.w3.org/2000/svg',tau=Math.PI*2;
  let station='search',minute=810,geometry,parts,extremes,previousEvent=-1,dragging=null;
  function textTime(t){
    return Math.floor(t/60).toString().padStart(2,'0')+':'+(t%60).toString().padStart(2,'0');
  }
  function height(t){
    const h=t/60,[mean,a,phase,b,slow,c]=stations[station].wave;
    return mean+a*Math.cos((h-phase)*tau/12.4)+b*Math.cos((h-slow)*tau/24)+c*Math.sin((h-phase)*tau/6.2);
  }
  function s(tag,attrs,parent=svg,text=''){
    const el=document.createElementNS(ns,tag);for(const [key,value] of Object.entries(attrs))el.setAttribute(key,value);
    if(text)el.textContent=text;parent.appendChild(el);return el;
  }
  function createDial(){
    const dial=find('dial');
    s('circle',{cx:62,cy:62,r:51,fill:'none',stroke:'#c5e4f4','stroke-opacity':.67,'stroke-width':.75},dial);
    for(let i=0;i<48;i++){
      const a=i*tau/48, major=i%6===0, radius=major?42:46;
      s('line',{x1:62+radius*Math.sin(a),y1:62-radius*Math.cos(a),x2:62+50*Math.sin(a),y2:62-50*Math.cos(a),stroke:'#effaff','stroke-opacity':major?.93:.53,'stroke-width':major?1.2:.75},dial);
    }
    for(let i=0;i<24;i+=6){
      const a=i*tau/24;
      s('text',{x:62+32*Math.sin(a),y:62-32*Math.cos(a)},dial,String(i).padStart(2,'0'));
    }
    s('line',{id:'dial-hand',x1:62,y1:71,x2:62,y2:24,class:'hand'},dial);
    s('circle',{cx:62,cy:62,r:3.8,fill:'#ffdf67'},dial);
  }
  function renderChart(){
    const width=Math.max(235,plot.clientWidth),hh=plot.clientHeight,narrow=width<600;
    const left=narrow?27:48,right=width-(narrow?7:13),top=17,bottom=hh-24;
    const x=t=>left+t/1440*(right-left),y=n=>bottom-n/3.2*(bottom-top);
    geometry={width,hh,left,right,bottom,x,y,narrow};
    const st=stations[station];
    const samples=[];
    for(let t=0;t<=1440;t+=5)samples.push([t,x(t),y(height(t))]);
    const makeLine=offset=>samples.map(([_,px,py],i)=>(i?'L':'M')+px.toFixed(1)+' '+(py+offset).toFixed(1)).join(' ');
    const line=makeLine(0),area=line+' L'+right+' '+bottom+' H'+left+'Z';
    svg.replaceChildren();svg.setAttribute('viewBox','0 0 '+width+' '+hh);
    const defs=s('defs',{});
    const grad=s('linearGradient',{id:'water',x1:'0%',y1:'0%',x2:'0%',y2:'100%'},defs);
    [0,48,100].forEach((offset,i)=>s('stop',{offset:offset+'%','stop-color':st.colors[i]},grad));
    const clip=s('clipPath',{id:'ocean-bounds'},defs);s('path',{d:area},clip);
    const segment=s('clipPath',{id:'elapsed'},defs);
    const elapsed=s('rect',{x:left,y:0,height:hh},segment);
    for(let m=0;m<=3;m++){
      s('line',{x1:left,y1:y(m),x2:right,y2:y(m),stroke:'#c6e9ff','stroke-opacity':.32,'stroke-dasharray':'2 5'});
      s('text',{x:left-6,y:y(m)+3,'text-anchor':'end',class:'axis'},svg,m+' m');
    }
    s('path',{d:area,fill:'url(#water)'});
    const under=s('g',{'clip-path':'url(#ocean-bounds)'});
    [8,17,27,41,61,87].forEach((offset,i)=>s('path',{d:makeLine(offset),fill:'none',stroke:'#e1fff2','stroke-opacity':(.48-i*.065).toFixed(2),'stroke-width':i===0?1.5:.8},under));
    const selected=s('g',{'clip-path':'url(#elapsed)'});
    s('path',{d:area,fill:'#c7fff2',opacity:.115},selected);
    for(let h=0;h<=24;h++){
      const px=x(h*60),main=h%6===0;
      s('line',{x1:px,y1:main?top:bottom-4,x2:px,y2:bottom+(main?5:3),stroke:'#e2f4ff','stroke-opacity':main?.42:.68,'stroke-width':1});
      if(main)s('text',{x:px,y:hh-3,'text-anchor':h===0?'start':h===24?'end':'middle',class:'axis'},svg,String(h).padStart(2,'0')+':00');
    }
    s('line',{x1:left,y1:bottom,x2:right,y2:bottom,stroke:'#cbf3f3','stroke-width':1.2});
    s('path',{d:line,fill:'none',stroke:'#d8fff4','stroke-width':2.4});
    s('path',{d:line,fill:'none',stroke:'#fffac7','stroke-width':2,'clip-path':'url(#elapsed)'});
    // Pick one measured peak and trough from this station's curve, avoiding a label outside the time window.
    const extrema=[];
    for(let t=5;t<1440;t+=5){
      const a=height(t-5),b=height(t),c=height(t+5);
      if(b>=a&&b>c)extrema.push({t,b,high:true});
      if(b<=a&&b<c)extrema.push({t,b,high:false});
    }
    const interior=extrema.filter(e=>e.t>120&&e.t<1310);
    const maximum=interior.filter(e=>e.high).sort((a,b)=>b.b-a.b)[0];
    const minimum=interior.filter(e=>!e.high).sort((a,b)=>a.b-b.b)[0];
    extremes=[maximum,minimum].filter(Boolean).map(o=>{
      const g=s('g',{});
      const px=x(o.t),py=y(o.b);
      s('circle',{cx:px,cy:py,r:3.5,class:'peak-dot'},g);
      const wLabel=(o.high?'高潮 ':'低潮 ')+o.b.toFixed(2)+' m';
      s('text',{x:px,y:py+(o.high?-13:-11),'text-anchor':'middle',class:'peak-label'},g,wLabel);
      return {x:px,g};
    });
    const marker=s('g',{id:'chart-cursor'}),guide=s('line',{x1:0,x2:0,class:'marker-tail'},marker);
    const pin=s('g',{},marker);
    s('ellipse',{cx:0,cy:0,rx:narrow?11:14,ry:3,fill:'#14376e',opacity:.55},pin);
    const mascot=narrow?36:49;
    s('image',{href:'../../assets/mascot/right.png',x:-mascot/2,y:-mascot+2,width:mascot,height:mascot,preserveAspectRatio:'xMidYMid meet'},pin);
    s('path',{d:'M-10 -1Q0 3 10 -1l-2 3Q0 5 -8 2Z',fill:'#ffd858',stroke:'#aa6537','stroke-width':.55},pin);
    parts={elapsed,marker,guide,pin};
    updateReadout();
  }
  function eventAt(t){return stations[station].events.reduce((idx,e,i)=>t>=e[0]?i:idx,0);}
  function showEvent(index){
    const list=stations[station].events,[t,title,body]=list[index];
    const end=index+1<list.length?list[index+1][0]:1440;
    find('event-period').textContent=textTime(t)+' — '+textTime(end);
    find('event-index').textContent=String(index+1).padStart(2,'0')+' / '+String(list.length).padStart(2,'0');
    find('event-title').textContent=title;find('event-body').textContent=body;
  }
  function updateReadout(){
    const value=height(minute),time=textTime(minute);
    find('dial-hand').setAttribute('transform','rotate('+minute/4+' 62 62)');
    const direction=height(minute+5)-height(minute-5);
    const status=Math.abs(direction)<.009?'≈ 平潮':direction>0?'↗ 涨潮':'↘ 落潮';
    find('height').textContent=value.toFixed(2);find('trend').textContent=status;find('clock').textContent=time;
    slider.value=String(minute);slider.setAttribute('aria-valuetext',time+'，模拟潮位 '+value.toFixed(2)+' 米，'+status.slice(2));
    const event=eventAt(minute);
    if(event!==previousEvent){previousEvent=event;showEvent(event);}
    if(!geometry||!parts)return;
    const {x,y,left,bottom,narrow}=geometry,px=x(minute),py=y(value);
    parts.elapsed.setAttribute('width',px-left);parts.marker.setAttribute('transform','translate('+px+' 0)');
    parts.guide.setAttribute('y1',py+3);parts.guide.setAttribute('y2',bottom+5);parts.pin.setAttribute('transform','translate(0 '+py+')');
    extremes.forEach(o=>o.g.setAttribute('opacity',Math.abs(o.x-px)<(narrow?39:48)?0:1));
  }
  function setTime(t){minute=Math.max(0,Math.min(1440,Math.round(t/5)*5));updateReadout();}
  function selectStation(id){
    station=id;previousEvent=-1;
    const st=stations[id];
    document.querySelectorAll('[data-station]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.station===id)));
    find('station-caption').textContent=st.index+' / '+st.english.toUpperCase();
    find('station-name').textContent=st.name;find('project').textContent=st.project;find('result').textContent=st.result;
    renderChart();
  }
  document.querySelectorAll('[data-station]').forEach(b=>b.addEventListener('click',()=>selectStation(b.dataset.station)));
  slider.addEventListener('input',()=>setTime(Number(slider.value)));
  function atPointer(clientX){
    const bounds=plot.getBoundingClientRect();
    return (clientX-bounds.left-geometry.left)/(geometry.right-geometry.left)*1440;
  }
  plot.addEventListener('pointerdown',e=>{
    if(!e.isPrimary||e.button!==0)return;
    if(e.pointerType==='mouse')e.preventDefault();
    dragging=e.pointerId;plot.setPointerCapture(e.pointerId);setTime(atPointer(e.clientX));
  });
  window.addEventListener('pointermove',e=>{if(e.pointerId===dragging)setTime(atPointer(e.clientX));});
  window.addEventListener('pointerup',e=>{if(e.pointerId===dragging){setTime(atPointer(e.clientX));dragging=null;}});
  window.addEventListener('pointercancel',()=>{dragging=null;});
  window.addEventListener('blur',()=>{dragging=null;});
  function jump(step){const entries=stations[station].events,n=entries.length;setTime(entries[(eventAt(minute)+step+n)%n][0]);}
  find('prev-event').addEventListener('click',()=>jump(-1));
  find('next-event').addEventListener('click',()=>jump(1));
  createDial();
  selectStation(station);
  if('ResizeObserver' in window)new ResizeObserver(renderChart).observe(plot);
  else window.addEventListener('resize',renderChart);
})();
