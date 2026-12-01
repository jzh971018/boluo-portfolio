(() => {
  const notes = [...document.querySelectorAll('.entry')];
  const links = [...document.querySelectorAll('.index a')];
  function showNote(id) {
    if (!notes.some(article => article.id === id)) return;
    notes.forEach(article => {article.hidden = article.id !== id;});
    links.forEach(link => {
      if (link.hash === '#' + id) link.setAttribute('aria-current','page');
      else link.removeAttribute('aria-current');
    });
  }
  function fromHash() {
    const matching = notes.find(article => '#' + article.id === location.hash);
    if (matching) showNote(matching.id);
  }
  showNote(notes[0].id);
  fromHash();
  document.querySelector('.reader').addEventListener('click', event => {
    const link = event.target.closest('a[href^="#note-"]');
    if (!link || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    const id = link.hash.slice(1);
    showNote(id);
    if (location.hash !== link.hash) history.pushState(null, '', link.hash);
    const target = document.getElementById(id);
    target.focus({preventScroll:true});
    if (matchMedia('(max-width: 700px)').matches || !link.closest('.index')) target.scrollIntoView({block:'start'});
  });
  window.addEventListener('hashchange', fromHash);
  window.addEventListener('popstate', fromHash);

  const dialog = document.getElementById('print-dialog');
  const open = document.getElementById('open-print');
  if (typeof dialog.showModal === 'function') {
    open.hidden = false;
    open.addEventListener('click', () => {
      dialog.querySelector('img').src = document.getElementById('cover-print').src;
      dialog.showModal();
      document.documentElement.classList.add('viewing');
    });
    document.getElementById('close-print').addEventListener('click',() => dialog.close());
    dialog.addEventListener('click', e => {if (e.target === dialog) dialog.close();});
    dialog.addEventListener('close', () => {
      document.documentElement.classList.remove('viewing');
      open.focus({preventScroll:true});
    });
  }

  const copy = document.getElementById('copy-email');
  const email = document.getElementById('email');
  const status = document.getElementById('copy-status');
  copy.hidden = false;
  copy.addEventListener('click', async () => {
    try {
      if (!navigator.clipboard) throw Error();
      await navigator.clipboard.writeText(email.textContent);
      status.textContent = '已复制';
    } catch {
      const range = document.createRange();
      range.selectNodeContents(email);
      const selection = window.getSelection();
      selection.removeAllRanges();
      selection.addRange(range);
      status.textContent = document.execCommand('copy') ? '已复制' : '邮箱已选中，可手动复制';
    }
  });
})();
