(() => {
  const hero = document.querySelector('.hero');
  const canvas = hero.querySelector('.sky');
  const ctx = canvas.getContext('2d');
  const switcher = hero.querySelector('.motion-switch');
  const motionPreference = matchMedia('(prefers-reduced-motion: reduce)');
  const finePointer = matchMedia('(hover: hover) and (pointer: fine)');
  const tau = 2 * Math.PI;
  let running = !motionPreference.matches;
  let visible = true;
  let frame = 0;
  let prev = 0;
  let phase = 1.4;
  let width = 0;
  let height = 0;
  let pointer = null;

  // Deterministic stars keep the same sky when the viewport resizes.
  let seed = 2427;
  const random = () => {
    seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
    return seed / 4294967296;
  };
  const stars = Array.from({length: 103}, () => ({
    x: random(), y: random(), size: .4 + random() * 1.15, glow: .19 + random() * .53
  }));
  const gradientColors = [
    [0, '#3e53ad'], [.19, '#7970ff'], [.40, '#d955ff'],
    [.57, '#ff7bc6'], [.73, '#9377ff'], [.89, '#56c4ee'], [1, '#58ffe2']
  ];
  let ribbon;
  let pointerX = 0;
  let pointerY = 0;
  const inMotion = () => running && visible && !document.hidden;

  function draw() {
    if (!ctx || !width || !height) return;
    const mobile = width < 701;
    const stage = height - (mobile ? 36 : 48);
    ctx.clearRect(0, 0, width, height);
    ctx.save();
    const starCount = mobile ? 60 : stars.length;
    for (let i = 0; i < starCount; i++) {
      const star = stars[i];
      const x = star.x * width;
      const y = star.y * stage;
      ctx.globalAlpha = star.glow * (.85 + .15 * Math.sin(phase * .35 + i));
      ctx.fillStyle = i % 4 === 0 ? '#ffc5ec' : '#cbddff';
      ctx.beginPath();
      ctx.arc(x, y, star.size, 0, tau);
      ctx.fill();
      if (i % 19 === 0) {
        const ray = star.size * 3.5;
        ctx.fillRect(x - .45, y - ray, .9, 2 * ray);
        ctx.fillRect(x - ray, y - .45, 2 * ray, .9);
      }
    }
    // Trace a single twisted sheet of light. Its low left edge leaves space for the résumé.
    const rows = mobile ? 22 : 36;
    const steps = Math.ceil(width / (mobile ? 7 : 13));
    ctx.strokeStyle = ribbon;
    ctx.lineJoin = 'round';
    for (let row = 0; row < rows; row++) {
      const v = row / (rows - 1) - .5;
      ctx.globalAlpha = .19 + .43 * Math.pow(Math.abs(v) * 2, 1.6);
      ctx.lineWidth = row === 0 || row === rows - 1 ? 1.25 : .8;
      ctx.beginPath();
      for (let i = 0; i <= steps; i++) {
        const u = i / steps;
        const angle = 5.4 * u + phase * .12;
        const axis = mobile
          ? .87 + .06 * Math.sin(5.3 * u + .25) - .19 * u
          : .84 + .12 * Math.sin(4.8 * u + .25) - .28 * u;
        const spread = (mobile ? .17 : .25) * Math.cos(angle + .9);
        const ripple = .021 * Math.sin(9 * u + v * 3.9 + phase * .28);
        const x = u * width;
        const y = stage * (axis + v * spread + ripple + .012 * Math.sin(phase * .35 + u * 4))
          + (pointerY * 11 + pointerX * 4) * Math.sin(Math.PI * u);
        if (i === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.stroke();
    }
    ctx.restore();
  }

  function sizeCanvas() {
    width = canvas.clientWidth;
    height = canvas.clientHeight;
    if (!ctx || !width || !height) return;
    const ratio = Math.min(devicePixelRatio || 1, 1.75);
    canvas.width = Math.round(width * ratio);
    canvas.height = Math.round(height * ratio);
    ctx.setTransform(canvas.width / width, 0, 0, canvas.height / height, 0, 0);
    ribbon = ctx.createLinearGradient(0, 0, width, 0);
    gradientColors.forEach(([at, color]) => ribbon.addColorStop(at, color));
    draw();
  }
  function animate(now) {
    frame = 0;
    if (!inMotion()) return;
    if (!prev || now - prev >= 32) {
      phase += prev ? Math.min(65, now - prev) / 1000 : 0;
      prev = now;
      pointerX += ((pointer?.x || 0) - pointerX) * .2;
      pointerY += ((pointer?.y || 0) - pointerY) * .2;
      draw();
    }
    frame = requestAnimationFrame(animate);
  }
  function resetPointer() {
    pointer = null;
    hero.classList.remove('pointer-active');
    hero.style.removeProperty('--tilt-x');
    hero.style.removeProperty('--tilt-y');
  }
  function sync() {
    cancelAnimationFrame(frame);
    frame = prev = 0;
    hero.classList.toggle('effects-paused', !running);
    hero.classList.toggle('effects-asleep', !visible || document.hidden);
    switcher.setAttribute('aria-pressed', String(running));
    switcher.querySelector('span').textContent = running ? '暂停光效' : '播放光效';
    if (!inMotion()) resetPointer();
    if (ctx && inMotion()) frame = requestAnimationFrame(animate);
  }
  switcher.addEventListener('click', () => { running = !running; sync(); });
  motionPreference.addEventListener('change', event => { running = !event.matches; sync(); });
  document.addEventListener('visibilitychange', sync);
  hero.addEventListener('pointerleave', resetPointer);
  hero.addEventListener('pointermove', event => {
    if (!inMotion() || !finePointer.matches || event.pointerType === 'touch') return;
    const bounds = hero.getBoundingClientRect();
    const x = event.clientX - bounds.left;
    const y = event.clientY - bounds.top;
    pointer = {x: 2 * x / width - 1, y: 2 * y / height - 1};
    hero.style.setProperty('--light-x', x + 'px');
    hero.style.setProperty('--light-y', y + 'px');
    hero.style.setProperty('--tilt-x', (-3 * pointer.y).toFixed(2) + 'deg');
    hero.style.setProperty('--tilt-y', (4 * pointer.x).toFixed(2) + 'deg');
    hero.classList.add('pointer-active');
  }, {passive: true});
  new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; sync(); }).observe(hero);
  new ResizeObserver(sizeCanvas).observe(canvas);
  sizeCanvas();
  sync();
})();
