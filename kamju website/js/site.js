{
  const burger = document.querySelector('.burger');
  const links = document.getElementById('links');
  if (burger && links) {
    burger.addEventListener('click', () => {
      const open = links.classList.toggle('open');
      burger.setAttribute('aria-expanded', String(open));
    });
    links.addEventListener('click', e => {
      if (e.target.closest('a')) { links.classList.remove('open'); burger.setAttribute('aria-expanded', 'false'); }
    });
  }

  const dd = document.querySelector('.dd');
  if (dd) {
    const b = dd.querySelector('button');
    const set = v => { dd.classList.toggle('open', v); b.setAttribute('aria-expanded', String(v)); };
    b.addEventListener('click', e => { e.stopPropagation(); set(!dd.classList.contains('open')); });
    document.addEventListener('click', e => { if (!dd.contains(e.target)) set(false); });
    document.addEventListener('keydown', e => { if (e.key === 'Escape') set(false); });
  }

  const items = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    const revealer = new IntersectionObserver(entries => {
      for (const en of entries) if (en.isIntersecting) { en.target.classList.add('in'); revealer.unobserve(en.target); }
    }, { rootMargin: '0px 0px -8% 0px' });
    items.forEach(el => revealer.observe(el));
  } else items.forEach(el => el.classList.add('in'));

  const yr = document.getElementById('yr');
  if (yr) yr.textContent = String(new Date().getFullYear());

  const form = document.getElementById('lead');
  const out = document.getElementById('f-out');
  if (form && out) {
    form.addEventListener('submit', e => {
      const v = id => (document.getElementById(id)?.value || '').trim();
      const email = v('f-email');
      const bad = !v('f-name') || v('f-phone').replace(/\D/g, '').length < 10 || (email && !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email));
      if (bad) {
        e.preventDefault();
        out.textContent = 'Please add your name, a 10-digit phone number and a valid email.';
        return;
      }
      out.textContent = 'Sending your enquiry…';
      const btn = form.querySelector('button[type=submit]');
      if (btn) btn.disabled = true;
    });
  }
}
