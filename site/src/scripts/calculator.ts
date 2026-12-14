import { pricing, formatPrice, clampQty, type GarmentPrice } from '../data/pricing';
import { links } from '../config/business';
import { setEstimate, lineText } from '../lib/estimate';
import { t, plural } from '../i18n';

const root = document.querySelector<HTMLElement>('[data-calc]');
if (root) init(root);

function init(root: HTMLElement) {
  const qty = new Map<string, number>();
  const byId = new Map(pricing.map((p) => [p.id, p]));
  const lang = document.documentElement.lang.startsWith('hi') ? 'hi' : 'en';
  const STORE = 'rk-estimate'; // garment ids + quantities only, for switching languages
  try {
    const saved = JSON.parse(sessionStorage.getItem(STORE) || '[]');
    if (Array.isArray(saved)) saved.forEach(([id, n]) => { const v = clampQty(Number(n)); if (byId.has(id) && v) qty.set(id, v); });
  } catch { /* ignore malformed storage */ }
  const persist = () => {
    try { qty.size ? sessionStorage.setItem(STORE, JSON.stringify(Array.from(qty.entries()))) : sessionStorage.removeItem(STORE); } catch { /* storage unavailable */ }
  };
  const rows = Array.from(root.querySelectorAll<HTMLLIElement>('.calc-row'));
  const groups = Array.from(root.querySelectorAll<HTMLElement>('.calc__group'));
  const chips = Array.from(root.querySelectorAll<HTMLButtonElement>('[data-filter]'));
  const search = root.querySelector<HTMLInputElement>('[data-calc-search]')!;
  const $ = <T extends Element>(s: string) => root.querySelector<T>(s)!;
  const linesEl = $<HTMLUListElement>('[data-calc-lines]');
  const waLinks = Array.from(root.querySelectorAll<HTMLAnchorElement>('[data-calc-wa]'));
  const summary = $<HTMLElement>('[data-calc-summary]');
  const scrim = $<HTMLElement>('[data-calc-scrim]');
  const toggle = $<HTMLButtonElement>('[data-calc-toggle]');
  const bar = $<HTMLElement>('[data-calc-bar]');
  const status = $<HTMLElement>('[data-calc-status]');
  const mbar = document.querySelector<HTMLElement>('[data-testid="mobile-action-bar"]');
  const mbarQuote = document.querySelector<HTMLElement>('[data-mbar-quote-label]');
  const mobile = matchMedia('(max-width: 899px)');
  let filter = 'all';
  let inView = false;

  const selected = () =>
    Array.from(qty.entries()).filter(([, n]) => n > 0).map(([id, n]) => { const p = byId.get(id)!; return { p, n, line: p.startingPrice * n }; });
  const totals = () => selected().reduce((a, s) => ({ units: a.units + s.n, total: a.total + s.line }), { units: 0, total: 0 });

  const message = () => {
    const sel = selected();
    const { units, total } = totals();
    return [
      t('msg.greeting'),
      t('msg.intro'),
      '',
      ...sel.map(lineText),
      '',
      `${t('msg.units')}: ${units}`,
      `${t('msg.total')}: ${formatPrice(total)}`,
      '',
      t('msg.closing'),
      t('msg.thanks'),
    ].join('\n');
  };

  const set = (id: string, n: number) => {
    const v = clampQty(n);
    if (v) qty.set(id, v); else qty.delete(id);
    render();
  };

  const renderRow = (row: HTMLLIElement) => {
    const n = qty.get(row.dataset.id!) ?? 0;
    const add = row.querySelector<HTMLButtonElement>('.calc-add')!;
    const stepper = row.querySelector<HTMLElement>('.stepper')!;
    const input = stepper.querySelector('input')!;
    add.hidden = n > 0;
    stepper.hidden = n === 0;
    if (document.activeElement !== input) input.value = String(n);
    stepper.querySelector<HTMLButtonElement>('[data-act="inc"]')!.disabled = n >= 99;
    row.classList.toggle('is-selected', n > 0);
  };

  const lineItem = (s: { p: GarmentPrice; n: number; line: number }) => {
    const li = document.createElement('li');
    li.innerHTML = `<span class="calc-lines__name"></span><span class="calc-lines__qty"></span><span class="calc-lines__sum"></span><button type="button" class="calc-lines__rm"></button>`;
    li.querySelector('.calc-lines__name')!.textContent = s.p.name[lang];
    li.querySelector('.calc-lines__qty')!.textContent = `× ${s.n} · ${formatPrice(s.p.startingPrice)}`;
    li.querySelector('.calc-lines__sum')!.textContent = formatPrice(s.line);
    const rm = li.querySelector<HTMLButtonElement>('.calc-lines__rm')!;
    rm.textContent = '×';
    rm.setAttribute('aria-label', `${t('calc.remove')} ${s.p.name[lang]}`);
    rm.dataset.testid = `calc-remove-${s.p.id}`;
    rm.addEventListener('click', () => { set(s.p.id, 0); status.textContent = `${s.p.name[lang]} — ${t('calc.remove')}`; });
    li.dataset.testid = `calc-line-${s.p.id}`;
    return li;
  };

  const syncBars = () => {
    const { units } = totals();
    const showCalcBar = mobile.matches && inView && units > 0;
    bar.classList.toggle('is-visible', showCalcBar);
    mbar?.classList.toggle('is-hidden', showCalcBar);
    if (!showCalcBar) setSheet(false);
  };

  const render = () => {
    rows.forEach(renderRow);
    const sel = selected();
    const { units, total } = totals();
    linesEl.replaceChildren(...sel.map(lineItem));
    setEstimate(sel);
    persist();
    $('[data-calc-none]').toggleAttribute('hidden', sel.length > 0);
    $('[data-calc-units]').textContent = String(units);
    $('[data-calc-total]').textContent = formatPrice(total);
    $('[data-calc-bar-total]').textContent = formatPrice(total);
    $('[data-calc-bar-units]').textContent = plural(units);
    const href = units ? links.whatsapp(message()) : '';
    waLinks.forEach((a) => {
      if (href) { a.href = href; a.removeAttribute('aria-disabled'); a.classList.remove('is-disabled'); }
      else { a.removeAttribute('href'); a.setAttribute('aria-disabled', 'true'); a.classList.add('is-disabled'); }
    });
    ($('[data-calc-copy]') as HTMLButtonElement).disabled = !units;
    ($('[data-calc-clear]') as HTMLButtonElement).disabled = !units;
    if (mbarQuote) mbarQuote.textContent = units ? `${t('calc.estimateShort')} ${formatPrice(total)}` : t('cta.getQuote');
    syncBars();
  };

  const applyFilter = () => {
    const q = search.value.trim().toLowerCase();
    let visible = 0;
    rows.forEach((r) => {
      const p = byId.get(r.dataset.id!)!;
      const show = (filter === 'all' || p.category === filter) && (!q || r.dataset.search!.includes(q));
      r.hidden = !show;
      if (show) visible++;
    });
    groups.forEach((g) => { g.hidden = !g.querySelector('.calc-row:not([hidden])'); });
    $('[data-calc-empty]').toggleAttribute('hidden', visible > 0);
  };

  function setSheet(open: boolean) {
    summary.classList.toggle('is-open', open);
    scrim.hidden = !open;
    toggle.setAttribute('aria-expanded', String(open));
    $('[data-calc-toggle-label]').textContent = t(open ? 'calc.hide' : 'calc.view');
    if (mobile.matches) summary.toggleAttribute('inert', !open);
  }

  root.querySelector('.calc__list')!.addEventListener('click', (e) => {
    const btn = (e.target as HTMLElement).closest<HTMLButtonElement>('[data-act]');
    if (!btn) return;
    const id = btn.closest<HTMLLIElement>('.calc-row')!.dataset.id!;
    const n = qty.get(id) ?? 0;
    const act = btn.dataset.act;
    set(id, act === 'dec' ? n - 1 : n + 1);
    if (act === 'add') btn.closest('.calc-row')!.querySelector<HTMLButtonElement>('[data-act="inc"]')!.focus();
    if (act === 'dec' && n - 1 <= 0) btn.closest('.calc-row')!.querySelector<HTMLButtonElement>('.calc-add')!.focus();
  });
  root.querySelectorAll<HTMLInputElement>('.stepper input').forEach((input) => {
    const id = input.closest<HTMLLIElement>('.calc-row')!.dataset.id!;
    input.addEventListener('input', () => {
      input.value = input.value.replace(/\D/g, '').slice(0, 2);
      if (input.value !== '') set(id, Number(input.value));
    });
    input.addEventListener('blur', () => { input.value = String(qty.get(id) ?? 0); render(); });
  });

  chips.forEach((c) => c.addEventListener('click', () => {
    filter = c.dataset.filter!;
    chips.forEach((x) => x.setAttribute('aria-pressed', String(x === c)));
    applyFilter();
  }));
  search.addEventListener('input', applyFilter);

  waLinks.forEach((a) => a.addEventListener('click', (e) => { if (a.classList.contains('is-disabled')) e.preventDefault(); }));

  $('[data-calc-clear]').addEventListener('click', () => { qty.clear(); render(); status.textContent = t('calc.cleared'); });
  $('[data-calc-copy]').addEventListener('click', async () => {
    const text = message();
    let ok = false;
    try { await navigator.clipboard.writeText(text); ok = true; } catch {
      const ta = document.createElement('textarea');
      ta.value = text; ta.setAttribute('readonly', ''); ta.style.position = 'fixed'; ta.style.opacity = '0';
      document.body.appendChild(ta); ta.select();
      try { ok = document.execCommand('copy'); } catch { ok = false; }
      ta.remove();
    }
    status.textContent = t(ok ? 'calc.copied' : 'calc.copyFail');
  });

  toggle.addEventListener('click', () => setSheet(!summary.classList.contains('is-open')));
  $('[data-calc-close]').addEventListener('click', () => setSheet(false));
  scrim.addEventListener('click', () => setSheet(false));
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') setSheet(false); });
  document.addEventListener('rk:pickup-open', () => setSheet(false));

  new IntersectionObserver(([entry]) => { inView = entry.isIntersecting; syncBars(); }, { rootMargin: '0px 0px -30% 0px' }).observe(root);
  const onMq = () => { summary.toggleAttribute('inert', mobile.matches && !summary.classList.contains('is-open')); syncBars(); };
  mobile.addEventListener('change', onMq);
  onMq();
  render();
}
