(() => {
  const episodes = JSON.parse(document.getElementById('episodes').textContent);
  const buttons = [...document.querySelectorAll('.panel')];
  const dialog = document.getElementById('reader');
  const get = id => document.getElementById(id);
  const back = get('back'), next = get('forth');
  let current = 0;
  let opener;
  function draw(index) {
    current = index;
    const story = episodes[index];
    const poster = buttons[index].querySelector('img');
    get('scene').src = poster.src;
    get('scene').alt = poster.alt;
    get('quote').textContent = story.quote;
    get('episode').textContent = '第'+'一二三'[index]+'话';
    get('read-title').textContent = story.case;
    get('read-meta').textContent = story.name+' · '+story.type+' ／ '+story.tech;
    for (const key of ['scene','fix','result','stat']) get('read-'+key).textContent=story[key];
    get('counter').textContent = (index+1)+' / '+episodes.length;
    back.disabled = index===0;
    next.disabled = index===episodes.length-1;
    dialog.scrollTop=0;
  }
  buttons.forEach((button,index)=>button.addEventListener('click',()=>{
    opener=button;
    draw(index);
    dialog.showModal();
    document.documentElement.classList.add('reading-open');
    dialog.querySelector('.close').focus({preventScroll:true});
  }));
  back.addEventListener('click',()=>draw(current-1));
  next.addEventListener('click',()=>draw(current+1));
  dialog.querySelector('.close').addEventListener('click',()=>dialog.close());
  dialog.addEventListener('click',event=>{if(event.target===dialog)dialog.close()});
  dialog.addEventListener('close',()=>{document.documentElement.classList.remove('reading-open');opener?.focus({preventScroll:true})});
  dialog.addEventListener('keydown',event=>{
    if(event.key==='ArrowRight' && !next.disabled){event.preventDefault();draw(current+1)}
    if(event.key==='ArrowLeft' && !back.disabled){event.preventDefault();draw(current-1)}
  });
})();
