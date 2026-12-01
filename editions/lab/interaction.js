const projects=[{"name": "拾页", "sub": "团队知识库", "org": "纸间协作", "year": "2023–2025", "a": "1,800", "b": "240", "unit": "ms", "metric": "P95 查询耗时", "pct": 13.333, "kind": "检索", "tech": "TypeScript / PostgreSQL", "title": "十万条文档里，一次搜索要等多久？", "scene": "知识库里，明明记得标题的几个字，敲下回车后却要等将近两秒。文档越多，带权限过滤的查询就越慢。", "change": "我回放了一批真实使用方式的查询，把权限判断移进查询语句，再为最常用的筛选组合建立索引。", "result": "在同一份十万条文档的回放集上，P95 查询耗时从 1,800 毫秒降到 240 毫秒。"}, {"name": "码头", "sub": "团队发布台", "org": "果核工具室", "year": "2025–至今", "a": "18", "b": "4", "unit": "min", "metric": "单次发布耗时", "pct": 22.222, "kind": "交付", "tech": "Node.js / Docker", "title": "发布按钮按下以后，那十四分钟去了哪？", "scene": "提交一个小改动，要等依赖安装和整套测试串行跑完。一次常规发布花 18 分钟，大多数时间都在重复昨天的工作。", "change": "我让未变动的依赖走缓存，把测试拆成四组并行。构建产物只生成一次，预览、验证和回滚都用这一份。", "result": "同一条发布流水线从 18 分钟缩到 4 分钟。补齐重试、超时与回滚用例后，核心模块的分支覆盖率从 62% 提高到 91%。"}, {"name": "折线", "sub": "离线巡检手记", "org": "岛屿软件", "year": "2021–2023", "a": "72", "b": "99", "unit": "%", "metric": "草稿恢复率", "pct": 99, "kind": "离线", "tech": "React / IndexedDB", "title": "走进地下机房，先关掉网络。", "scene": "跟着巡检员走进地下机房，我才发现最费时间的是重填表单。走回有信号的地方，刚录的设备状态已经丢了。", "change": "让每次输入先写进本机的 IndexedDB。网络恢复后再按顺序同步，刷新或重开页面时先找回本地草稿。", "result": "在同一批断网、刷新和重开测试中，完整恢复的草稿从 72% 提高到 99%。"}];
 const find=id=>document.getElementById(id);
 function show(i){
  const p=projects[i],nodes=document.querySelectorAll('[data-project]');
  nodes.forEach((button,index)=>button.setAttribute('aria-pressed',String(i===index)));
  find('lcd-label').textContent=p.name+' / '+p.metric;find('lcd-channel').textContent='CH.0'+(i+1);
  find('lcd-num').textContent=p.b;find('lcd-unit').textContent=p.unit;
  const a=Number(p.a.replace(',','')),b=Number(p.b),max=Math.max(a,b);
  find('before-bar').style.width=(100*a/max)+'%';find('after-bar').style.width=(100*b/max)+'%';
  find('before-num').textContent=p.a;find('after-num').textContent=p.b;
  find('report-meta').textContent=p.year+' / '+p.org;find('case-title').textContent=p.name+' / '+p.sub;
  find('tech').textContent=p.tech;find('case-text').replaceChildren(...[p.scene,p.change,p.result].map(text=>{const el=document.createElement('p');el.textContent=text;return el}));
 }
 document.querySelectorAll('[data-project]').forEach((button,i)=>button.addEventListener('click',()=>show(i)));
