// Ekran görüntüsü şeritleri ve büyütme penceresi. Betik çalışmazsa bağlantılar görseli doğrudan açar.
{
  const $ = id => document.getElementById(id), box = $('box'), big = $('bi');
  let list = [], at = 0;

  const show = i => {
    if (!list.length) return;
    at = (i + list.length) % list.length;
    const a = list[at], im = a.querySelector('img');
    big.src = a.href;
    big.alt = im.alt;
    $('cap').textContent = `${im.alt} (${at + 1}/${list.length})`;
    for (const d of [1, -1]) new Image().src = list[(at + d + list.length) % list.length].href;
  };

  // YouTube yalnızca video istenince yüklenir.
  const play = a => {
    const f = document.createElement('iframe');
    f.src = `https://www.youtube-nocookie.com/embed/${new URL(a.href).searchParams.get('v')}?autoplay=1&rel=0&playsinline=1&hl=${document.documentElement.lang}`;
    f.title = $('cap').textContent = `${a.closest('.prod').querySelector('h3').textContent}: ${a.querySelector('span').textContent}`;
    f.allow = 'autoplay; encrypted-media; picture-in-picture; fullscreen';
    f.referrerPolicy = 'strict-origin-when-cross-origin';
    list = [];
    stop();
    box.classList.add('video');
    big.after(f);
    box.showModal();
  };
  const stop = () => {
    box.querySelector('iframe')?.remove();
    box.classList.remove('video');
  };

  document.addEventListener('click', e => {
    const a = e.target.closest('.strip a, .view a, a.vid');
    if (!a || e.metaKey || e.ctrlKey || e.shiftKey) return;
    if (a.classList.contains('vid')) {
      e.preventDefault();
      play(a);
      return;
    }
    const all = [...a.closest('.prod').querySelectorAll('.strip a:not(.vid)')];
    const i = all.findIndex(x => x.getAttribute('href') === a.getAttribute('href'));
    if (i < 0) return;
    e.preventDefault();
    list = all;
    show(i);
    box.showModal();
  });
  $('bx').onclick = () => box.close();
  $('bp').onclick = () => show(at - 1);
  $('bn').onclick = () => show(at + 1);
  box.onclick = e => { if (e.target === box || e.target.className === 'bb') box.close(); };
  box.onclose = () => { if (!box.open) { big.removeAttribute('src'); stop(); } };
  box.onkeydown = e => {
    if (e.key === 'ArrowLeft') show(at - 1);
    if (e.key === 'ArrowRight') show(at + 1);
  };
  let x0 = null;
  box.addEventListener('touchstart', e => { x0 = e.touches.length === 1 ? e.touches[0].clientX : null; }, { passive: true });
  box.addEventListener('touchend', e => {
    if (x0 === null) return;
    const d = e.changedTouches[0].clientX - x0;
    if (Math.abs(d) > 45) show(at + (d < 0 ? 1 : -1));
    x0 = null;
  });

  for (const g of document.querySelectorAll('.gal')) {
    const s = g.querySelector('.strip'), [p, n] = g.querySelectorAll('.ar button');
    const upd = () => {
      const max = s.scrollWidth - s.clientWidth;
      g.classList.toggle('fits', max < 4);
      p.disabled = s.scrollLeft < 4;
      n.disabled = s.scrollLeft > max - 4;
    };
    for (const b of [p, n]) b.onclick = () => s.scrollBy({ left: b.dataset.d * s.clientWidth * .8, behavior: matchMedia('(prefers-reduced-motion:reduce)').matches ? 'auto' : 'smooth' });
    s.addEventListener('scroll', upd, { passive: true });
    new ResizeObserver(upd).observe(s);
  }
}
