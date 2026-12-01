(() => {
  const script = document.currentScript;
  const editions = window.boluoEditions;
  if (!script || !editions || document.querySelector('boluo-style-menu')) return;
  const root = new URL('../',script.src);
  const current = editions.findIndex(item => item.id === script.dataset.edition);
  if (current < 0) return;
  const el = document.createElement('boluo-style-menu');
  document.body.append(el);
  const dom = el.attachShadow({mode:'open'});
  const style = document.createElement('style');
  style.textContent = `
    :host{all:initial;position:fixed;z-index:2147483000;right:0;top:43%;display:block;direction:ltr;font-family:"PingFang SC","Microsoft YaHei",system-ui,sans-serif;font-size:14px;color:#22291e;line-height:1.45;color-scheme:light}
    *,*::before,*::after{box-sizing:border-box}button{font:inherit;cursor:pointer}a{color:inherit;text-decoration:none}
    .handle{position:relative;display:flex;align-items:center;flex-direction:column;gap:4px;background:#eff5ce;color:#26331d;border:1px solid #70805b;border-right:0;border-radius:11px 0 0 11px;padding:9px 5px;box-shadow:0 2px 9px #10161025;font-size:10px;font-weight:750;line-height:1.3;letter-spacing:0}
    .grid-icon{width:13px;height:13px;display:grid;grid-template-columns:repeat(2,1fr);gap:2px}.grid-icon i{background:currentColor;border-radius:1px}
    dialog{position:fixed;inset:0;width:min(590px,94vw);max-width:94vw;max-height:86vh;max-height:86svh;margin:auto;padding:0;border:1px solid #a9b39a;border-radius:19px;background:#f9faef;color:#20291e;box-shadow:0 26px 110px #11190d66;font:inherit;line-height:1.45;overscroll-behavior:contain;overflow:auto}
    dialog::backdrop{background:#111811b8}header{padding:17px 20px 12px;border-bottom:1px solid #cdd4bc;display:flex;justify-content:space-between;gap:15px;align-items:center;background:#eff3df}
    .title{font-size:20px;font-weight:800;line-height:1.3}.current{display:block;font-size:12px;font-weight:450;color:#536149;margin-top:3px}.close{padding:6px 11px;border-radius:16px;border:1px solid #a8b297;background:#fbfcf4;color:#28341f}
    nav{padding:13px 17px;display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:6px}
    nav a{padding:10px 7px;border-radius:8px;line-height:1.35;display:block;border:1px solid transparent;font-size:13px;color:#253022;font-weight:650}
    nav small{display:block;color:#58644e;font-size:10px;font-weight:400;margin-top:2px}nav a:hover,nav a:focus-visible{background:#e6edd4}
    nav a[aria-current]{background:#d5e982;border-color:#a2b260}footer{padding:11px 20px 15px;border-top:1px solid #cdd4bc}
    footer a{font-size:13px;text-decoration:underline;text-underline-offset:3px}
    :focus-visible{outline:2px solid #576c2a;outline-offset:2px}
    @media(max-width:480px){:host{top:39%}.handle{padding:7px 4px;font-size:10px}dialog{border-radius:13px}header{padding:13px 14px 10px}nav{grid-template-columns:1fr 1fr;padding:9px 11px;gap:3px}nav a{padding:8px 6px}}
    @media print{:host{display:none!important}}
  `;
  dom.append(style);
  const button = document.createElement('button');
  button.type='button';button.className='handle';button.setAttribute('aria-haspopup','dialog');button.setAttribute('aria-label','切换网站风格');
  button.innerHTML='<span class="grid-icon" aria-hidden="true"><i></i><i></i><i></i><i></i></span><span>风格</span>';
  const dialog=document.createElement('dialog');
  dialog.setAttribute('aria-labelledby','styles-menu-title');
  dialog.innerHTML='<header><div class="title" id="styles-menu-title">切换风格<span class="current"></span></div><button class="close" type="button">关闭 ×</button></header><nav aria-label="全部风格"></nav><footer><a>回到首页 · 风格索引 ↗</a></footer>';
  dialog.querySelector('.current').textContent='当前 · '+editions[current].title;
  const nav=dialog.querySelector('nav');
  for (const [i,item] of editions.entries()) {
    const a=document.createElement('a'); a.href=new URL(item.path+'index.html',root); a.textContent=item.title;
    const group=document.createElement('small');group.textContent=item.group;a.append(group);
    if (i===current) a.setAttribute('aria-current','page');
    nav.append(a);
  }
  dialog.querySelector('footer a').href=new URL('index.html#styles',root);
  dom.append(button,dialog);
  button.addEventListener('click',()=>{
    if(typeof dialog.showModal!=='function'){location.href=new URL('index.html#styles',root);return}
    dialog.showModal();dialog.querySelector('.close').focus();document.documentElement.setAttribute('data-boluo-modal','');
  });
  dialog.querySelector('.close').addEventListener('click',()=>dialog.close());
  dialog.addEventListener('click',event=>{
    if(event.target!==dialog)return;
    const rect=dialog.getBoundingClientRect();
    if(event.clientX<rect.left||event.clientX>rect.right||event.clientY<rect.top||event.clientY>rect.bottom)dialog.close();
  });
  dialog.addEventListener('close',()=>{document.documentElement.removeAttribute('data-boluo-modal');button.focus({preventScroll:true})});
  ['keydown','keyup','keypress','click','pointerdown','pointerup','wheel'].forEach(type=>dom.addEventListener(type,event=>event.stopPropagation()));
  const lock=document.createElement('style'); lock.textContent='html[data-boluo-modal]{overflow:hidden!important}'; document.head.append(lock);
})();
