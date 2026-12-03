// NM Tennis 2026 – meny, scrollspy og avslørings-animasjoner
const header = document.querySelector('.site-header');
const menuBtn = document.querySelector('.menu-btn');
const nav = document.getElementById('hovedmeny');

// Mobilmeny
menuBtn.addEventListener('click', () => {
  const open = nav.classList.toggle('open');
  menuBtn.setAttribute('aria-expanded', open);
  document.body.style.overflow = open ? 'hidden' : '';
});
nav.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
  nav.classList.remove('open');
  menuBtn.setAttribute('aria-expanded', 'false');
  document.body.style.overflow = '';
}));

// Skygge på header etter scroll
addEventListener('scroll', () => header.classList.toggle('scrolled', scrollY > 8), { passive: true });

// Scrollspy – farger aktiv lenk i menyen
const lenker = new Map(
  [...nav.querySelectorAll('a[href^="#"]')].map(a => [a.getAttribute('href').slice(1), a])
);
const spy = new IntersectionObserver(entries => {
  entries.forEach(e => {
    const link = lenker.get(e.target.id);
    if (link && e.isIntersecting) {
      lenker.forEach(l => l.classList.remove('active'));
      link.classList.add('active');
    }
  });
}, { rootMargin: '-40% 0px -55% 0px' });
document.querySelectorAll('main section[id]').forEach(s => spy.observe(s));

// Avsløring ved scroll – respekterer prefers-reduced-motion
const reveals = document.querySelectorAll('.reveal');
if (matchMedia('(prefers-reduced-motion: reduce)').matches || !('IntersectionObserver' in window)) {
  reveals.forEach(el => el.classList.add('in'));
} else {
  const obs = new IntersectionObserver(entries => {
    entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); obs.unobserve(e.target); } });
  }, { threshold: .12 });
  reveals.forEach(el => obs.observe(el));
}

// Antall påmeldinger per klasse – leses fra paameldinger.json (oppdateres manuelt)
fetch('paameldinger.json', { cache: 'no-cache' })
  .then(r => (r.ok ? r.json() : Promise.reject()))
  .then(d => {
    document.querySelectorAll('.klasse[data-klasse]').forEach(kort => {
      const n = d[kort.dataset.klasse];
      if (typeof n !== 'number') return;
      const el = kort.querySelector('.klasse-antall');
      el.querySelector('strong').textContent = n;
      el.hidden = false;
    });
    if (d.oppdatert) {
      const m = document.getElementById('antall-merknad');
      const dato = new Date(d.oppdatert + 'T12:00:00').toLocaleDateString('nb-NO', { day: 'numeric', month: 'long' });
      m.textContent = 'Antall påmeldinger per ' + dato + '.';
      m.hidden = false;
    }
  })
  .catch(() => {});
