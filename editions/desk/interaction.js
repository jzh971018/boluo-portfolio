const desktop=document.querySelector('.workspace'),windows=[...document.querySelectorAll('[data-window]')];
const start=document.getElementById('start'),menu=document.getElementById('menu');
let depth=2;
function menuState(open){menu.hidden=!open;start.setAttribute('aria-expanded',String(open))}
function front(win){windows.forEach(w=>w.classList.toggle('active',w===win));document.querySelectorAll('[data-task]').forEach(b=>b.classList.toggle('current',b.dataset.task===win?.dataset.window));if(win)win.style.zIndex=++depth}
function uncover(){front(windows.filter(w=>!w.hidden).sort((a,b)=>Number(b.style.zIndex)-Number(a.style.zIndex))[0])}
function openWindow(id,focus=true){const w=windows.find(el=>el.dataset.window===id);w.hidden=false;document.querySelector('[data-task="'+id+'"]').hidden=false;menuState(false);front(w);if(focus)w.focus({preventScroll:true})}
function hideWindow(win,close){const id=win.dataset.window;win.hidden=true;if(close){document.querySelector('[data-task="'+id+'"]').hidden=true;win.classList.remove('maxed');win.style.left='';win.style.top='';win.style.transform='';win.style.margin='';win.querySelector('[data-max]').setAttribute('aria-label','最大化'+win.getAttribute('aria-label'))}uncover();const next=windows.find(el=>el.classList.contains('active'));(next||document.querySelector('.shortcuts [data-open="'+id+'"]')).focus({preventScroll:true})}
function maximize(w){const yes=w.classList.toggle('maxed');w.querySelector('[data-max]').setAttribute('aria-label',(yes?'还原':'最大化')+w.getAttribute('aria-label'))}
document.querySelectorAll('[data-open]').forEach(b=>b.addEventListener('click',()=>openWindow(b.dataset.open)));
start.addEventListener('click',()=>menuState(menu.hidden));document.addEventListener('pointerdown',e=>{if(!menu.contains(e.target)&&!start.contains(e.target))menuState(false)});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!menu.hidden){menuState(false);start.focus()}});
windows.forEach(w=>{
 w.addEventListener('pointerdown',()=>front(w));w.addEventListener('focusin',()=>{if(!w.classList.contains('active'))front(w)});
 w.querySelector('[data-close]').addEventListener('click',()=>hideWindow(w,true));w.querySelector('[data-min]').addEventListener('click',()=>hideWindow(w,false));w.querySelector('[data-max]').addEventListener('click',()=>maximize(w));
 const title=w.querySelector('.titlebar');let drag=null;
 title.addEventListener('pointerdown',e=>{if(e.button!==0||e.target.closest('button')||w.classList.contains('maxed')||matchMedia('(max-width:680px)').matches)return;const box=w.getBoundingClientRect(),base=desktop.getBoundingClientRect();drag={x:e.clientX-box.left,y:e.clientY-box.top};w.style.left=box.left-base.left+'px';w.style.top=box.top-base.top+'px';w.style.transform='none';w.style.margin='0';title.setPointerCapture(e.pointerId)});
 title.addEventListener('pointermove',e=>{if(!drag)return;const base=desktop.getBoundingClientRect();w.style.left=Math.max(0,Math.min(base.width-w.offsetWidth,e.clientX-base.left-drag.x))+'px';w.style.top=Math.max(0,Math.min(base.height-title.offsetHeight-8,e.clientY-base.top-drag.y))+'px'});
 title.addEventListener('lostpointercapture',()=>drag=null);
});function clock(){document.getElementById('clock').textContent=new Date().toLocaleTimeString('zh-CN',{hour:'2-digit',minute:'2-digit',hour12:false})}clock();setInterval(clock,15000);openWindow('profile',false);
