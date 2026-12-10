/* Variante B: le bibite scritte a mano. Si carica dopo app.js. */
(() => {
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  // ── bibite: testo libero che finisce nel messaggio ──
  const form = $('[data-drinks]');
  const input = $('#d-text');
  const field = $('#f-drinks');
  const now = $('[data-drinks-now]');
  const cartForm = $('[data-form]');
  const live = $('[data-live]');

  function sync() {
    const v = field.value.trim();
    now.hidden = !v;
    $('[data-drinks-text]', now).textContent = v;
    const inCart = $('[data-cart-drinks]');
    if (inCart) { inCart.hidden = !v; $('[data-cart-drinks-text]', inCart).textContent = v; }
    cartForm.dispatchEvent(new Event('input', { bubbles: true }));
  }
  form.addEventListener('submit', e => {
    e.preventDefault();
    const v = input.value.trim();
    if (!v) { input.focus(); return; }
    field.value = field.value.trim() ? `${field.value.trim()}, ${v}` : v;
    input.value = '';
    sync();
    if (live) live.textContent = `Bibite aggiunte all’ordine: ${field.value}`;
  });
  $$('[data-drinks-clear]').forEach(b => b.addEventListener('click', () => { const inSheet = b.closest('[data-cart-drinks]'); field.value = ''; sync(); if (live) live.textContent = 'Bibite scritte tolte dall’ordine'; if (!inSheet) input.focus(); }));
  field.addEventListener('input', () => { now.hidden = !field.value.trim(); $('[data-drinks-text]', now).textContent = field.value.trim(); });

  // ── dopo aver composto il poke: bibite al volo e link al resto del menu ──
  const drinks = $$('#bibite [data-order]').map(el => {
    const li = el.closest('.drink'); const b = $('[data-order-add]', el); const img = $('img', li);
    return { name: el.dataset.order, price: b.dataset.price, src: img.getAttribute('src'), size: $('p', li).textContent, label: $('.price-tag', li).textContent };
  });
  const countOf = name => Number($(`#bibite [data-order="${CSS.escape(name)}"] [data-order-n]`)?.textContent || 0);
  function paint() {
    $$('[data-more-n]').forEach(n => { const q = countOf(n.dataset.moreN); n.hidden = !q; n.textContent = q ? `×${q}` : ''; });
  }
  function more() {
    const done = $('[data-step] .done');
    if (!done || $('.more', done)) return;
    const box = document.createElement('div');
    box.className = 'more';
    box.innerHTML = `<h3>Ci aggiungi da bere?</h3>
      <ul class="more__drinks" role="list">${drinks.map(d => `<li><button type="button" class="more__drink" data-add="${d.name}" data-price="${d.price}">
        <img src="${d.src}" alt="" width="56" height="56"><span class="more__txt"><b>${d.name}</b><span>${d.size} · ${d.label}</span></span>
        <span class="more__plus" aria-hidden="true">+</span><span class="more__n" data-more-n="${d.name}" hidden></span><span class="vh">Aggiungi ${d.name}</span></button></li>`).join('')}</ul>
      <h3>Vuoi altro?</h3>
      <p class="more__links"><a href="#pronti">Poke già pensati <i aria-hidden="true">→</i></a><a href="#sushi">Sushi box <i aria-hidden="true">→</i></a><a href="#insalate">Insalate <i aria-hidden="true">→</i></a></p>`;
    done.insertBefore(box, $('[data-again]', done));
    paint();
  }
  const stepEl = $('[data-step]');
  if (stepEl) new MutationObserver(more).observe(stepEl, { childList: true });
  document.addEventListener('click', e => { if (e.target.closest('[data-add], [data-order-less]')) setTimeout(paint, 0); });

  // ── compositore: raggiunto il numero compreso, passa da solo al passo dopo ──
  if (stepEl) stepEl.addEventListener('click', e => {
    const b = e.target.closest('button');
    if (!b || $('.done', stepEl)) return;
    let go = false;
    if (b.dataset.format || b.dataset.base) go = true;
    else if (b.closest('.opt') && (b.hasAttribute('data-more') || (b.hasAttribute('data-toggle') && b.closest('.opt').classList.contains('is-on')))) {
      const dots = $$('[data-counter] .dots i', stepEl);
      const counter = $('[data-counter]', stepEl);
      go = dots.length > 0 && dots.every(i => i.classList.contains('is-on')) && !/in più/.test(counter.textContent)
        && $$('.opt', stepEl).reduce((n, li) => n + Number($('output', li)?.textContent || 0), 0) === dots.length;
    }
    if (!go) return;
    const title = $('h2', stepEl)?.textContent;
    setTimeout(() => {
      const next = $('[data-next]');
      if ($('h2', stepEl)?.textContent === title && next && !next.disabled) next.click();
    }, 550);
  });
})();
