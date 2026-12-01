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

  /* 开场：3D 数字、文字环、飞来的字母，数完穿过去 */
  var loader = $('#loader');
  function start(){document.body.classList.add('loaded')}
  if (reduce){start()} else (function(){
    var ld3 = $('#ld3'), ldn = $('#ldn'), ldb = $('#ldb'), cv = $('#ldc'), cx2 = cv.getContext('2d');
    var R = Math.min(innerWidth*.3, 380), layers = [], lmx = 0, lmy = 0, done = false, t0 = performance.now(), DUR = 2100;
    for (var z = 0; z < 14; z++){var sp = document.createElement('span'); sp.style.setProperty('--z', z); sp.textContent = '0'; ldn.appendChild(sp); layers.push(sp)}
    $$('[data-ring]').forEach(function(r){
      var txt = new Array(+r.dataset.rep + 1).join(r.dataset.ring), n = txt.length;
      txt.split('').forEach(function(c,i){var sp = document.createElement('span'); sp.textContent = c; sp.style.setProperty('--a', (i*360/n) + 'deg'); sp.style.setProperty('--R', (R*(+r.dataset.r)) + 'px'); r.appendChild(sp)});
    });
    /* 从远处飞来的字母 */
    var dpr = Math.min(devicePixelRatio || 1, 2), W, H, P = [], AZ = '{}[]<>/=()+01ABCDEFGH', COL = ['255,255,255','255,212,58','255,106,77','120,145,255'];
    function size(){W = cv.width = innerWidth*dpr; H = cv.height = innerHeight*dpr}
    size(); addEventListener('resize', size);
    function spawn(p, far){p.x = (Math.random()*2 - 1)*1.3; p.y = (Math.random()*2 - 1)*1.3; p.z = far ? 1 : Math.random()*.95 + .05; p.c = AZ[Math.random()*AZ.length|0]; p.k = COL[Math.random()*4|0]; return p}
    for (var i = 0; i < 90; i++) P.push(spawn({}, false));
    var speed = .0035;
    function onMove(e){lmx = e.clientX/innerWidth - .5; lmy = e.clientY/innerHeight - .5}
    addEventListener('mousemove', onMove);
    function finish(){removeEventListener('resize', size); removeEventListener('mousemove', onMove); loader.parentNode.removeChild(loader)}
    (function frame(now){
      if (!loader.isConnected) return;
      var k = clamp((now - t0)/DUR, 0, 1), e = k < .5 ? 2*k*k : 1 - Math.pow(-2*k + 2, 2)/2, v = Math.round(e*100), t = (now - t0)/1000;
      if (layers[0].textContent !== String(v)) layers.forEach(function(l){l.textContent = v});
      ldb.style.width = e*100 + '%';
      if (!done) ld3.style.transform = 'rotateY(' + (Math.sin(t*1.1)*16 + lmx*38) + 'deg) rotateX(' + (Math.cos(t*.9)*9 - lmy*30) + 'deg)';
      cx2.clearRect(0,0,W,H); cx2.textAlign = 'center'; cx2.textBaseline = 'middle';
      for (var i = 0; i < P.length; i++){
        var p = P[i]; p.z -= speed; if (p.z <= .02) spawn(p, true);
        var s2 = 1/p.z, px = W/2 + p.x*s2*W*.22 - lmx*60*s2, py = H/2 + p.y*s2*H*.22 - lmy*60*s2, fs = 9*s2*dpr;
        if (px < -80 || px > W + 80 || py < -80 || py > H + 80){spawn(p, true); continue}
        cx2.font = '800 ' + fs + 'px Disp, Arial'; cx2.fillStyle = 'rgba(' + p.k + ',' + clamp((1 - p.z)*1.1, 0, .85) + ')';
        cx2.fillText(p.c, px, py);
      }
      if (k >= 1 && !done){
        done = true; speed = .03;
        loader.classList.add('out'); void ld3.offsetWidth;
        ld3.style.transform = 'translateZ(1250px) rotateZ(24deg)';
        setTimeout(start, 520); setTimeout(finish, 1300);
      }
      requestAnimationFrame(frame);
    })(t0);
  })();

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
    if (wide() && !reduce){
      var W = main.clientWidth, H = main.scrollHeight, xl = Math.max(20, (W - 1200)/2 - 26), xr = W - xl;
      thread.setAttribute('width', W); thread.setAttribute('height', H);
      var side = 1, x = xr, m0 = top(main), ya = top(secs[1]) - m0 + 24, d = 'M' + x + ' ' + ya, yz = ya;
      for (var i = 2; i < secs.length; i++){
        var yb = top(secs[i]) - m0;
        if (i === secs.length - 1){d += ' L' + x + ' ' + (yb - 150) + ' C' + x + ' ' + (yb - 50) + ',' + W/2 + ' ' + (yb - 90) + ',' + W/2 + ' ' + (yb + 6); yz = yb + 6; break}
        var nx = side ? xl : xr;
        d += ' L' + x + ' ' + (yb - 50) + ' C' + x + ' ' + (yb + 40) + ',' + nx + ' ' + (yb - 20) + ',' + nx + ' ' + (yb + 70);
        x = nx; side = 1 - side;
      }
      tfg.setAttribute('d', d); tbg.setAttribute('d', d);
      tlen = tfg.getTotalLength(); tfg.style.strokeDasharray = tlen; thread.dataset.y0 = ya; thread.dataset.y1 = yz;
    }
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

    if (reduce) return;

    /* 首屏：内容慢半拍下沉并淡出 */
    if (wide() && y < vh*1.2){var hp = clamp(y/vh,0,1); heroIn.style.transform = 'translateY(' + y*.28 + 'px) scale(' + (1 - hp*.06) + ')'; heroIn.style.opacity = 1 - hp*1.1}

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

    /* 贯穿线 */
    if (tlen){
      var y0 = +thread.dataset.y0, y1 = +thread.dataset.y1, ty = clamp(y + vh*.6 - top(main), y0, y1), lo = 0, hi = tlen;
      for (var k = 0; k < 18; k++){var mid = (lo + hi)/2; if (tfg.getPointAtLength(mid).y < ty) lo = mid; else hi = mid}
      tfg.style.strokeDashoffset = tlen - lo;
      var p = tfg.getPointAtLength(lo); tdot.setAttribute('cx', p.x); tdot.setAttribute('cy', p.y); tdot.style.opacity = ty > y0 && ty < y1 ? 1 : 0;
    }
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
    else if (a){var t2 = $(a.getAttribute('href')); if (t2){e.preventDefault(); scrollTo({top: top(t2) + (t2 === works ? 2 : -10), behavior: reduce ? 'auto' : 'smooth'})}}
  });
  /* 色条和经历互相呼应 */
  $$('.gantt button').forEach(function(b){
    var j = $(b.dataset.go);
    b.addEventListener('mouseenter', function(){$$('.gantt button').forEach(function(o){if (o.dataset.go === b.dataset.go) o.classList.add('hl')})});
    b.addEventListener('mouseleave', function(){$$('.gantt button.hl').forEach(function(o){o.classList.remove('hl')})});
  });

  /* 鼠标：光标、视差、倾斜、磁吸 */
  if (fine && !reduce){
    var cur = $('#cur'), cx = 0, cy = 0, tx = 0, ty = 0, arch = $('.arch');
    addEventListener('mousemove', function(e){
      tx = e.clientX; ty = e.clientY; cur.classList.add('on');
      cur.classList.toggle('big', !!e.target.closest('a,button,.card,.cert,.way'));
      var nx = e.clientX/innerWidth - .5, ny = e.clientY/innerHeight - .5;
      if (scrollY < innerHeight) arch.style.transform = 'rotateY(' + nx*18 + 'deg) rotateX(' + (-ny*14) + 'deg)';
      $$('[data-depth]').forEach(function(el){var r = el.getBoundingClientRect(); if (r.bottom < 0 || r.top > innerHeight) return; var d = +el.dataset.depth; el.style.translate = (nx*d) + 'px ' + (ny*d) + 'px'});
    });
    (function follow(){cx += (tx - cx)*.2; cy += (ty - cy)*.2; cur.style.transform = 'translate3d(' + cx + 'px,' + cy + 'px,0)'; requestAnimationFrame(follow)})();
    $$('.tilt').forEach(function(el){
      el.addEventListener('mousemove', function(e){var r = el.getBoundingClientRect(), px = (e.clientX - r.left)/r.width - .5, py = (e.clientY - r.top)/r.height - .5; var k = el.offsetWidth > 300 ? 7 : 14; el.style.transform = 'rotateY(' + px*k + 'deg) rotateX(' + (-py*k) + 'deg) translateZ(10px)'; el.style.setProperty('--gx', (px + .5)*100 + '%'); el.style.setProperty('--gy', (py + .5)*100 + '%')});
      el.addEventListener('mouseleave', function(){el.style.transform = ''});
    });
    $$('.mag').forEach(function(el){
      el.addEventListener('mousemove', function(e){var r = el.getBoundingClientRect(); el.style.transform = 'translate(' + (e.clientX - r.left - r.width/2)*.3 + 'px,' + (e.clientY - r.top - r.height/2)*.4 + 'px)'});
      el.addEventListener('mouseleave', function(){el.style.transform = ''});
    });
  }

  /* 下载 PDF、复制 */
  if (location.protocol === 'file:') {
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
