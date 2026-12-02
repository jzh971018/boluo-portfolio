(() => {
  "use strict";
  const materials=[
    {name:"靛蓝",color:"#303650",light:"#a7a2bc"},
    {name:"丁香",color:"#ac86b7",light:"#d1b7d2"},
    {name:"朱橘",color:"#d45a3e",light:"#e18d64"}
  ];
  const projects=[
    {name:"拾页",kind:"团队知识库",motif:"菱窗纹",palette:0,text:"十万份团队文档里，有人只记得半句原文。我把标题、别名和正文分别建索引，再用同事搜过的问题回放排序。层层嵌套的菱窗，织的是一次次缩小的搜索范围。",value:"1.8 s → 240 ms",metric:"P95 检索响应时间",stack:"TypeScript / PostgreSQL"},
    {name:"码头",kind:"团队发布台",motif:"人字斜纹",palette:2,text:"从构建到回滚，以前要在五个窗口里核对版本。我把它们收进同一条发布记录，上一版的稳定镜像随手可找。往返交接的斜线，像一次部署的前进与折返。",value:"18 min → 4 min",metric:"一次部署耗时",stack:"Node.js / Docker"},
    {name:"折线",kind:"离线巡检",motif:"回廊纹",palette:1,text:"地下机房里信号时有时无。我让每次填写先落到设备本地，回到地面再按记录顺序同步。弯折却连续的回廊，留下了断网途中走过的每一步。",value:"72% → 99%",metric:"意外退出后的草稿恢复率",stack:"React / IndexedDB"}
  ];
  const el=id=>document.getElementById(id),sampleHolder=el("samples"),colorsHolder=el("colors");
  const palettes=projects.map(p=>p.palette),faces=projects.map(()=>false);
  let current=0;
  const serial=i=>String(i+1).padStart(2,"0");
  const colorButtons=materials.map((material,index)=>{
    const button=document.createElement("button");button.type="button";button.className="colorway";
    button.setAttribute("aria-label","换用"+material.name+"纱线");button.style.setProperty("--yarn",material.color);button.style.setProperty("--shine",material.light);
    const bobbin=document.createElement("i");bobbin.className="bobbin";bobbin.setAttribute("aria-hidden","true");
    const label=document.createElement("span");label.textContent=material.name;button.append(bobbin,label);colorsHolder.append(button);
    button.addEventListener("click",()=>{palettes[current]=index;update(true)});return button;
  });
  const sampleButtons=projects.map((project,index)=>{
    const button=document.createElement("button");button.type="button";button.className="sample";button.dataset.sample=String(index);
    button.setAttribute("aria-label","查看"+project.name+" · "+project.motif);
    const image=document.createElement("canvas");image.setAttribute("aria-hidden","true");
    const mount=document.createElement("span");mount.className="sample-thumb";mount.append(image);
    const label=document.createElement("span");label.className="sample-text";
    const number=document.createElement("small");number.textContent="BL / "+serial(index);
    const name=document.createElement("b");name.textContent=project.name+" · "+project.motif;
    label.append(number,name);
    const selected=document.createElement("span");selected.className="sample-mark";selected.setAttribute("aria-hidden","true");
    button.append(mount,label,selected);sampleHolder.append(button);
    weaveSwatch(image,index,project.palette);
    button.addEventListener("click",()=>{current=index;update(true)});return button;
  });
  function drawCanvas(){
    const p=projects[current],material=materials[palettes[current]],back=faces[current],face=back?"反面":"正面";
    weaveSwatch(el("cloth"),current,palettes[current],back);
    el("cloth").setAttribute("aria-label",p.name+" · "+p.motif+"，"+material.name+"配色，"+face);
    el("surface-text").textContent=face+" · "+p.motif;el("palette-text").textContent="经纬配色 / "+material.name;
    el("flip").setAttribute("aria-pressed",String(back));el("flip-text").textContent=back?"翻回正面":"翻看反面";
    colorButtons.forEach((button,i)=>button.setAttribute("aria-pressed",String(i===palettes[current])));
    weaveSwatch(sampleButtons[current].querySelector("canvas"),current,palettes[current],back);
  }
  function update(announce){
    const project=projects[current];el("project-title").textContent=project.name;
    el("issue").textContent=serial(current);el("sample-code").textContent="BL / "+serial(current);el("label-name").textContent=project.motif;
    el("discipline").textContent=project.kind+" · "+project.motif;
    el("description").textContent=project.text;el("metric-value").textContent=project.value;el("metric-label").textContent=project.metric;el("stack").textContent=project.stack;
    sampleButtons.forEach((b,i)=>b.setAttribute("aria-pressed",String(i===current)));
    drawCanvas();
    if(announce)el("status").textContent="当前织样："+el("cloth").getAttribute("aria-label")+"。";
  }
  el("flip").addEventListener("click",()=>{faces[current]=!faces[current];update(true)});
  [sampleButtons,colorButtons].forEach(group=>{
    group.forEach((btn,i)=>btn.addEventListener("keydown",event=>{
      let next;
      if(event.key==="ArrowRight")next=(i+1)%group.length;
      else if(event.key==="ArrowLeft")next=(i+group.length-1)%group.length;
      else if(event.key==="End")next=group.length-1;
      else if(event.key==="Home")next=0;
      else return;
      event.preventDefault();group[next].focus({preventScroll:true});group[next].click();
    }));
  });
  update(false);
})();
