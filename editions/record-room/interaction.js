(() => {
  const tracks = JSON.parse(document.querySelector('#pressings').textContent);
  const byId = id => document.getElementById(id);
  const audio = byId('audio');
  const seek = byId('seek');
  const play = byId('play');
  const choices = [...document.querySelectorAll('.list button')];
  const stamp = sec => Math.floor(sec/60) + ':' + String(Math.floor(sec%60)).padStart(2,'0');
  let chosen = 0;
  let revision = 0;
  function syncTime() {
    const total = Number.isFinite(audio.duration) ? audio.duration : tracks[chosen].seconds;
    seek.max = total;
    seek.value = audio.currentTime || 0;
    byId('pos').textContent = stamp(audio.currentTime || 0);
    byId('duration').textContent = stamp(total);
    seek.setAttribute('aria-valuetext',stamp(audio.currentTime || 0) + '，共' + stamp(total));
  }
  function syncTransport(){
    const on = !audio.paused && !audio.ended;
    document.body.classList.toggle('playing',on);
    play.querySelector('span').textContent = on ? '暂停试听' : '播放试听';
    byId('deck-state').textContent = on ? 'PLAYING' : 'STANDBY';
  }
  async function start() {
    const at = revision;
    try { await audio.play(); } catch(error) {
      if (at === revision && error.name !== 'AbortError') byId('audio-error').textContent = '暂时无法播放，可再按一次试听。';
    }
  }
  function cue(i, keepPlaying) {
    chosen = (i + tracks.length) % tracks.length;
    revision++;
    const t = tracks[chosen], code = 'A'+(chosen+1);
    audio.pause();
    audio.src = t.audio;
    audio.load();
    byId('now-song').textContent = t.song;
    byId('now-meta').textContent = code+' ／ '+t.name+' · '+t.genre;
    byId('mini').className = 'mini-cover cover-'+t.id;
    byId('labelSide').textContent = code;
    byId('side').textContent = '/ '+code;
    byId('project').textContent = t.name+' · '+t.type;
    byId('story').textContent = t.fix;
    byId('metric').textContent = t.stat;
    byId('stack').textContent = t.tech;
    byId('audio-error').textContent = '';
    document.documentElement.style.setProperty('--record-color',t.color);
    choices.forEach((button,j)=>button.setAttribute('aria-pressed',String(j===chosen)));
    syncTime();
    syncTransport();
    if (keepPlaying) start();
  }
  choices.forEach((button,i)=>button.addEventListener('click',()=>cue(i,!audio.paused)));
  byId('prev').addEventListener('click',()=>cue(chosen-1,!audio.paused));
  byId('next').addEventListener('click',()=>cue(chosen+1,!audio.paused));
  play.addEventListener('click',()=>{if(audio.paused)start();else audio.pause()});
  for(const e of ['play','playing','pause','ended']) audio.addEventListener(e,syncTransport);
  for(const e of ['timeupdate','loadedmetadata','durationchange']) audio.addEventListener(e,syncTime);
  seek.addEventListener('input',()=>{if(Number.isFinite(audio.duration))audio.currentTime=Number(seek.value);syncTime()});
  audio.addEventListener('error',()=>{byId('audio-error').textContent='这段试听暂时无法播放。';syncTransport()});
  window.addEventListener('pagehide',()=>audio.pause());
  cue(0,false);
})();
