import { animate, inView, scroll, stagger } from 'motion';

const root = document.documentElement;
const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
const ease = [0.22, 1, 0.36, 1] as const;

// Header state + mobile menu
const header = document.querySelector<HTMLElement>('[data-header]');
const onScroll = () => header?.classList.toggle('is-scrolled', window.scrollY > 24);
onScroll();
window.addEventListener('scroll', onScroll, { passive: true });

const menuBtn = document.querySelector<HTMLButtonElement>('[data-menu-btn]');
const mnav = document.getElementById('mobile-nav');
const setMenu = (open: boolean) => {
  menuBtn?.setAttribute('aria-expanded', String(open));
  mnav?.classList.toggle('is-open', open);
  mnav?.toggleAttribute('inert', !open);
  document.body.style.overflow = open ? 'hidden' : '';
};
menuBtn?.addEventListener('click', () => setMenu(menuBtn.getAttribute('aria-expanded') !== 'true'));
mnav?.querySelectorAll('a').forEach((a) => a.addEventListener('click', () => setMenu(false)));
document.addEventListener('keydown', (e) => { if (e.key === 'Escape') setMenu(false); });

// Keep the current section when switching language.
document.querySelectorAll<HTMLAnchorElement>('[data-lang-link]').forEach((a) => {
  a.addEventListener('click', () => { if (location.hash) a.href = a.pathname + location.hash; });
});

// Back/forward between in-page anchors: always land on the section, not a mid-scroll snapshot.
history.scrollRestoration = 'manual';
window.addEventListener('popstate', () => {
  const el = location.hash.length > 1 ? document.getElementById(decodeURIComponent(location.hash.slice(1))) : null;
  if (el) el.scrollIntoView(); else window.scrollTo(0, 0);
});

if (!reduced) {
  // Signature on-load: masked line reveal + curtain lift
  const lines = document.querySelectorAll<HTMLElement>('.hero .line > span');
  animate(lines, { y: ['110%', '0%'] }, { duration: 1.25, delay: stagger(0.11, { startDelay: 0.15 }), ease }).finished.then(() => {
    root.classList.add('ready');
  });
  const curtain = document.querySelector('.hero__curtain');
  if (curtain) animate(curtain, { scaleY: [1, 0] }, { duration: 1.4, delay: 0.35, ease });
  requestAnimationFrame(() => root.classList.add('ready'));

  // Steps rule draws with scroll
  const rule = document.querySelector('.steps__rule');
  const steps = document.querySelector<HTMLElement>('.steps');
  if (rule && steps) scroll(animate(rule, { scaleX: [0, 1] }, { ease: 'linear' }), { target: steps, offset: ['start 85%', 'end 60%'] });

  // Scroll reveals: only hide what is still below the fold, so content stays readable without JS
  const vh = window.innerHeight;
  document.querySelectorAll<HTMLElement>('[data-reveal]').forEach((el) => {
    if (el.getBoundingClientRect().top < vh * 0.92) return;
    const items = el.hasAttribute('data-stagger') ? Array.from(el.children) as HTMLElement[] : [el];
    items.forEach((i) => { i.style.opacity = '0'; i.style.transform = 'translateY(28px)'; });
    inView(el, () => {
      animate(items, { opacity: [0, 1], y: [28, 0] }, { duration: 1, delay: stagger(0.08), ease });
    }, { amount: 0.1 });
  });
} else {
  root.classList.add('ready');
}
