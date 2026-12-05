(() => {
  'use strict';

  const WHATSAPP = '393290138823';
  const STORE = 'nejo-bozza-v1';
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];

  /* ───────── Menu: «Crea la tua bowl», NEJO, gennaio 2025. Prezzi in centesimi. ───────── */
  const FORMATS = {
    regular: { name: 'Regular', price: 1000, limits: { protein: 1, green: 4, sauce: 2, topping: 2 } },
    large: { name: 'Large', price: 1300, limits: { protein: 2, green: 5, sauce: 3, topping: 3 } }
  };

  // [nome, colore nel disegno, forma, nota, massimo una volta]
  const BASES = [
    ['Riso bianco', ['rice']], ['Riso Venere', ['venere']], ['Insalata', ['salad']],
    ['Bianco / Venere', ['rice', 'venere']], ['Bianco / Insalata', ['rice', 'salad']], ['Venere / Insalata', ['venere', 'salad']]
  ];

  const GROUPS = {
    protein: {
      title: 'Proteine', one: 'proteina', many: 'proteine', extra: 300,
      items: [
        ['Salmone crudo', '#FF8A5B', 'cube'], ['Tonno crudo', '#C92F4C', 'cube'], ['Salmone grigliato', '#E58A4E', 'grill'],
        ['Tonno grigliato', '#A85A48', 'grill'], ['Tonno sott’olio', '#D3A47C', 'flake'], ['Gambero cotto', '#FF8D72', 'shrimp'],
        ['Gamberi in tempura', '#E9A93C', 'shrimp'], ['Amaebi', '#FFB3A7', 'shrimp', 'Gamberetti crudi'], ['Pollo grigliato', '#D9A066', 'grill'],
        ['Pollo fritto', '#C47A28', 'blob'], ['Surimi', '#FFF6EE', 'stick'], ['Tofu', '#F5ECCB', 'cube']
      ]
    },
    green: {
      title: 'Ingredienti green', one: 'ingrediente', many: 'ingredienti', extra: 50,
      items: [
        ['Cavolo rosso', '#7B3F8C', 'strand'], ['Ceci', '#E0B866', 'ball'], ['Cetrioli', '#CDE8A0', 'disc'], ['Carote', '#FF8C1A', 'strand'],
        ['Cipolla rossa', '#A63D73', 'ring'], ['Finocchi', '#DDEBC0', 'slice'], ['Avocado', '#A6CC4A', 'slice', '', true], ['Edamame', '#6BAF3A', 'bean', 'Soia'],
        ['Mais', '#FFD23F', 'kernel'], ['Olive nere', '#352C2E', 'ring'], ['Pomodorini', '#E5372F', 'ball'], ['Wakame', '#1F6B45', 'strand', 'Alga marinata'],
        ['Insalata', '#7CB342', 'leaf'], ['Mozzarelline', '#FFFDF5', 'ball'], ['Daikon fresco', '#F7F7F0', 'strand', 'Rapa'], ['Daikon marinato', '#FFD83B', 'cube'],
        ['Uovo sodo ½', '#FFC21F', 'egg'], ['Mousse di patate', '#F2DC98', 'blob'], ['Scaglie di grana', '#F6DC9A', 'flake', '', true], ['Ananas', '#FFC928', 'wedge']
      ]
    },
    sauce: {
      title: 'Salse', one: 'salsa', many: 'salse', extra: 30,
      items: [
        ['Teriyaki', '#4A2410', '', 'Soia caramellata'], ['Sriracha piccante', '#D7261E', '', 'Piccante 2 su 3'], ['Maionese', '#FFF0B8'],
        ['Maionese piccante', '#FFAE74', '', 'Piccante 2 su 3'], ['Salsa yogurt', '#FBFBF2'], ['Tabasco', '#A90F0A', '', 'Piccante 3 su 3'],
        ['Sriracha mayo', '#F28C5B', '', 'Piccante 1 su 3'], ['Salsa mango', '#FFB52E'], ['Salsa sesamo', '#C7A263'], ['Olio d’oliva', '#BDBB2E'],
        ['Salsa di soia', '#2B170B'], ['Soia senza glutine', '#4A2B16'], ['Ponzu', '#8A5A1C', '', 'Soia agrumata'], ['Agrodolce', '#E8702A'],
        ['Agropiccante', '#C4401A', '', 'Piccante 1 su 3'], ['Salsa wasabi & yuzu', '#A6C93A'], ['Ketchup', '#C0151B'], ['Philadelphia', '#FFFFFF'],
        ['Sale', '#E9EEF2'], ['Aceto balsamico', '#2E0D14'], ['Wasabi in busta', '#7FAE3A']
      ]
    },
    topping: {
      title: 'Topping', one: 'topping', many: 'topping', extra: 30,
      items: [
        ['Alga nori', '#17382A'], ['Cipolla fritta', '#B36A22'], ['Sesamo bianco', '#FFF4D6'], ['Kataifi', '#F0B645', '', 'Pasta fillo'],
        ['Arachidi tostate', '#C48A56'], ['Mandorle tostate', '#DCAE7C'], ['Pistacchi tostati', '#97B84F'], ['Nocciole', '#8F5E34'],
        ['Zenzero marinato', '#F7B3A4'], ['Semi di girasole', '#BFC29E'], ['Kezuribushi', '#E3B49A', '', 'Scaglie di tonno essiccato']
      ]
    },
    extra: {
      title: 'Extra', one: 'extra', many: 'extra',
      items: [
        ['Mango', '#FFA81F', 'cube', '', false, 100], ['Tobiko', '#FF5A1F', 'roe', 'Uova di pesce volante', false, 100], ['Ikura', '#FF6A2B', 'pearl', 'Uova di salmone', false, 250]
      ]
    }
  };

  const STEPS = [
    { key: 'format', label: 'Formato', title: 'Scegli il formato' },
    { key: 'base', label: 'Base', title: 'Scegli la base' },
    { key: 'protein', label: 'Proteine', title: 'Le proteine' },
    { key: 'green', label: 'Green', title: 'Gli ingredienti green' },
    { key: 'sauce', label: 'Salse', title: 'Le salse' },
    { key: 'topping', label: 'Topping', title: 'I topping' },
    { key: 'extra', label: 'Extra', title: 'Vuoi un extra?' },
    { key: 'recap', label: 'Riepilogo', title: 'Il tuo poke' }
  ];

  const emptyDraft = () => ({ format: null, base: null, protein: {}, green: {}, sauce: {}, topping: {}, extra: {} });

  /* ───────── Stato ───────── */
  let draft = emptyDraft();
  let cart = [];
  let removed = null;   // ultima riga tolta, per poterla rimettere
  let step = 0;
  let editing = null;   // id della riga che si sta modificando
  let added = false;    // schermata «aggiunto»
  let tab = 'componi';

  try {
    const saved = JSON.parse(localStorage.getItem(STORE));
    if (saved && Array.isArray(saved.cart)) {
      cart = saved.cart;
      draft = Object.assign(emptyDraft(), saved.draft);
      editing = cart.some(l => l.id === saved.editing) ? saved.editing : null;
    }
  } catch (_) { /* senza memoria si riparte da zero */ }
  const save = () => { try { localStorage.setItem(STORE, JSON.stringify({ cart, draft, editing })); } catch (_) {} };

  /* ───────── Conti ───────── */
  const euro = c => (c / 100).toFixed(2).replace('.', ',') + ' €';
  const units = bag => Object.values(bag).reduce((a, b) => a + b, 0);
  const itemOf = (g, name) => GROUPS[g].items.find(i => i[0] === name);

  function surcharge(d, g) {
    if (g === 'extra') return Object.entries(d.extra).reduce((s, [n, q]) => s + (itemOf('extra', n)?.[5] || 0) * q, 0);
    if (!d.format) return 0;
    return Math.max(0, units(d[g]) - FORMATS[d.format].limits[g]) * GROUPS[g].extra;
  }
  const pokePrice = d => d.format ? FORMATS[d.format].price + ['protein', 'green', 'sauce', 'topping', 'extra'].reduce((s, g) => s + surcharge(d, g), 0) : 0;
  const listText = bag => Object.entries(bag).map(([n, q]) => q > 1 ? `${n} ×${q}` : n).join(', ');
  const complete = d => Boolean(d.format && d.base);
  const hasChoices = d => Boolean(d.format || d.base || ['protein', 'green', 'sauce', 'topping', 'extra'].some(g => units(d[g])));

  const linePrice = l => (l.type === 'poke' ? pokePrice(l.draft) : l.price) * (l.qty || 1);
  const cartTotal = () => cart.reduce((s, l) => s + linePrice(l), 0);
  const cartCount = () => cart.reduce((s, l) => s + (l.qty || 1), 0);

  function pokeRows(d) {
    const rows = [['Base', d.base]];
    for (const [g, label] of [['protein', 'Proteine'], ['green', 'Green'], ['sauce', 'Salse'], ['topping', 'Topping'], ['extra', 'Extra']]) {
      if (!units(d[g])) continue;
      const more = surcharge(d, g);
      rows.push([label, listText(d[g]) + (more ? ` (+${euro(more)})` : '')]);
    }
    return rows;
  }

  /* ───────── Annunci ───────── */
  const live = $('[data-live]');
  const toast = $('[data-toast]');
  let toastTimer;
  function say(text, visible) {
    live.textContent = '';
    requestAnimationFrame(() => { live.textContent = text; });
    if (!visible) return;
    toast.textContent = text;
    toast.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => { toast.hidden = true; }, 2200);
  }

  /* ───────── Disegno della ciotola ───────── */
  const NS = 'http://www.w3.org/2000/svg';
  const layers = Object.fromEntries($$('[data-layer]').map(g => [g.dataset.layer, g]));
  let drawn = new Set();

  // numeri pseudo-casuali stabili: lo stesso ingrediente si disegna sempre uguale
  function random(seed) {
    let h = 2166136261;
    for (const c of seed) h = Math.imul(h ^ c.charCodeAt(0), 16777619);
    return () => { h = Math.imul(h ^ (h >>> 15), 2246822507); h = Math.imul(h ^ (h >>> 13), 3266489909); return ((h ^= h >>> 16) >>> 0) / 4294967296; };
  }
  function node(parent, tag, attrs) {
    const el = document.createElementNS(NS, tag);
    for (const k in attrs) el.setAttribute(k, attrs[k]);
    parent.appendChild(el);
    return el;
  }
  // più chiaro (t > 0) o più scuro (t < 0)
  function tone(hex, t) {
    const n = parseInt(hex.slice(1), 16);
    return '#' + [n >> 16, (n >> 8) & 255, n & 255].map(v => Math.round(t > 0 ? v + (255 - v) * t : v * (1 + t)).toString(16).padStart(2, '0')).join('');
  }
  const body = (g, tag, c, attrs) => node(g, tag, { fill: c, stroke: tone(c, -.26), 'stroke-width': 1, 'stroke-linejoin': 'round', ...attrs });
  const line = (g, d, color, width, opacity = 1) => node(g, 'path', { d, fill: 'none', stroke: color, 'stroke-width': width, 'stroke-linecap': 'round', opacity });

  const SHAPES = {
    cube: (g, c) => { body(g, 'rect', c, { x: -11, y: -10, width: 22, height: 20, rx: 5 }); node(g, 'rect', { x: -8, y: -8, width: 15, height: 8, rx: 3, fill: tone(c, .2) }); line(g, 'M-8 4 Q0 -1 8 1', tone(c, .55), 1.6, .8); line(g, 'M-6 8 Q1 4 8 6', tone(c, .55), 1.2, .6); },
    grill: (g, c) => { body(g, 'rect', c, { x: -11, y: -9, width: 22, height: 18, rx: 6 }); line(g, 'M-6 -7 L1 7 M1 -7 L8 5', tone(c, -.55), 2.4, .8); },
    flake: (g, c) => { body(g, 'path', c, { d: 'M-11 -2 L-3 -9 L9 -5 L11 4 L1 9 L-8 6 Z' }); line(g, 'M-6 0 L2 -4 L7 1', tone(c, .45), 1.5); },
    shrimp: (g, c) => { body(g, 'path', c, { d: 'M9 6 C-4 14 -14 3 -8 -6 C-3 -13 9 -11 10 -4 C4 -7 -3 -4 -1 1 C0 4 4 5 7 2 Z' }); line(g, 'M-9 0 L-3 1 M-6 -7 L-1 -3 M2 -10 L3 -5', tone(c, .6), 1.6); body(g, 'path', tone(c, -.2), { d: 'M9 6 l6 1 l-4 -6z' }); },
    blob: (g, c) => { body(g, 'path', c, { d: 'M-10 0 C-12 -9 -2 -12 4 -9 C12 -9 13 2 8 6 C5 12 -8 11 -10 0Z' }); node(g, 'circle', { cx: -2, cy: -3, r: 4, fill: tone(c, .25) }); },
    stick: (g, c) => { body(g, 'rect', c, { x: -13, y: -6, width: 26, height: 12, rx: 5 }); node(g, 'rect', { x: -12, y: -6, width: 24, height: 4.5, rx: 2, fill: '#E8503C' }); },
    strand: (g, c) => { const d = 'M-15 3 C-8 -10 -1 10 6 -2 S13 -5 17 1'; line(g, d, tone(c, -.3), 5.4); line(g, d, c, 3.4); line(g, 'M-9 -1 C-4 -6 0 3 4 1', tone(c, .35), 1.2); },
    ball: (g, c) => { body(g, 'circle', c, { r: 8.5 }); node(g, 'ellipse', { cx: -2.8, cy: -3.2, rx: 3, ry: 2, fill: '#fff', opacity: .65 }); },
    disc: (g, c) => { node(g, 'circle', { r: 12.5, fill: c, stroke: '#3E8A3A', 'stroke-width': 2.6 }); node(g, 'circle', { r: 6, fill: '#E6F3C9' }); for (let i = 0; i < 5; i++) node(g, 'ellipse', { cx: Math.cos(i * 1.257) * 3.2, cy: Math.sin(i * 1.257) * 3.2, rx: 1.3, ry: .9, fill: '#B7CF83' }); },
    ring: (g, c) => { node(g, 'circle', { r: 7.5, fill: 'none', stroke: tone(c, -.3), 'stroke-width': 6.2 }); node(g, 'circle', { r: 7.5, fill: 'none', stroke: c, 'stroke-width': 4.2 }); },
    slice: (g, c) => { body(g, 'path', '#4F7A22', { d: 'M-17 7 C-9 -12 12 -13 18 0 C7 -2 -5 1 -17 7Z' }); node(g, 'path', { d: 'M-14 5 C-6 -8 9 -9 15 -1 C6 -2 -4 0 -14 5Z', fill: c }); line(g, 'M-9 2 C-2 -4 6 -5 11 -3', '#EFF6B8', 2.4); },
    bean: (g, c) => { body(g, 'ellipse', c, { rx: 10, ry: 6.8 }); line(g, 'M-5 -2 Q0 -5 5 -2', tone(c, .55), 1.6); },
    kernel: (g, c) => { body(g, 'rect', c, { x: -5, y: -6, width: 10, height: 12, rx: 4.5 }); node(g, 'ellipse', { cy: -2, rx: 2.5, ry: 2, fill: tone(c, .6) }); },
    leaf: (g, c) => { body(g, 'path', c, { d: 'M-16 1 C-13 -10 -6 -6 -2 -11 C3 -6 12 -10 16 0 C10 3 12 9 3 9 C-4 13 -9 6 -16 1Z' }); line(g, 'M-12 1 Q0 -2 12 0', tone(c, .6), 1.5); },
    egg: (g, c) => { body(g, 'ellipse', '#FFFDF6', { rx: 14, ry: 17 }); node(g, 'circle', { cy: 2, r: 8, fill: c }); node(g, 'circle', { cx: -3, cy: -1, r: 2.4, fill: tone(c, .5) }); },
    wedge: (g, c) => { body(g, 'path', c, { d: 'M0 -11 L12 8 Q0 13 -12 8 Z' }); line(g, 'M0 -7 L-3 7 M0 -7 L5 6', tone(c, -.18), 1.2); },
    roe: (g, c) => { for (let i = 0; i < 9; i++) node(g, 'circle', { cx: Math.cos(i * 2.4) * Math.sqrt(i) * 3.4, cy: Math.sin(i * 2.4) * Math.sqrt(i) * 3.4, r: 2.8, fill: c, stroke: tone(c, -.4), 'stroke-width': .7 }); },
    pearl: (g, c) => { body(g, 'circle', c, { r: 7 }); node(g, 'circle', { cx: -2.5, cy: -2.5, r: 2, fill: '#fff', opacity: .85 }); }
  };

  const spot = (x, y, r = 0, s = 1) => `translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${Math.round(r)}) scale(${s})`;

  function drawBase(g, kind, half) {
    const rnd = random(kind + half);
    const x0 = half === 'right' ? 150 : 22;
    const w = half === 'full' ? 256 : 128;
    const fill = { rice: '#F6F1E4', venere: '#2F1F36', salad: '#6E9E37' }[kind];
    node(g, 'rect', { x: x0, y: 22, width: w, height: 256, fill });
    const count = Math.round((kind === 'salad' ? 90 : 300) * w / 256);
    for (let i = 0; i < count; i++) {
      const x = x0 + rnd() * w, y = 22 + rnd() * 256, r = rnd() * 180;
      if (kind === 'salad') node(g, 'path', { d: 'M-15 0 C-9 -12 -1 -6 4 -11 C9 -6 17 -4 15 2 C6 12 -8 11 -15 0Z', fill: ['#7FB23F', '#A9D262', '#C9E58C', '#5C8F2C'][Math.floor(rnd() * 4)], transform: spot(x, y, r * 2) });
      else {
        const c = kind === 'rice' ? ['#FFFFFF', '#FFFCF2', '#E6DDC6'][Math.floor(rnd() * 3)] : ['#4B3355', '#1D1022', '#62456A'][Math.floor(rnd() * 3)];
        node(g, 'ellipse', { rx: 5.4, ry: 2.5, fill: c, stroke: kind === 'rice' ? '#D6CBAE' : '#150B19', 'stroke-width': .6, transform: spot(x, y, r) });
      }
    }
  }

  // un gruppo che «cade» nella ciotola solo la prima volta che compare
  function group(layer, key, build) {
    const g = node(layer, 'g', {});
    const fresh = !drawn.has(key);
    build(g, fresh);
    return key;
  }
  function piece(parent, fresh, i, transform) {
    const at = node(parent, 'g', { transform });
    const inner = node(at, 'g', {});
    if (fresh) { inner.setAttribute('class', 'drop'); inner.style.animationDelay = Math.min(i * 14, 420) + 'ms'; }
    return inner;
  }

  function sauceStroke(el, color, width, seed, fresh, y, angle) {
    let d = `M48 ${y}`;
    const rnd = random(seed);
    for (let x = 70, up = true; x <= 246; x += 22, up = !up) d += ` Q${x - 11} ${(y + (up ? -1 : 1) * (18 + rnd() * 12)).toFixed(1)} ${x + 4} ${y}`;
    const at = node(el, 'g', { transform: `rotate(${angle} 150 150)` });
    const edgeColor = tone(color, -.28);
    for (const [c, w, o] of [['#1A0E05', width + 2.4, .22], [edgeColor, width + .8, 1], [color, width, 1]]) {
      const p = line(at, d, c, w, o);
      p.setAttribute('pathLength', '1');
      if (fresh) p.classList.add('pour');
    }
  }

  function drawBowl() {
    const next = new Set();
    Object.values(layers).forEach(l => { l.textContent = ''; });

    const base = BASES.find(b => b[0] === draft.base);
    if (base) {
      const kinds = base[1];
      next.add(group(layers.base, 'base:' + draft.base, (g, fresh) => {
        if (fresh) g.setAttribute('class', 'fade');
        if (kinds.length === 1) drawBase(g, kinds[0], 'full');
        else { drawBase(g, kinds[0], 'left'); drawBase(g, kinds[1], 'right'); }
      }));
    }

    // come nelle loro ciotole: ogni ingrediente ha il suo spicchio
    const foods = [];
    for (const g of ['protein', 'green', 'extra']) for (const [name, q] of Object.entries(draft[g])) foods.push([g, name, q]);
    foods.forEach(([g, name, q], i) => {
      const [, color, shape] = itemOf(g, name);
      const slice = 2 * Math.PI / foods.length;
      const from = -Math.PI / 2 + i * slice;
      const rnd = random(name);
      const dense = 1 + (q - 1) * .45;
      let count = Math.max(6, Math.round((foods.length === 1 ? 46 : 100 / foods.length) * dense));
      if (shape === 'egg') count = q;
      if (shape === 'leaf' || shape === 'disc') count = Math.ceil(count * .7);
      if (shape === 'kernel' || shape === 'bean') count = Math.ceil(count * 1.5);
      const fan = shape === 'slice' || shape === 'disc';
      const far = foods.length === 1 ? 88 : 108;
      next.add(group(layers.food, `${g}:${name}:${q}`, (el, fresh) => {
        for (let p = 0; p < count; p++) {
          const t = (p + .5) / count;
          const around = shape === 'egg' ? (p + 1) / (count + 1) : .1 + ((p * .618) % 1) * .8;
          const a = from + around * slice;
          const near = foods.length === 1 ? 0 : 30;
          const r = shape === 'egg' ? 70 : Math.sqrt(near * near + t * (far * far - near * near)) + (rnd() - .5) * 8;
          const turn = fan ? a * 57.3 + 90 : rnd() * 360;
          const s = piece(el, fresh, p, spot(150 + Math.cos(a) * r, 150 + Math.sin(a) * r, turn, 1.12));
          node(s, 'ellipse', { cx: 1.5, cy: 2.5, rx: 12, ry: 9, fill: '#1A0E05', opacity: .13 });
          SHAPES[shape](s, color);
        }
      }));
    });

    // salse: un filo a zig zag per ciascuna
    Object.keys(draft.sauce).forEach((name, i) => {
      next.add(group(layers.sauce, `sauce:${name}:${draft.sauce[name]}`, (el, fresh) => {
        sauceStroke(el, itemOf('sauce', name)[1], 2.2 + draft.sauce[name] * 1.5, name, fresh, 96 + (i * 41) % 120, (i * 53) % 150 - 75);
      }));
    });

    // topping: granelli sparsi
    Object.entries(draft.topping).forEach(([name, q]) => {
      const rnd = random(name);
      next.add(group(layers.topping, `topping:${name}:${q}`, (el, fresh) => {
        for (let p = 0; p < 22 * q; p++) {
          const a = rnd() * 6.283, r = Math.sqrt(rnd()) * 112;
          grain(piece(el, fresh, p % 24, spot(150 + Math.cos(a) * r, 150 + Math.sin(a) * r, rnd() * 360)), name);
        }
      }));
    });

    drawn = next;
    $('[data-empty]').hidden = next.size > 0;
    const words = [draft.base, ...['protein', 'green', 'sauce', 'topping', 'extra'].map(g => listText(draft[g]))].filter(Boolean);
    $('[data-bowl]').setAttribute('aria-label', words.length ? 'La tua ciotola: ' + words.join(', ') : 'La tua ciotola, ancora vuota');
  }

  function grain(g, name) {
    const color = itemOf('topping', name)[1];
    if (name === 'Alga nori') node(g, 'rect', { x: -2, y: -6.5, width: 4, height: 13, fill: color });
    else if (name === 'Kataifi') line(g, 'M-9 0 Q-4 -6 0 0 T9 -1', color, 1.8);
    else if (name === 'Sesamo bianco') node(g, 'ellipse', { rx: 3, ry: 1.9, fill: color, stroke: '#B99D62', 'stroke-width': .7 });
    else body(g, 'ellipse', color, { rx: 4.4, ry: 3.1 });
  }

  /* ───────── Vaschette: la miniatura di ogni scelta ───────── */
  const trays = new Map();
  function tray(kind, name) {
    const key = kind + ':' + name;
    if (trays.has(key)) return trays.get(key);
    const svg = document.createElementNS(NS, 'svg');
    svg.setAttribute('viewBox', '-40 -40 80 80');
    svg.setAttribute('aria-hidden', 'true');
    const rnd = random(key);
    if (kind === 'base') {
      const kinds = BASES.find(b => b[0] === name)[1];
      const view = node(svg, 'svg', { x: -40, y: -40, width: 80, height: 80, viewBox: '86 86 128 128', preserveAspectRatio: 'none' });
      if (kinds.length === 1) drawBase(view, kinds[0], 'full');
      else { drawBase(view, kinds[0], 'left'); drawBase(view, kinds[1], 'right'); }
    } else if (kind === 'sauce') {
      const color = itemOf('sauce', name)[1];
      const blob = 'M-22 -2 C-26 -20 -2 -26 10 -19 C27 -18 30 4 18 14 C10 28 -18 24 -22 -2Z';
      node(svg, 'path', { d: blob, fill: '#1A0E05', opacity: .2, transform: 'translate(2 3)' });
      body(svg, 'path', color, { d: blob });
      line(svg, 'M-14 -9 C-8 -17 3 -18 10 -13', '#fff', 3.4, .6);
    } else if (kind === 'topping') {
      for (let p = 0; p < 34; p++) {
        const a = p * 2.4, r = Math.sqrt((p + .5) / 34) * 28;
        grain(node(svg, 'g', { transform: spot(Math.cos(a) * r, Math.sin(a) * r, rnd() * 360, 1.1) }), name);
      }
    } else {
      const [, color, shape] = itemOf(kind, name);
      const count = shape === 'egg' ? 2 : shape === 'strand' ? 11 : 8;
      for (let p = 0; p < count; p++) {
        const a = p * 2.4 + rnd(), r = shape === 'egg' ? 15 : Math.sqrt((p + .3) / count) * 25;
        const s = node(svg, 'g', { transform: spot(Math.cos(a) * r, Math.sin(a) * r, shape === 'egg' ? (p ? 20 : -20) : rnd() * 360, 1.15) });
        node(s, 'ellipse', { cx: 1.5, cy: 2.5, rx: 12, ry: 9, fill: '#1A0E05', opacity: .16 });
        SHAPES[shape](s, color);
      }
    }
    trays.set(key, svg.outerHTML);
    return svg.outerHTML;
  }

  /* ───────── Piatto girevole ───────── */
  const food = $('[data-food]');
  const spinBtn = $('[data-spin]');
  const calm = window.matchMedia('(prefers-reduced-motion: reduce)');
  const CRUISE = 16;          // gradi al secondo
  let angle = 0, speed = 0, last = 0, frame = 0, stopped = false;

  function turn(now) {
    const dt = Math.min(.05, (now - last) / 1000);
    last = now;
    speed += (CRUISE - speed) * (1 - Math.exp(-dt * 2));
    angle = (angle + speed * dt) % 360;
    food.style.transform = `rotate(${angle.toFixed(2)}deg)`;
    frame = requestAnimationFrame(turn);
  }
  function spin() {
    const full = drawn.size > 0;
    const go = full && !stopped && !calm.matches && tab === 'componi';
    spinBtn.hidden = !full || calm.matches;
    if (go && !frame) { last = performance.now(); frame = requestAnimationFrame(turn); }
    if (!go && frame) { cancelAnimationFrame(frame); frame = 0; speed = 0; }
  }
  // colpo di mano quando entra qualcosa
  function kick(force = 300) { if (!stopped && !calm.matches) speed = Math.min(420, speed + force); }
  spinBtn.addEventListener('click', () => {
    stopped = !stopped;
    $('[data-spin-label]').textContent = stopped ? 'Fai girare la ciotola' : 'Ferma la rotazione';
    $('[data-spin-icon]').setAttribute('d', stopped ? 'M8 5l11 7-11 7z' : 'M8 5h3v14H8zM13 5h3v14h-3z');
    spin();
  });
  calm.addEventListener('change', spin);

  /* ───────── Passi ───────── */
  const stepBox = $('[data-step]');
  const rail = $('[data-rail]');

  const isDone = key => key === 'format' ? Boolean(draft.format) : key === 'base' ? Boolean(draft.base) : key === 'recap' ? false : units(draft[key]) > 0;

  function renderRail() {
    rail.innerHTML = STEPS.map((s, i) =>
      `<li><button type="button" data-go="${i}" class="${isDone(s.key) ? 'is-done' : ''}"${i === step ? ' aria-current="step"' : ''}>${s.label}<span class="vh">${isDone(s.key) ? ', fatto' : ''}</span></button></li>`
    ).join('');
    const current = $('[aria-current]', rail);
    if (current) rail.scrollLeft = current.parentElement.offsetLeft - (rail.clientWidth - current.offsetWidth) / 2;
  }

  function renderStep() {
    const s = STEPS[step];
    let html = `<h2 tabindex="-1">${s.title}</h2>`;

    if (added) {
      html = `<div class="done"><h2 tabindex="-1">${added === 'edit' ? 'Poke aggiornato' : 'Poke nell’ordine'}</h2>
        <p>Puoi comporne un altro oppure inviare l’ordine.</p>
        <button type="button" class="btn btn--add" data-again>Componi un altro poke</button>
        <button type="button" class="btn btn--wa" data-open-sheet>Vai all’ordine</button></div>`;
    } else if (s.key === 'format') {
      html += '<ul class="choices">' + Object.entries(FORMATS).map(([key, f]) => {
        const l = f.limits;
        return `<li><button type="button" class="size size--${key}" data-format="${key}" aria-pressed="${draft.format === key}">
          <i class="size__bowl" aria-hidden="true"></i><strong>${f.name}</strong><span class="size__price">${euro(f.price)}</span>
          <span class="size__what">1 base, ${l.protein} ${l.protein > 1 ? 'proteine' : 'proteina'}, ${l.green} green, ${l.sauce} salse, ${l.topping} topping</span></button></li>`;
      }).join('') + '</ul>';
    } else if (s.key === 'base') {
      html += '<p class="step__help">Una sola scelta. Puoi fare metà e metà.</p><ul class="options">' +
        BASES.map(([name]) => `<li><button type="button" class="base" data-base="${name}" aria-pressed="${draft.base === name}"><span class="tray">${tray('base', name)}</span><span class="opt__name">${name}</span></button></li>`).join('') + '</ul>';
    } else if (s.key === 'recap') {
      const rows = [['Formato', draft.format ? FORMATS[draft.format].name : 'Da scegliere', 0], ['Base', draft.base || 'Da scegliere', 1]];
      ['protein', 'green', 'sauce', 'topping', 'extra'].forEach((g, i) => {
        const more = surcharge(draft, g);
        rows.push([GROUPS[g].title, units(draft[g]) ? listText(draft[g]) + (more ? ` (+${euro(more)})` : '') : 'Niente', i + 2]);
      });
      html += '<dl class="recap">' + rows.map(([k, v, i]) =>
        `<div><div style="display:block;border:0;padding:0"><dt>${k}</dt><dd>${v}</dd></div><button type="button" data-go="${i}">Cambia<span class="vh"> ${k}</span></button></div>`).join('') + '</dl>';
      if (draft.format) {
        const left = Object.entries(FORMATS[draft.format].limits)
          .map(([g, max]) => [g, max - units(draft[g])]).filter(([, n]) => n > 0)
          .map(([g, n]) => `${n} ${n > 1 ? GROUPS[g].many : GROUPS[g].one}`);
        if (left.length) html += `<p class="step__help">Nel prezzo puoi ancora aggiungere: ${left.join(', ')}.</p>`;
      }
      if (!complete(draft)) html += '<p class="error">Per aggiungerlo servono formato e base.</p>';
    } else {
      const g = s.key;
      if (g === 'extra') html += '<p class="step__help">Sempre a pagamento. Puoi anche saltare.</p>';
      else html += '<div class="counter" data-counter></div>';
      html += '<ul class="options">' + GROUPS[g].items.map(([name, , , hint, once]) => {
        const notes = [hint, once ? 'Massimo 1 volta' : ''].filter(Boolean).join(' · ');
        return `<li class="opt" data-name="${name}">
          <button type="button" class="opt__main" data-toggle>
            <span class="tray">${tray(g, name)}</span>
            <span class="opt__name">${name}</span>${notes ? `<span class="opt__hint">${notes}</span>` : ''}
            <span class="opt__state"></span>
          </button>
          <div class="opt__foot">
            <span class="qty">
              <button type="button" data-less aria-label="Togli ${name}">−</button>
              <output></output>
              <button type="button" data-more aria-label="${once ? 'Aggiungi' : 'Aggiungi ancora'} ${name}">+</button>
            </span></div></li>`;
      }).join('') + '</ul>';
    }

    stepBox.innerHTML = html;
    refresh();
  }

  // aggiorna prezzi e stati senza ridisegnare il passo (il fuoco resta dov'è)
  function refresh() {
    const g = STEPS[step].key;
    if (!added && GROUPS[g]) {
      const info = GROUPS[g];
      const used = units(draft[g]);
      const limit = draft.format && g !== 'extra' ? FORMATS[draft.format].limits[g] : null;
      const full = limit !== null && used >= limit;
      const counter = $('[data-counter]', stepBox);
      if (counter) {
        if (limit === null) counter.innerHTML = '<span>Scegli prima il formato per vedere quanti sono compresi.</span> <button type="button" class="link-btn" data-go="0">Vai al formato</button>';
        else {
          const over = used - limit;
          counter.innerHTML = `<span class="dots" aria-hidden="true">${Array.from({ length: limit }, (_, i) => `<i class="${i < used ? 'is-on' : ''}"></i>`).join('')}</span>` +
            `<span>${Math.min(used, limit)} di ${limit} compresi${over > 0 ? `, ${over} in più (+${euro(over * info.extra)})` : full ? `. Da qui +${euro(info.extra)} l’uno` : ''}</span>`;
        }
      }
      $$('.opt', stepBox).forEach(li => {
        const item = itemOf(g, li.dataset.name);
        const q = draft[g][item[0]] || 0;
        const once = item[4];
        li.classList.toggle('is-on', q > 0);
        $('[data-toggle]', li).setAttribute('aria-pressed', q > 0);
        $('[data-less]', li).disabled = q === 0;
        $('[data-more]', li).disabled = q >= (once ? 1 : 3);
        $('output', li).textContent = q;
        const state = $('.opt__state', li);
        let text = '', paid = false;
        if (g === 'extra') { text = '+' + euro(item[5]); paid = true; }
        else if (q) text = '';
        else if (full) { text = '+' + euro(info.extra); paid = true; }
        state.textContent = text;
        state.classList.toggle('is-paid', paid);
      });
    }

    $('[data-draft-label]').textContent = draft.format ? `Poke ${FORMATS[draft.format].name}` : 'Il tuo poke';
    $('[data-draft-price]').textContent = draft.format ? euro(pokePrice(draft)) : '';
    $('[data-stage]').dataset.format = draft.format || '';

    const last = step === STEPS.length - 1;
    const nextLabel = added ? 'Vai all’ordine' : last ? (editing ? 'Salva le modifiche' : 'Aggiungi all’ordine') : `Avanti: ${STEPS[step + 1].label}`;
    $$('[data-next]').forEach(b => {
      b.textContent = nextLabel;
      b.disabled = !added && ((step === 0 && !draft.format) || (step === 1 && !draft.base));
    });
    $$('[data-prev]').forEach(b => { b.disabled = step === 0 || Boolean(added); });

    document.body.classList.toggle('is-added', Boolean(added));
    renderRail();
    drawBowl();
    spin();
    renderCart();
    save();
  }

  function goTo(i, focus = true) {
    step = Math.max(0, Math.min(STEPS.length - 1, i));
    added = false;
    renderStep();
    if (focus) reveal();
  }
  function reveal() {
    const h = $('h2', stepBox);
    h?.focus({ preventScroll: true });
    const start = $('[data-start]').getBoundingClientRect().top;
    const stage = $('[data-stage]');
    const under = window.matchMedia('(min-width: 75em)').matches ? 0 : stage.offsetHeight;
    const offset = $('.tabs').offsetHeight + under;
    if (start < offset - 2 || start > window.innerHeight * .6) window.scrollTo({ top: window.scrollY + start - offset });
  }

  function change(g, name, delta) {
    const once = itemOf(g, name)[4];
    const q = Math.max(0, Math.min(once ? 1 : 3, (draft[g][name] || 0) + delta));
    const before = draft[g][name] || 0;
    if (q) draft[g][name] = q; else delete draft[g][name];
    if (q > before) kick();
    const more = surcharge(draft, g);
    refresh();
    say(`${name}: ${q || 'tolto'}${more ? `. Supplemento ${GROUPS[g].title.toLowerCase()} ${euro(more)}` : ''}`);
  }

  function addDraft() {
    if (!complete(draft)) { closeSheet(); setTab('componi'); goTo(draft.format ? 1 : 0); return; }
    const copy = JSON.parse(JSON.stringify(draft));
    const line = editing && cart.find(l => l.id === editing);
    if (line) line.draft = copy;
    else cart.push({ id: 'p' + Date.now(), type: 'poke', draft: copy, qty: 1 });
    const wasEdit = Boolean(line);
    removed = null;
    editing = null;
    draft = emptyDraft();
    step = 0;
    added = wasEdit ? 'edit' : 'new';
    renderStep();
    say(wasEdit ? 'Poke aggiornato' : 'Poke aggiunto all’ordine');
  }

  stepBox.addEventListener('click', e => {
    const b = e.target.closest('button');
    if (!b) return;
    if (b.dataset.format) {
      draft.format = b.dataset.format;
      kick(160);
      $$('[data-format]', stepBox).forEach(x => x.setAttribute('aria-pressed', x === b));
      refresh();
    } else if (b.dataset.base) {
      draft.base = b.dataset.base;
      kick();
      $$('[data-base]', stepBox).forEach(x => x.setAttribute('aria-pressed', x === b));
      refresh();
    } else if (b.dataset.go) {
      goTo(Number(b.dataset.go));
    } else if (b.hasAttribute('data-again')) {
      goTo(0);
    } else if (b.closest('.opt')) {
      const name = b.closest('.opt').dataset.name;
      const g = STEPS[step].key;
      if (b.hasAttribute('data-toggle')) change(g, name, draft[g][name] ? -3 : 1);
      else change(g, name, b.hasAttribute('data-more') ? 1 : -1);
      // il tasto premuto può diventare disabilitato: il fuoco passa al nome
      if (b.disabled) $('[data-toggle]', b.closest('.opt')).focus();
    }
  });
  rail.addEventListener('click', e => {
    const b = e.target.closest('[data-go]');
    if (b) goTo(Number(b.dataset.go));
  });
  $$('[data-prev]').forEach(b => b.addEventListener('click', () => goTo(step - 1)));
  $$('[data-next]').forEach(b => b.addEventListener('click', () => {
    if (added) return openSheet();
    if (step === STEPS.length - 1) {
      if (!complete(draft)) { goTo(draft.format ? 1 : 0); return; }
      addDraft();
      reveal();
    } else goTo(step + 1);
  }));

  /* ───────── Sushi box: ogni scatola con i suoi pezzi ───────── */
  const FISH = ['#FF8A5B', '#F6D9CE', '#C92F4C', '#FF8A5B', '#8A4A22', '#FF9E86'];
  const FILL = ['#FF8A5B', '#FFD83B', '#C92F4C', '#A6CC4A'];
  const rice = (g, tag, attrs) => node(g, tag, { fill: '#FBF8EF', stroke: '#D8CFB6', 'stroke-width': .8, ...attrs });

  const SUSHI = {
    nigiri(g, i) {
      const c = FISH[i % FISH.length];
      rice(g, 'rect', { x: -12, y: -14, width: 24, height: 33, rx: 11 });
      body(g, 'path', c, { d: 'M-13 -14 C-13 -21 12 -22 13 -13 L12 12 C10 19 -11 19 -12 12 Z' });
      for (const y of [-10, -1, 8]) line(g, `M-9 ${y + 4} Q0 ${y - 3} 9 ${y}`, tone(c, .55), 1.8, .85);
      if (c === '#8A4A22') line(g, 'M-7 -14 L5 -4 L-6 4 L6 13', '#2B1206', 2.2);
    },
    hosomaki(g, i, misti) {
      node(g, 'circle', { r: 15, fill: '#13261D', stroke: '#2E4A39', 'stroke-width': 1 });
      rice(g, 'circle', { r: 12 });
      body(g, 'circle', misti ? FILL[i % FILL.length] : '#FF8A5B', { r: 5.5 });
    },
    uramaki(g, i, kind) {
      rice(g, 'circle', { r: 16 });
      for (let p = 0; p < 9; p++) node(g, 'circle', { cx: Math.cos(p * .7 + i) * 13, cy: Math.sin(p * .7 + i) * 13, r: 1, fill: '#7A6A45' });
      node(g, 'circle', { r: 8.5, fill: '#13261D' });
      body(g, 'circle', kind === 'cotto' ? '#C9A187' : kind === 'ebiten' ? '#E9A93C' : '#FF8A5B', { cx: -1.5, r: 5.5 });
      node(g, 'circle', { cx: 3.5, cy: 2, r: 3, fill: '#A6CC4A' });
      if (kind === 'ebiten') line(g, 'M-12 -8 L-4 4 L2 -7 L11 6', '#3A1B0A', 2.4, .9);
      if (kind === 'tiger') { body(g, 'path', '#FF8A5B', { d: 'M-16 -3 C-12 -19 12 -19 16 -3 C8 -9 -8 -9 -16 -3Z' }); line(g, 'M-6 -13 L-3 -8 M4 -13 L7 -9', '#FFD9C6', 1.8); }
      if (kind === 'cotto') body(g, 'circle', '#FFD9A0', { cy: -9, r: 4.5 });
    },
    sashimi(g, i) {
      const c = ['#FF8A5B', '#C92F4C', '#FF8A5B', '#F6D9CE'][i % 4];
      body(g, 'path', c, { d: 'M-9 -18 C4 -21 13 -14 11 -4 L8 16 C2 20 -8 19 -11 13 Z' });
      for (const y of [-12, -3, 6]) line(g, `M-7 ${y + 5} Q1 ${y - 3} 9 ${y - 2}`, tone(c, .55), 1.8, .85);
    },
    wakame(g) {
      body(g, 'rect', '#F3F5F4', { x: -22, y: -18, width: 44, height: 36, rx: 8 });
      for (let p = 0; p < 9; p++) SHAPES.strand(node(g, 'g', { transform: spot(Math.cos(p * 2.4) * 8, Math.sin(p * 2.4) * 6, p * 47, .8) }), '#1F6B45');
    },
    tartare(g) {
      node(g, 'circle', { r: 20, fill: '#F3F5F4' });
      for (let p = 0; p < 12; p++) SHAPES.cube(node(g, 'g', { transform: spot(Math.cos(p * 2.4) * Math.sqrt(p) * 3.6, Math.sin(p * 2.4) * Math.sqrt(p) * 3.6, p * 33, .48) }), p % 3 ? '#C92F4C' : '#FF8A5B');
    }
  };

  // righe della scatola: [pezzo, quanti, variante]
  const BOXES = {
    20: [[['nigiri', 6]], [['uramaki', 8, 'ebiten']], [['hosomaki', 6]]],
    32: [[['nigiri', 6]], [['uramaki', 8, 'ebiten']], [['uramaki', 8, 'salmone']], [['hosomaki', 6, true], ['sashimi', 4]]],
    56: [[['nigiri', 9]], [['sashimi', 9]], [['uramaki', 8, 'tiger']], [['uramaki', 8, 'salmone']], [['uramaki', 8, 'cotto']], [['hosomaki', 12, true]], [['wakame', 1], ['tartare', 1]]]
  };

  $$('[data-box]').forEach(slot => {
    const rows = BOXES[slot.dataset.box];
    const high = rows.length * 46 + 24;
    const svg = document.createElementNS(NS, 'svg');
    svg.setAttribute('viewBox', `0 0 340 ${high}`);
    node(svg, 'rect', { width: 340, height: high, rx: 20, fill: '#C8232F' });
    node(svg, 'rect', { x: 7, y: 7, width: 326, height: high - 14, rx: 14, fill: '#15100F' });
    rows.forEach((row, r) => {
      const y = 35 + r * 46;
      // foglia sotto la riga, come nelle loro scatole
      if (r % 2 === 0) node(svg, 'path', { d: `M18 ${y} C60 ${y - 30} 270 ${y - 28} 322 ${y - 2} C270 ${y + 30} 70 ${y + 28} 18 ${y}Z`, fill: '#1F5C34', opacity: .75 });
      const list = row.flatMap(([kind, n, variant]) => Array.from({ length: n }, (_, i) => [kind, i, variant]));
      const alone = list.length < 3;
      const step = alone ? 64 : Math.min(38, 308 / list.length);
      list.forEach(([kind, i, variant], p) => {
        const x = 170 + (p - (list.length - 1) / 2) * step;
        const scale = alone ? 1 : Math.min(1, (step - 2) / 32);
        const tilt = kind === 'nigiri' ? 20 : kind === 'sashimi' ? 14 : (i % 3 - 1) * 7;
        SUSHI[kind](node(svg, 'g', { transform: `translate(${x.toFixed(1)} ${y}) rotate(${tilt}) scale(${scale.toFixed(2)})` }), i, variant);
      });
    });
    slot.appendChild(svg);
  });

  /* ───────── Ordine ───────── */
  const cartEl = $('[data-cart]');
  const form = $('[data-form]');
  const send = $('[data-send]');
  const sheet = $('#sheet');
  const wide = window.matchMedia('(min-width: 64em)');

  function place() {
    if (wide.matches) { closeSheet(); $('[data-side]').appendChild(cartEl); }
    else $('[data-sheet-slot]').appendChild(cartEl);
    cartEl.hidden = false;
  }
  function openSheet() {
    fillDays();
    updateSend();
    if (wide.matches) {
      $('[data-side]').scrollTop = 0;
      $('#f-name').focus();
      return;
    }
    if (!sheet.open) sheet.showModal();
    sheet.scrollTop = 0;
    document.documentElement.style.overflow = 'hidden';
  }
  function closeSheet() { if (sheet.open) sheet.close(); }
  sheet.addEventListener('close', () => { document.documentElement.style.overflow = ''; });
  sheet.addEventListener('click', e => { if (e.target === sheet) closeSheet(); });
  wide.addEventListener('change', place);

  /* ───────── Quando passi: i prossimi giorni, senza il lunedì ───────── */
  const daySelect = $('#f-day');
  const timeInput = $('#f-time');
  const longDay = new Intl.DateTimeFormat('it-IT', { weekday: 'long', day: 'numeric', month: 'long' });
  const shortDay = new Intl.DateTimeFormat('it-IT', { weekday: 'short', day: 'numeric', month: 'short' });
  const isoDay = d => [d.getFullYear(), d.getMonth() + 1, d.getDate()].map(n => String(n).padStart(2, '0')).join('-');

  function fillDays() {
    const chosen = daySelect.value;
    const now = new Date();
    const options = [];
    for (let i = 0; i < 8; i++) {
      const d = new Date(now.getFullYear(), now.getMonth(), now.getDate() + i);
      if (d.getDay() === 1) continue;
      const near = i === 0 ? 'Oggi, ' : i === 1 ? 'Domani, ' : '';
      // nel menu a tendina il nome corto, nel messaggio quello per esteso
      const short = near + shortDay.format(d);
      const option = new Option(short[0].toUpperCase() + short.slice(1), isoDay(d));
      option.dataset.long = near.toLowerCase() + longDay.format(d);
      options.push(option);
    }
    daySelect.replaceChildren(...options);
    if (options.some(o => o.value === chosen)) daySelect.value = chosen;
  }

  // l'orario scelto per oggi è già passato?
  function isPast() {
    if (!timeInput.value || daySelect.value !== isoDay(new Date())) return false;
    const [h, m] = timeInput.value.split(':').map(Number);
    return h * 60 + m < new Date().getHours() * 60 + new Date().getMinutes();
  }

  function whenText() {
    const text = daySelect.selectedOptions[0]?.dataset.long;
    if (!text) return '';
    return timeInput.value ? `${text} alle ${timeInput.value}` : `${text} (orario da concordare)`;
  }

  function message() {
    const out = ['Ciao NEJO! Vorrei ordinare:'];
    cart.forEach((l, i) => {
      out.push('');
      const qty = l.qty > 1 ? `${l.qty} × ` : '';
      if (l.type === 'poke') {
        out.push(`${i + 1}) ${qty}Poke ${FORMATS[l.draft.format].name} – ${euro(linePrice(l))}`);
        pokeRows(l.draft).forEach(([k, v]) => out.push(`${k}: ${v}`));
      } else out.push(`${i + 1}) ${qty}${l.name} – ${euro(linePrice(l))}`);
    });
    out.push('', `Totale indicativo: ${euro(cartTotal())}`);
    const data = new FormData(form);
    const extra = [['Nome', data.get('name')], ['Passo', whenText()], ['Allergie / richieste', data.get('note')]]
      .filter(([, v]) => v.trim()).map(([k, v]) => `${k}: ${v.trim()}`);
    if (extra.length) out.push('', ...extra);
    out.push('', 'Grazie!');
    return out.join('\n');
  }

  function updateSend() {
    const past = isPast();
    $('[data-past]').hidden = !past;
    timeInput.setAttribute('aria-invalid', past);
    if (cart.length && !past) {
      const text = message();
      send.href = `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(text)}`;
      send.removeAttribute('aria-disabled');
      $('[data-preview]').textContent = text;
    } else {
      send.removeAttribute('href');
      send.setAttribute('aria-disabled', 'true');
      $('[data-preview]').textContent = cart.length ? message() : 'L’ordine è vuoto.';
    }
  }

  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

  function renderCart() {
    const list = $('[data-cart-list]');
    list.innerHTML = cart.map(l => {
      const poke = l.type === 'poke';
      const name = poke ? `Poke ${FORMATS[l.draft.format].name}` : l.name;
      const detail = poke ? pokeRows(l.draft).map(([k, v]) => `<b>${k}:</b> ${esc(v)}`).join('<br>') : '';
      return `<li class="line" data-id="${esc(l.id)}">
        <div class="line__head"><span>${esc(name)}</span><span>${euro(linePrice(l))}</span></div>
        ${detail ? `<p class="line__detail">${detail}</p>` : ''}
        <div class="line__actions">
          <span class="stepper">
            <button type="button" data-act="less" aria-label="Uno in meno: ${esc(name)}"${l.qty > 1 ? '' : ' disabled'}>−</button>
            <output aria-label="Quantità">${l.qty}</output>
            <button type="button" data-act="more" aria-label="Uno in più: ${esc(name)}"${l.qty < 20 ? '' : ' disabled'}>+</button>
          </span>
          ${poke ? `<button type="button" class="act act--edit" data-act="edit"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 20l1-4L16 5l3 3L8 19zM14 7l3 3"/></svg>Modifica<span class="vh"> ${name}</span></button>` : ''}
          <button type="button" class="act act--remove" data-act="remove" aria-label="Togli ${esc(name)}" title="Togli"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13M10 11v5M14 11v5"/></svg></button>
        </div></li>`;
    }).join('');

    // nella scheda sushi: quante scatole di ogni tipo sono nell'ordine
    $$('[data-order]').forEach(el => {
      const q = cart.find(l => l.type === 'fixed' && l.name === el.dataset.order)?.qty || 0;
      $('[data-order-add]', el).hidden = q > 0;
      $('[data-order-qty]', el).hidden = !q;
      $('[data-order-n]', el).textContent = q;
      $('[data-order-more]', el).disabled = q >= 20;
    });
    $('[data-undo]').hidden = !removed;
    if (removed) $('[data-undo-text]').textContent = `Hai tolto ${removed.line.type === 'poke' ? 'il poke ' + FORMATS[removed.line.draft.format].name : removed.line.name}.`;

    const n = cartCount();
    const pending = hasChoices(draft) && !editing;
    $('[data-cart-empty]').hidden = n > 0 || pending;
    form.hidden = !n;
    $('[data-cart-total-row]').hidden = !n;
    $('[data-cart-total]').textContent = euro(cartTotal());
    const articles = `${n} ${n > 1 ? 'articoli' : 'articolo'}`;
    $('[data-bar-count]').textContent = n ? articles : 'Ordine vuoto';
    $('[data-bar-total]').textContent = n ? euro(cartTotal()) : '';
    $('[data-bar-n]').textContent = n;
    $('[data-bar-n]').hidden = !n;
    $('.bar__cart').setAttribute('aria-label', n ? `Il tuo ordine: ${articles}, totale ${euro(cartTotal())}` : 'Il tuo ordine è vuoto');
    $('[data-pending]').hidden = !pending;
    $('[data-pending-text]').textContent = `Hai un poke in composizione${draft.format ? ` (${FORMATS[draft.format].name}, ${euro(pokePrice(draft))})` : ''}, non ancora nell’ordine.`;
    $('[data-add-draft]').textContent = complete(draft) ? 'Aggiungilo' : 'Finisci di comporlo';
    updateSend();
  }

  function removeLine(line) {
    removed = { line, index: cart.indexOf(line) };
    cart = cart.filter(l => l !== line);
    if (editing === line.id) { editing = null; draft = emptyDraft(); step = 0; renderStep(); }
  }
  const changed = text => { renderCart(); save(); say(text || 'Ordine aggiornato: totale ' + euro(cartTotal())); };

  $('[data-cart-list]').addEventListener('click', e => {
    const b = e.target.closest('[data-act]');
    if (!b) return;
    const id = b.closest('[data-id]').dataset.id;
    const line = cart.find(l => l.id === id);
    if (!line) return;
    const act = b.dataset.act;
    if (act === 'edit') {
      draft = JSON.parse(JSON.stringify(line.draft));
      editing = id;
      closeSheet();
      setTab('componi');
      goTo(STEPS.length - 1);
      return;
    }
    if (act === 'remove') {
      removeLine(line);
      changed('Tolto dall’ordine');
      $('[data-undo-btn]').focus({ preventScroll: true });
      return;
    }
    line.qty = Math.max(1, Math.min(20, line.qty + (act === 'more' ? 1 : -1)));
    removed = null;
    changed();
    const row = $(`[data-id="${CSS.escape(id)}"]`);
    const again = $(`[data-act="${act}"]:not(:disabled)`, row) || $('[data-act]:not(:disabled)', row);
    again.focus({ preventScroll: true });
  });

  $('[data-undo-btn]').addEventListener('click', () => {
    if (!removed) return;
    const { line, index } = removed;
    cart.splice(index, 0, line);
    removed = null;
    changed('Rimesso nell’ordine');
    $(`[data-id="${CSS.escape(line.id)}"] [data-act]:not(:disabled)`).focus({ preventScroll: true });
  });

  $$('[data-order-less]').forEach(b => b.addEventListener('click', () => {
    const box = b.closest('[data-order]');
    const line = cart.find(l => l.type === 'fixed' && l.name === box.dataset.order);
    if (!line) return;
    if (line.qty > 1) line.qty -= 1;
    else cart = cart.filter(l => l !== line);
    removed = null;
    changed();
    if (!cart.includes(line)) $('[data-order-add]', box).focus({ preventScroll: true });
  }));

  $('[data-add-draft]').addEventListener('click', () => {
    addDraft();
    if (!added) return;
    setTab('componi');
    $('#f-name').focus({ preventScroll: true });
  });
  form.addEventListener('input', updateSend);
  form.addEventListener('change', updateSend);
  form.addEventListener('submit', e => e.preventDefault());
  send.addEventListener('click', e => {
    updateSend();   // il tempo può essere passato con la pagina aperta
    if (!send.hasAttribute('href')) e.preventDefault();
  });

  document.addEventListener('click', e => {
    if (e.target.closest('[data-open-sheet]')) openSheet();
    if (e.target.closest('[data-close-sheet]')) closeSheet();
    const add = e.target.closest('[data-add]');
    if (add) {
      const name = add.dataset.add;
      const line = cart.find(l => l.type === 'fixed' && l.name === name);
      if (line) line.qty = Math.min(20, line.qty + 1);
      else cart.push({ id: 'f' + Date.now(), type: 'fixed', name, price: Number(add.dataset.price), qty: 1 });
      removed = null;
      renderCart();
      // il primo «Aggiungi» di un box lascia il posto ai tasti quantità
      if (add.hasAttribute('data-order-add')) $('[data-order-more]', add.parentElement).focus({ preventScroll: true });
      save();
      say(`${name} aggiunto all’ordine`, true);
    }
  });

  $('[data-salad]').addEventListener('click', () => {
    draft.base = 'Insalata';
    setTab('componi');
    goTo(draft.format ? 1 : 0);
    say(draft.format ? 'Base: insalata' : 'Base: insalata. Ora scegli il formato', true);
  });

  /* ───────── Schede ───────── */
  const tabs = $$('[data-tab]');
  $('[data-tabs]').setAttribute('role', 'tablist');
  tabs.forEach(a => {
    a.setAttribute('role', 'tab');
    a.setAttribute('aria-controls', 'panel-' + a.dataset.tab);
  });
  $$('[data-panel]').forEach(p => {
    p.setAttribute('role', 'tabpanel');
    p.setAttribute('aria-labelledby', 'tab-' + p.dataset.panel);
    p.setAttribute('tabindex', '-1');
  });

  function setTab(name, scroll = true) {
    if (!tabs.some(t => t.dataset.tab === name)) name = 'componi';
    tab = name;
    tabs.forEach(a => {
      const on = a.dataset.tab === name;
      a.setAttribute('aria-selected', on);
      a.tabIndex = on ? 0 : -1;
    });
    $$('[data-panel]').forEach(p => { p.hidden = p.dataset.panel !== name; });
    document.body.classList.toggle('is-composing', name === 'componi');
    history.replaceState(null, '', name === 'componi' ? location.pathname + location.search : '#panel-' + name);
    const nav = $('.tabs');
    if (scroll && window.scrollY > nav.offsetTop) window.scrollTo({ top: nav.offsetTop, behavior: 'instant' });
    if (name === 'componi') renderRail();
    spin();
  }
  $('[data-tabs]').addEventListener('click', e => {
    const a = e.target.closest('[data-tab]');
    if (!a) return;
    e.preventDefault();
    setTab(a.dataset.tab);
  });
  $('[data-tabs]').addEventListener('keydown', e => {
    const i = tabs.indexOf(document.activeElement);
    if (i < 0) return;
    let j = null;
    if (e.key === 'ArrowRight') j = (i + 1) % tabs.length;
    if (e.key === 'ArrowLeft') j = (i - 1 + tabs.length) % tabs.length;
    if (e.key === 'Home') j = 0;
    if (e.key === 'End') j = tabs.length - 1;
    if (e.key === ' ') j = i;
    if (j === null) return;
    e.preventDefault();
    setTab(tabs[j].dataset.tab);
    tabs[j].focus();
  });

  /* ───────── Avvio ───────── */
  $('[data-monday]').hidden = new Date().getDay() !== 1;
  fillDays();
  place();
  setTab(location.hash.replace('#panel-', ''), false);
  // scarta le voci salvate che non esistono più nel menu
  ['protein', 'green', 'sauce', 'topping', 'extra'].forEach(g => Object.keys(draft[g]).forEach(n => { if (!itemOf(g, n)) delete draft[g][n]; }));
  renderStep();
})();
