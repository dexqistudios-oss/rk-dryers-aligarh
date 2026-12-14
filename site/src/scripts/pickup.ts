import { links } from '../config/business';
import { formatPrice } from '../data/pricing';
import { getEstimate, lineText } from '../lib/estimate';
import { t, plural } from '../i18n';

const dlg = document.querySelector<HTMLDialogElement>('[data-pickup-dialog]');
if (dlg) init(dlg);

function init(dlg: HTMLDialogElement) {
  const form = dlg.querySelector<HTMLFormElement>('[data-pickup-form]')!;
  const $ = <T extends Element>(s: string) => dlg.querySelector<T>(s)!;
  const field = (n: string) => form.elements.namedItem(n) as HTMLInputElement;
  const status = $<HTMLElement>('[data-pickup-status]');
  const dateInput = field('date');
  let opener: HTMLElement | null = null;

  const todayIST = () => new Intl.DateTimeFormat('en-CA', { timeZone: 'Asia/Kolkata' }).format(new Date());
  const fmtDate = (iso: string) =>
    new Intl.DateTimeFormat(document.documentElement.lang.startsWith('hi') ? 'hi-IN' : 'en-IN', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' }).format(new Date(`${iso}T00:00:00Z`));
  const clean = (s: string) => s.replace(/\s+/g, ' ').trim();

  const renderGarments = () => {
    const { lines, units, total } = getEstimate();
    $<HTMLUListElement>('[data-pickup-lines]').replaceChildren(...lines.map((l) => {
      const li = document.createElement('li');
      li.textContent = lineText(l).slice(2);
      return li;
    }));
    const tot = $<HTMLElement>('[data-pickup-total]');
    tot.hidden = !units;
    tot.textContent = `${plural(units)} · ${t('calc.total')}: ${formatPrice(total)}`;
    $('[data-pickup-none]').toggleAttribute('hidden', units > 0);
  };

  const setError = (name: string, msg: string) => {
    const input = field(name);
    $(`[data-err="${name}"]`).textContent = msg;
    input.toggleAttribute('aria-invalid', Boolean(msg));
  };

  const validate = () => {
    const errs: string[] = [];
    (['name', 'locality'] as const).forEach((n) => {
      const ok = clean(field(n).value).length > 0;
      setError(n, ok ? '' : t(`pk.err.${n}`));
      if (!ok) errs.push(n);
    });
    const d = dateInput.value;
    const badDate = Boolean(d) && (!/^\d{4}-\d{2}-\d{2}$/.test(d) || d < todayIST());
    setError('date', badDate ? t('pk.err.date') : '');
    if (badDate) errs.push('date');
    if (errs.length) field(errs[0]).focus();
    return errs.length === 0;
  };

  const message = () => {
    const name = clean(field('name').value);
    const locality = clean(field('locality').value);
    const landmark = clean(field('landmark').value);
    const notes = field('notes').value.trim();
    const service = (form.elements.namedItem('service') as RadioNodeList).value === 'express' ? t('pk.express') : t('pk.standard');
    const { lines, units, total } = getEstimate();
    const out = [
      t('msg.greeting'), t('pk.msg.intro'), '',
      t('pk.msg.customer'), `${t('pk.msg.name')}: ${name}`, `${t('pk.msg.locality')}: ${locality}`,
      ...(landmark ? [`${t('pk.msg.landmark')}: ${landmark}`] : []), '',
      t('pk.msg.preference'),
      `${t('pk.msg.date')}: ${dateInput.value ? fmtDate(dateInput.value) : t('pk.flexible')}`,
      `${t('pk.msg.time')}: ${t('pk.flexible')}`,
      `${t('pk.msg.service')}: ${service}`,
    ];
    if (units) out.push('', t('pk.msg.garments'), ...lines.map(lineText), '', `${t('msg.units')}: ${units}`, `${t('msg.total')}: ${formatPrice(total)}`);
    if (notes) out.push('', t('pk.msg.notes'), notes);
    out.push('', t('pk.msg.closing'), t('msg.thanks'));
    return out.join('\n');
  };

  const open = (from: HTMLElement | null) => {
    opener = from;
    document.dispatchEvent(new CustomEvent('rk:pickup-open'));
    dateInput.min = todayIST();
    status.textContent = '';
    renderGarments();
    document.documentElement.classList.add('is-locked');
    dlg.showModal();
    field('name').focus();
  };
  const close = () => dlg.close();

  dlg.addEventListener('close', () => {
    document.documentElement.classList.remove('is-locked');
    opener?.focus();
  });
  dlg.addEventListener('click', (e) => { if (e.target === dlg) close(); });
  $('[data-pickup-close]').addEventListener('click', close);
  $('[data-pickup-edit]').addEventListener('click', (e) => {
    e.preventDefault();
    opener = null;
    close();
    document.getElementById('pricing')?.scrollIntoView();
    history.pushState(null, '', '#pricing');
  });
  document.addEventListener('rk:estimate', () => { if (dlg.open) renderGarments(); });

  document.addEventListener('click', (e) => {
    const trigger = (e.target as HTMLElement).closest<HTMLElement>('[data-pickup-open]');
    if (!trigger) return;
    e.preventDefault();
    open(trigger);
  });

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    if (!validate()) return;
    window.open(links.whatsapp(message()), '_blank', 'noopener');
    status.textContent = t('pk.opened');
  });
  ['name', 'locality', 'date'].forEach((n) => field(n).addEventListener('input', () => setError(n, '')));

  $('[data-pickup-copy]').addEventListener('click', async () => {
    if (!validate()) return;
    const text = message();
    let ok = false;
    try { await navigator.clipboard.writeText(text); ok = true; } catch {
      const ta = document.createElement('textarea');
      ta.value = text; ta.style.position = 'fixed'; ta.style.opacity = '0';
      dlg.appendChild(ta); ta.select();
      try { ok = document.execCommand('copy'); } catch { ok = false; }
      ta.remove();
    }
    status.textContent = t(ok ? 'pk.copied' : 'calc.copyFail');
  });
}
