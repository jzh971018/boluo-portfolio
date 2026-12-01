const shelf=document.querySelector('#scroll-wrap');
for(const figure of document.querySelectorAll('.bookshelf figure')){
 const book=figure.querySelector('.book'), layer=document.getElementById(book.dataset.book);
 const open=figure.querySelector('.buttons a'), close=layer.querySelector('.bb-nav-close');
 const nav=layer.querySelector('nav');
 const pages=[...layer.querySelectorAll('.bb-item')];
 const sync=()=>{
   const index=pages.findIndex(p=>p.style.display==='block');
   if(index<0)return;
   layer.querySelector('.folio').textContent=(index+1)+' / '+pages.length;
   layer.querySelector('.bb-nav-prev').setAttribute('aria-disabled',String(index===0));
   layer.querySelector('.bb-nav-next').setAttribute('aria-disabled',String(index===pages.length-1));
 };
 new MutationObserver(sync).observe(layer.querySelector('.bb-bookblock'),{subtree:true,attributes:true,attributeFilter:['style']});
 book.addEventListener('click',()=>open.click());
 book.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();open.click()}});
 open.addEventListener('click',()=>{layer.inert=false;shelf.inert=true;close.focus({preventScroll:true});sync()});
 close.addEventListener('click',()=>{layer.inert=true;shelf.inert=false;book.focus({preventScroll:true})});
 layer.addEventListener('keydown',e=>{const action={Escape:'.bb-nav-close',ArrowLeft:'.bb-nav-prev',ArrowRight:'.bb-nav-next'}[e.key];if(action){e.preventDefault();const btn=nav.querySelector(action);if(btn.getAttribute('aria-disabled')!=='true')btn.click()}});
 const info=figure.querySelector('.buttons a:nth-child(2)'), hide=figure.querySelector('.close-details');
 info.addEventListener('click',()=>{info.setAttribute('aria-expanded','true');hide.focus()});
 hide.addEventListener('click',()=>{info.setAttribute('aria-expanded','false');info.focus()});
}
