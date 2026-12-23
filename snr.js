// The diagrams show the order of actions, not elapsed surgical time.
(() => {
  const demo = document.getElementById('cutaway');
  if (!demo) {
    // Keep the floating circuit switch clear of the feature link and its approach.
    const feature = document.querySelector('.snr-feature');
    const toggle = document.querySelector('.circuit-toggle');
    const fields = document.querySelector('.fields');
    if (!feature || !fields || !toggle) return;
    let pending = false;
    function clearLink() {
      pending = false;
      const box = feature.getBoundingClientRect();
      const strip = fields.getBoundingClientRect();
      const narrow = matchMedia('(max-width:650px)').matches;
      const bottom = innerHeight - (matchMedia('(max-width:760px)').matches ? 14 : 22);
      const active = document.documentElement.classList.contains('circuit-mode');
      const edge = narrow || active ? box.top : strip.top;
      const dock = narrow || active ? box.top - 8 : strip.top - 7;
      const intersects = edge < bottom + 6 && box.bottom > bottom - toggle.offsetHeight - 6;
      const offset = intersects && dock > toggle.offsetHeight + 12 ? Math.min(0, dock - bottom) : 0;
      toggle.style.translate = offset ? '0 ' + Math.round(offset) + 'px' : '';
    }
    function update() {
      if (!pending) requestAnimationFrame(clearLink);
      pending = true;
    }
    addEventListener('scroll', update, {passive:true});
    addEventListener('resize', update);
    addEventListener('pageshow', update);
    toggle.addEventListener('click', update);
    clearLink();
    return;
  }
  const steps = [...document.querySelectorAll('.snr-step')];
  const play = demo.querySelector('.snr-play');
  const ja = document.documentElement.lang === 'ja';
  let frame = 1;
  let timer;
  const show = number => {
    frame = number;
    demo.dataset.frame = String(frame);
    for (const step of steps) {
      step.setAttribute('aria-pressed', String(+step.dataset.frame === frame));
    }
    demo.querySelector('.snr-count').textContent = '0' + frame + ' / 03';
    demo.querySelector('.snr-action').textContent = steps[frame-1].querySelector('strong').textContent;
  };
  const stop = () => {
    clearInterval(timer);
    timer = undefined;
    demo.classList.remove('is-playing');
    play.textContent = ja ? '▶　再生' : '▶  Play';
  };
  steps.forEach((step, index) => step.addEventListener('click', () => {
    stop();
    show(index+1);
  }));
  play.hidden = false;
  play.addEventListener('click', () => {
    if (timer) { stop(); return; }
    if (frame === 3) show(1);
    demo.classList.add('is-playing');
    play.textContent = ja ? 'Ⅱ　停止' : 'Ⅱ  Pause';
    timer = setInterval(() => {
      show(frame+1);
      if (frame === 3) stop();
    }, 2600);
  });
  document.addEventListener('visibilitychange', () => { if (document.hidden) stop(); });
})();
