// 舞台写真ビューア。StagePhotos.mount(置き場所, { title, credit, photos:[{ src, alt }] })
// 公演データの書き方は history-data.js の先頭を参照
const StagePhotos = (() => {
  const calm = matchMedia('(prefers-reduced-motion: reduce)');
  const EASE = 'cubic-bezier(.32,.72,0,1)';
  const icon = d => `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${d}"/></svg>`;
  const make = (tag, cls, attrs = {}) => Object.assign(document.createElement(tag), { className: cls, ...attrs });

  const dlg = make('dialog', 'sp');
  dlg.setAttribute('aria-label', '舞台写真');
  dlg.innerHTML = `
    <div class="sp-bg"></div>
    <div class="sp-track" tabindex="-1"></div>
    <div class="sp-top sp-ui">
      <div class="sp-info glass"><b></b><span aria-live="polite"></span></div>
      <button type="button" class="sp-btn glass sp-close" aria-label="閉じる">${icon('M6 6l12 12M18 6L6 18')}</button>
    </div>
    <button type="button" class="sp-btn sp-nav sp-prev glass sp-ui" aria-label="前の写真">${icon('M15 5l-7 7 7 7')}</button>
    <button type="button" class="sp-btn sp-nav sp-next glass sp-ui" aria-label="次の写真">${icon('M9 5l7 7-7 7')}</button>
    <div class="sp-bar glass sp-ui"><div class="sp-strip"></div></div>`;
  dlg.tabIndex = -1;
  document.body.append(dlg);
  const $ = s => dlg.querySelector(s);
  const bg = $('.sp-bg'), track = $('.sp-track'), strip = $('.sp-strip');

  let set, tiles, cur = -1, busy = false, closeLater = false;

  // 写真とぼかし背景は、表示中と前後1枚だけ用意する
  const load = i => {
    const img = track.children[i]?.firstElementChild;
    if (!img || img.src) return;
    img.alt = set.photos[i].alt;
    img.src = bg.children[i].src = set.photos[i].src;
  };
  // 下のサムネイル列は全部の写真を使うので、開く演出が終わってから読む
  const loadStrip = () => [...strip.children].forEach((b, n) => { b.firstElementChild.src = set.photos[n].src; });

  const show = i => {
    if (i === cur) return;
    cur = i;
    [i, i + 1, i - 1].forEach(load);
    $('.sp-info span').textContent = `${i + 1} / ${set.photos.length}${set.credit ? '　' + set.credit : ''}`;
    $('.sp-prev').disabled = i === 0;
    $('.sp-next').disabled = i === set.photos.length - 1;
    if (document.activeElement?.disabled) dlg.focus();
    [...strip.children].forEach((b, n) => b.setAttribute('aria-current', n === i));
    // 小さいコマ28px + すき間3px
    strip.scrollTo({ left: i * 31 + 14, behavior: calm.matches ? 'auto' : 'smooth' });
    [...bg.children].forEach((b, n) => b.classList.toggle('on', n === i));
  };

  const go = i => {
    if (i < 0 || i >= set.photos.length) return;
    const smooth = Math.abs(i - cur) === 1 && !calm.matches;
    track.scrollTo({ left: i * track.clientWidth, behavior: smooth ? 'smooth' : 'instant' });
  };

  // object-fit: contain で実際に写真が見えている範囲
  const photoRect = img => {
    const r = img.getBoundingClientRect(), k = Math.min(r.width / img.naturalWidth, r.height / img.naturalHeight);
    const w = img.naturalWidth * k, h = img.naturalHeight * k;
    return { left: r.left + (r.width - w) / 2, top: r.top + (r.height - h) / 2, width: w, height: h };
  };
  const frame = (r, radius) => ({ left: r.left + 'px', top: r.top + 'px', width: r.width + 'px', height: r.height + 'px', borderRadius: radius + 'px' });

  // サムネイルと全画面のあいだを、写真1枚が飛ぶ
  const fly = async (src, from, to, ms) => {
    const f = make('img', 'sp-fly', { src, alt: '' });
    dlg.append(f);
    track.style.visibility = 'hidden';
    await f.animate([from, to], { duration: calm.matches ? 1 : ms, easing: EASE, fill: 'both' }).finished;
    track.style.visibility = '';
    return f;
  };

  const open = async (data, tileEls, i) => {
    if (busy || dlg.open) return;
    busy = true; closeLater = false; set = data; tiles = tileEls; cur = -1;
    $('.sp-info b').textContent = data.title;
    const img = () => make('img', '', { alt: '', draggable: false });
    track.replaceChildren(...data.photos.map(() => { const s = make('div', 'sp-slide'); s.append(img()); return s; }));
    bg.replaceChildren(...data.photos.map(img));
    strip.replaceChildren(...data.photos.map((_, n) => {
      const b = make('button', '', { type: 'button', onclick: () => go(n) });
      b.setAttribute('aria-label', `${n + 1}枚目`); b.append(img()); return b;
    }));
    dlg.classList.remove('bare');
    dlg.showModal();
    dlg.focus(); // 写真の一時非表示や無効ボタンでフォーカスを失わないよう、本体に置く
    document.documentElement.style.overflow = 'hidden';
    track.scrollTo({ left: i * track.clientWidth, behavior: 'instant' });
    show(i);
    const slide = track.children[i].firstElementChild;
    // 一覧でまだ読み込み中の写真なら、待たせずに開いて届きしだい表示する
    const ready = tileEls[i].firstElementChild.naturalWidth > 0;
    if (ready) await slide.decode().catch(() => {});
    dlg.classList.add('on');
    if (ready && slide.naturalWidth) {
      const f = await fly(slide.src, frame(tileEls[i].getBoundingClientRect(), 0), frame(photoRect(slide), 0), 480);
      f.remove();
    }
    busy = false;
    loadStrip();
    if (closeLater) close(); // 開く途中で「閉じる」が押されていた
  };

  const close = async () => {
    if (!dlg.open) return;
    if (busy) { closeLater = true; return; }
    busy = true;
    const tile = tiles[Math.min(cur, tiles.length - 1)];
    const slide = track.children[cur].firstElementChild;
    const from = slide.naturalWidth ? photoRect(slide) : null;
    dlg.classList.remove('on', 'drag');
    dlg.style.removeProperty('--fade');
    tile.scrollIntoView({ block: 'nearest', behavior: 'instant' });
    const f = from && await fly(slide.src, frame(from, 0), frame(tile.getBoundingClientRect(), 0), 400);
    // 「+n」に隠れている写真は、最後のタイルへ溶け込ませる
    if (f && cur >= tiles.length && !calm.matches) await f.animate([{ opacity: 1 }, { opacity: 0 }], 160).finished;
    track.style.transform = '';
    dlg.close(); f?.remove();
    document.documentElement.style.overflow = '';
    tile.focus({ preventScroll: true });
    busy = false;
  };

  track.addEventListener('scroll', () => {
    if (dlg.open && set) show(Math.max(0, Math.min(set.photos.length - 1, Math.round(track.scrollLeft / track.clientWidth))));
  }, { passive: true });
  new ResizeObserver(() => { if (dlg.open && cur >= 0) track.scrollTo({ left: cur * track.clientWidth, behavior: 'instant' }); }).observe(dlg);

  $('.sp-close').onclick = close;
  $('.sp-prev').onclick = () => go(cur - 1);
  $('.sp-next').onclick = () => go(cur + 1);
  dlg.addEventListener('cancel', e => { e.preventDefault(); close(); });
  dlg.addEventListener('keydown', e => {
    const d = { ArrowLeft: -1, ArrowRight: 1 }[e.key];
    if (d) { e.preventDefault(); go(cur + d); }
  });

  // 下へ引くと閉じる / 写真をタップで操作部を隠す
  let start = null, dragged = false;
  track.addEventListener('pointerdown', e => {
    dragged = false;
    start = e.isPrimary && e.pointerType !== 'mouse' && !busy && (visualViewport?.scale ?? 1) <= 1.01 ? { x: e.clientX, y: e.clientY } : null;
  });
  track.addEventListener('pointermove', e => {
    if (!start || !e.isPrimary) return;
    const dx = e.clientX - start.x, dy = e.clientY - start.y;
    if (!dragged && (dy < 10 || dy < Math.abs(dx))) return;
    dragged = true;
    const k = Math.min(1, Math.max(0, dy) / innerHeight);
    dlg.classList.add('drag');
    dlg.style.setProperty('--fade', 1 - k * 1.3);
    track.style.transform = `translate(${dx}px,${dy}px) scale(${1 - k * .4})`;
  });
  const end = e => {
    if (!start) return;
    const far = dragged && e.type === 'pointerup' && e.clientY - start.y > 90;
    start = null;
    if (far) return close();
    if (dragged) {
      const from = track.style.transform;
      track.style.transform = '';
      track.animate([{ transform: from }, { transform: 'none' }], { duration: calm.matches ? 1 : 350, easing: EASE });
      dlg.classList.remove('drag');
      dlg.style.removeProperty('--fade');
    }
  };
  track.addEventListener('pointerup', end);
  track.addEventListener('pointercancel', end);
  track.addEventListener('click', () => { if (!dragged) dlg.classList.toggle('bare'); });

  const mount = (el, data) => {
    const n = Math.min(5, data.photos.length), rest = data.photos.length - n;
    const grid = make('div', 'sp-grid');
    grid.dataset.n = n;
    const tileEls = data.photos.slice(0, n).map((p, i) => {
      const b = make('button', 'sp-tile', { type: 'button', onclick: () => open(data, tileEls, i) });
      b.setAttribute('aria-label', `舞台写真 ${i + 1}枚目を開く`);
      b.append(make('img', '', { loading: 'lazy', decoding: 'async', alt: '', src: p.src }));
      if (rest && i === n - 1) b.append(make('span', 'sp-more glass', { textContent: `+${rest}` }));
      return b;
    });
    grid.append(...tileEls);
    el.append(grid);
  };
  return { mount };
})();
