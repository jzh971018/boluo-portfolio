const bio=document.getElementById('bio');
document.querySelectorAll('[data-about]').forEach(el=>el.addEventListener('click',event=>{event.preventDefault();bio.showModal()}));
bio?.querySelector('button').addEventListener('click',()=>bio.close());
bio?.addEventListener('click',event=>{if(event.target===bio){const r=bio.getBoundingClientRect();if(event.clientX<r.left||event.clientX>r.right||event.clientY<r.top||event.clientY>r.bottom)bio.close()}});
document.addEventListener('keydown',event=>{
 if(bio?.open)return;
 if((event.key==='Enter'||event.key===' ')&&event.target.matches('[role=button]')){event.preventDefault();event.target.click()}
 if(event.key==='Escape'&&(document.querySelector('.article--current')||document.body.classList.contains('view-content')))document.querySelector('.button-back,.back')?.click()
});