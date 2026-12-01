(() => {
  const editions = window.boluoEditions;
  const views = [...document.querySelectorAll('[data-view]')];
  const mascot = document.getElementById('mascot');
  const descriptions = {front:'正面的菠萝吹雪，戴着黑色方框墨镜',left:'菠萝吹雪朝画面左侧，露出墨镜侧边',back:'菠萝吹雪的背影，头顶两片小绿叶',right:'菠萝吹雪朝画面右侧，露出墨镜侧边'};
  views.forEach((button,index) => button.addEventListener('click', () => {
    const view = button.dataset.view;
    mascot.src = './assets/mascot/' + view + '.png';
    mascot.alt = descriptions[view];
    views.forEach(b => b.setAttribute('aria-pressed',String(b === button)));
    document.getElementById('pose-label').textContent = button.textContent;
    document.getElementById('pose-count').textContent = String(index+1).padStart(2,'0') + ' / 04';
  }));

  const groups = ['全部','交互体验','视觉实验','图文叙事','简历排版'];
  const cards = document.getElementById('cards');
  const filters = document.getElementById('filters');
  const count = document.getElementById('count');
  const filterButtons = groups.map(group => {
    const button = document.createElement('button');
    button.textContent = group;
    button.type = 'button';
    button.addEventListener('click', () => {
      const url = new URL(location.href);
      if (group === '全部') url.searchParams.delete('group');
      else url.searchParams.set('group', group);
      try {history.replaceState(null,'',url);} catch {}
      show(group);
    });
    filters.append(button);
    return button;
  });
  const links = editions.map((item,index) => {
    const a = document.createElement('a');
    a.className = 'card';
    a.href = './' + item.path + 'index.html';
    a.dataset.edition = item.id;
    const shot = document.createElement('div');
    shot.className = 'shot';
    const img = new Image();
    img.src = './assets/previews/' + item.id + '.webp';
    img.width = 720; img.height = 420; img.alt = '';
    if(index>2) img.loading='lazy';
    shot.append(img);
    const line = document.createElement('div'); line.className = 'card-head';
    const heading = document.createElement('h3'); heading.textContent=item.title;
    const arrow = document.createElement('span'); arrow.className='arrow'; arrow.ariaHidden='true'; arrow.textContent='↗';
    const note = document.createElement('p'); note.textContent=item.note;
    line.append(heading,arrow); a.append(shot,line,note); cards.append(a);
    return a;
  });
  function show(selected) {
    const group = groups.includes(selected) ? selected : '全部';
    let visible = 0;
    links.forEach((link,i)=>{
      link.hidden = group !== '全部' && editions[i].group !== group;
      if (!link.hidden) visible++;
    });
    filterButtons.forEach((button,i)=>button.setAttribute('aria-pressed',String(groups[i]===group)));
    count.textContent = visible === editions.length ? '共 '+visible+' 种风格' : group+' · '+visible+' 种';
  }
  show(new URL(location.href).searchParams.get('group'));
})();
