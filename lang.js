// Türkçe metin HTML'de durur, İngilizcesi data-en özniteliklerindedir.
{
  const root = document.documentElement, btn = document.getElementById('lang');
  const T = {
    tr: { title: document.title, btn: 'English', label: 'Switch to English' },
    en: { title: 'Orhan Uzel | Mobile and desktop software', btn: 'Türkçe', label: 'Türkçeye geç' },
  };
  const els = [...document.querySelectorAll('[data-en]')].map(e => [e, e.textContent, e.dataset.en]);
  const alts = [...document.querySelectorAll('[data-en-alt]')].map(e => [e, 'alt', e.alt, e.dataset.enAlt]);
  for (const k of ['src', 'href']) for (const e of document.querySelectorAll(`[data-en-${k}]`)) alts.push([e, k, e.getAttribute(k), e.getAttribute('data-en-' + k)]);
  for (const e of document.querySelectorAll('[data-en-label]')) alts.push([e, 'aria-label', e.getAttribute('aria-label'), e.dataset.enLabel]);
  const set = l => {
    const en = l === 'en';
    root.lang = l;
    document.title = T[l].title;
    btn.textContent = T[l].btn; btn.lang = en ? 'tr' : 'en'; btn.setAttribute('aria-label', T[l].label);
    for (const [e, tr, e2] of els) e.textContent = en ? e2 : tr;
    for (const [e, a, tr, e2] of alts) e.setAttribute(a, en ? e2 : tr);
  };
  let saved = null;
  try { saved = localStorage.getItem('lang'); } catch {}
  const q = new URLSearchParams(location.search).get('lang');
  const pick = [q, saved].find(l => l === 'tr' || l === 'en') || (/^tr/i.test(navigator.language) ? 'tr' : 'en');
  if (pick === 'en') set('en');
  btn.onclick = () => {
    const l = root.lang === 'en' ? 'tr' : 'en';
    set(l);
    try { localStorage.setItem('lang', l); } catch {}
  };
}
