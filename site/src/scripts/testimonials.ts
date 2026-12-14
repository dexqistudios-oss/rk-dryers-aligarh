const root = document.querySelector<HTMLElement>('[data-voices]');
if (root) {
  const track = root.querySelector<HTMLElement>('[data-voices-track]')!;
  const items = Array.from(track.children) as HTMLElement[];
  const prev = root.querySelector<HTMLButtonElement>('[data-voices-prev]')!;
  const next = root.querySelector<HTMLButtonElement>('[data-voices-next]')!;
  const count = root.querySelector<HTMLElement>('[data-voices-count]')!;
  const bar = root.querySelector<HTMLElement>('[data-voices-bar]')!;
  const total = items.length;
  const pad = (n: number) => String(n).padStart(2, '0');
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;

  const step = () => (items[1] ? items[1].offsetLeft - items[0].offsetLeft : track.clientWidth);
  const perView = () => Math.max(1, Math.round(track.clientWidth / step()));
  const index = () => Math.round(track.scrollLeft / step());

  const update = () => {
    const i = index();
    const pv = perView();
    const last = Math.min(total, i + pv);
    count.textContent = pv > 1 ? `${pad(i + 1)}–${pad(last)} / ${pad(total)}` : `${pad(i + 1)} / ${pad(total)}`;
    bar.style.width = `${(last / total) * 100}%`;
    prev.disabled = i <= 0;
    next.disabled = last >= total;
  };
  const go = (dir: number) => track.scrollBy({ left: dir * step(), behavior: reduced ? 'auto' : 'smooth' });

  prev.addEventListener('click', () => go(-1));
  next.addEventListener('click', () => go(1));
  track.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowRight') { e.preventDefault(); go(1); }
    if (e.key === 'ArrowLeft') { e.preventDefault(); go(-1); }
  });
  let raf = 0;
  track.addEventListener('scroll', () => { cancelAnimationFrame(raf); raf = requestAnimationFrame(update); }, { passive: true });
  window.addEventListener('resize', update);
  update();
}
