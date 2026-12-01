(function(){
  var reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  var fine = matchMedia('(hover:hover) and (pointer:fine)').matches;
  var $ = function(s,r){return (r||document).querySelector(s)}, $$ = function(s,r){return [].slice.call((r||document).querySelectorAll(s))};
  var clamp = function(v,a,b){return Math.max(a,Math.min(b,v))};
  var wide = function(){return innerWidth > 960};

  /* 逐字拆分 */
  $$('[data-split],[data-words]').forEach(function(el){
    var t = el.textContent; el.textContent = '';
    t.split('').forEach(function(c,i){var s = document.createElement(el.hasAttribute('data-split') ? 'i' : 'span'); if (el.hasAttribute('data-words')) s.className = 'w'; s.style.setProperty('--i', i); s.textContent = c; el.appendChild(s)});
  });
  var chars = [];
  $$('[data-scrub]').forEach(function(p){
    (function walk(n){
      [].slice.call(n.childNodes).forEach(function(c){
        if (c.nodeType === 3){var f = document.createDocumentFragment(); c.textContent.split('').forEach(function(ch){var s = document.createElement('span'); s.className = 'ch'; s.textContent = ch; f.appendChild(s); chars.push(s)}); n.replaceChild(f, c)}
        else if (c.nodeType === 1) walk(c);
      });
    })(p);
  });
  $$('.pills').forEach(function(p){$$('span', p).forEach(function(s,i){s.style.setProperty('--i', i)})});

  document.body.classList.add('loaded');

  /* 数字滚动、出现 */
  function count(el){
    var to = +el.dataset.count; if (reduce) return; var a = performance.now();
    (function step(now){var k = clamp((now - a)/1400,0,1); el.textContent = Math.round(to*(1 - Math.pow(1-k,3))); if (k < 1) requestAnimationFrame(step)})(a);
  }
  var io = new IntersectionObserver(function(es){
    es.forEach(function(e){if (!e.isIntersecting) return; e.target.classList.add('in'); $$('[data-count]', e.target).forEach(count); io.unobserve(e.target)});
  }, {threshold:.2});
  $$('.rv').forEach(function(n){if (reduce) n.classList.add('in'); else io.observe(n)});

  /* 元素引用 */
  var nav = $('#nav'), links = $$('.nav a.lk'), ind = $('#ind'), rail = $$('#rail a');
  var secs = ['#top','#about','#works','#path','#skills','#contact'].map(function(s){return $(s)});
  var works = $('#works'), pin = $('#pin'), track = $('#track'), hbar = $('#hbar');
  var jobs = $$('.job'), tl = $('#tl'), yr = $('#yr'), org = $('#org'), role = $('#role'), cnt = $('#cnt'), dots = $$('#dots i');
  var ghosts = $$('.ghost'), heroIn = $('#heroIn'), hero = $('#top'), marq = $('#marq');
  var thread = $('#thread'), tfg = $('.fg', thread), tbg = $('.bg', thread), tdot = $('circle', thread), main = $('#main'), tlen = 0;
  var pinOn = false, dist = 0, curJob = -1, lastY = scrollY, vel = 0, mx = 0;

  var top = function(el){return el.getBoundingClientRect().top + scrollY};

  /* 尺寸相关：横向滚动距离、贯穿线 */
  function layout(){
    pinOn = wide() && innerHeight >= 620 && !reduce;
    works.classList.toggle('pinned', pinOn);
    if (pinOn){dist = Math.max(0, track.scrollWidth - innerWidth); works.style.height = innerHeight + dist + 'px'}
    else {works.style.height = ''; track.style.transform = ''; dist = 0}
    if (!wide()){heroIn.style.transform = '';heroIn.style.opacity = ''}
    tick();
  }

  /* 滚动驱动的一切 */
  function tick(){
    var y = scrollY, vh = innerHeight;
    vel = y - lastY; lastY = y;

    /* 导航：往下滚收起，往上滚出现；高亮滑块 */
    nav.classList.toggle('hide', vel > 4 && y > 400);
    var cur = 0; secs.forEach(function(s,i){if (top(s) <= y + vh*.4) cur = i});
    rail.forEach(function(a,i){a.classList.toggle('on', i === cur)});
    links.forEach(function(a,i){a.classList.toggle('on', i === cur - 1)});
    var on = links[cur - 1];
    if (on){ind.style.opacity = 1; ind.style.left = on.offsetLeft + 'px'; ind.style.width = on.offsetWidth + 'px'} else ind.style.opacity = 0;

    /* 首屏：内容慢半拍下沉并淡出 */
    if (!reduce && wide() && y < vh*1.2){var hp = clamp(y/vh,0,1); heroIn.style.transform = 'translateY(' + y*.28 + 'px) scale(' + (1 - hp*.06) + ')'; heroIn.style.opacity = 1 - hp*1.1}

    /* 关于我：文字随滚动逐字点亮 */
    var at = $('#aboutTxt').getBoundingClientRect();
    var ap = clamp((vh*.82 - at.top)/(at.height*.9 + vh*.12), 0, 1), n = Math.round(ap*chars.length);
    for (var i = 0; i < chars.length; i++){var want = i < n; if (chars[i]._l !== want){chars[i]._l = want; chars[i].classList.toggle('lit', want)}}

    /* 成果：竖着滚变横着走 */
    if (pinOn){var wp = clamp((y - top(works))/Math.max(dist,1), 0, 1); track.style.transform = 'translate3d(' + (-wp*dist) + 'px,0,0)'; hbar.style.transform = 'scaleX(' + wp + ')'}

    /* 经历：进度线、当前卡片、左侧年份 */
    var tr = tl.getBoundingClientRect();
    tl.style.setProperty('--tp', clamp((vh*.5 - tr.top)/tr.height, 0, 1));
    var best = 0, bd = 1e9;
    jobs.forEach(function(j,i){var r = j.getBoundingClientRect(), d2 = Math.abs(r.top + r.height/2 - vh*.5); if (d2 < bd){bd = d2; best = i}});
    if (best !== curJob){
      curJob = best;
      jobs.forEach(function(j,i){j.classList.toggle('act', i === best); j.classList.toggle('past', i < best)});
      dots.forEach(function(d,i){d.classList.toggle('on', i === best)});
      var j = jobs[best]; yr.classList.add('sw');
      setTimeout(function(){yr.firstChild.textContent = j.dataset.year; org.textContent = j.dataset.org; role.textContent = j.dataset.role; cnt.textContent = '0' + (best + 1); yr.classList.remove('sw')}, 200);
    }

    /* 背景大字视差 */
    ghosts.forEach(function(g){var r = g.parentNode.getBoundingClientRect(); if (r.bottom < 0 || r.top > vh) return; g.style.transform = 'translate3d(' + (r.top*(+g.dataset.speed)) + 'px,0,0)'});


  }
  var queued = false;
  addEventListener('scroll', function(){if (!queued){queued = true; requestAnimationFrame(function(){queued = false; tick()})}}, {passive:true});
  var rt; addEventListener('resize', function(){clearTimeout(rt); rt = setTimeout(layout, 150)});
  layout(); addEventListener('load', layout); if (document.fonts && document.fonts.ready) document.fonts.ready.then(layout);

  /* 跑马灯：跟着滚动方向和速度走 */
  if (!reduce){
    var dir = -1;
    (function loop(){
      if (Math.abs(vel) > 1) dir = vel > 0 ? -1 : 1;
      mx += dir*(.7 + Math.min(Math.abs(vel)*.25, 14)); vel *= .9;
      var half = marq.scrollWidth/2; if (mx <= -half) mx += half; if (mx > 0) mx -= half;
      marq.style.transform = 'translate3d(' + mx + 'px,0,0)';
      requestAnimationFrame(loop);
    })();
  }

  /* 板块之间互相跳转，并让目标闪一下 */
  function goTo(el){
    var y;
    if (pinOn && track.contains(el)) y = top(works) + clamp(el.offsetLeft - (innerWidth - el.offsetWidth)/2, 0, dist) + 2;
    else {
      if (!pinOn && track.contains(el)) track.scrollTo({left:el.offsetLeft-(track.clientWidth-el.offsetWidth)/2,behavior:reduce?'auto':'smooth'});
      y = top(el) - Math.max(90, (innerHeight - el.offsetHeight)/2);
    }
    scrollTo({top:y, behavior: reduce ? 'auto' : 'smooth'});
    setTimeout(function(){el.classList.remove('ping'); void el.offsetWidth; el.classList.add('ping')}, reduce ? 0 : 850);
  }
  document.addEventListener('click', function(e){
    var g = e.target.closest('[data-go]'), a = e.target.closest('a[href^="#"]');
    if (g){e.preventDefault(); var t = $(g.dataset.go); if (t) goTo(t)}
    else if (a){var t2 = $(a.getAttribute('href')); if (t2){e.preventDefault(); scrollTo({top: top(t2) + (t2 === works && pinOn ? 2 : -65), behavior: reduce ? 'auto' : 'smooth'})}}
  });
  /* 色条和经历互相呼应 */
  $$('.gantt button').forEach(function(b){
    var j = $(b.dataset.go);
    b.addEventListener('mouseenter', function(){$$('.gantt button').forEach(function(o){if (o.dataset.go === b.dataset.go) o.classList.add('hl')})});
    b.addEventListener('mouseleave', function(){$$('.gantt button.hl').forEach(function(o){o.classList.remove('hl')})});
  });

  const portrait = document.querySelector('.portrait');
  const switcher = document.querySelector('.ink-switch');
  switcher.addEventListener('click', () => {
    const original = portrait.classList.toggle('original');
    switcher.setAttribute('aria-pressed', String(original));
    switcher.textContent = original ? '看蓝墨 ↙' : '看原色 ↗';
  });
  const menuButton = document.querySelector('.menu-toggle');
  function closeMenu() {
    nav.classList.remove('menu-open');
    menuButton.setAttribute('aria-expanded','false');
  }
  menuButton.addEventListener('click', () => {
    const open = nav.classList.toggle('menu-open');
    menuButton.setAttribute('aria-expanded',String(open));
  });
  document.addEventListener('click',event => {
    if(!nav.contains(event.target) || event.target.closest('.lk')) closeMenu();
  });
  document.addEventListener('keydown',event => {
    if(event.key === 'Escape' && nav.classList.contains('menu-open')) { closeMenu(); menuButton.focus(); }
  });
  document.querySelectorAll('[data-step]').forEach(button => {
    button.addEventListener('click',() => {
      const cards = [...track.children];
      const center = innerWidth / 2;
      const distance = el => { const box = el.getBoundingClientRect();return Math.abs(box.left + box.width / 2 - center); };
      const closest = cards.reduce((a,b) => distance(a) <= distance(b) ? a : b);
      const target = cards[clamp(cards.indexOf(closest) + Number(button.dataset.step),0,cards.length - 1)];
      goTo(target);
    });
  });

  /* 下载 PDF、复制 */
  {
    var offlinePDF = document.getElementById('resume-file').href;
    $$('[data-pdf]').forEach(function(link){link.href = offlinePDF});
  }
  $$('[data-copy]').forEach(function(b){
    b.addEventListener('click', function(){
      var v = b.dataset.copy, done = function(){b.textContent = '已复制'; setTimeout(function(){b.textContent = '复制'}, 1600)};
      function fb(){var t = document.createElement('textarea'); t.value = v; document.body.appendChild(t); t.select(); try{if(document.execCommand('copy'))done();else throw Error()}catch(e){prompt('请复制以下内容',v)} t.remove()}
      if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(v).then(done, fb); else fb();
    });
  });
})();
