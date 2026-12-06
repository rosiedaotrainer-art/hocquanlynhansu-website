/* ============================================================
   CẤU HÌNH – chỉ cần sửa ở đây khi đưa website lên mạng
   ============================================================ */
window.BT_CONFIG = Object.assign({
  email: 'rosie@buildtalentsvn.com',
  // Địa chỉ nhận form (Formspree, Getform, Google Apps Script…). Để trống: form mở email soạn sẵn.
  formEndpoint: 'https://formsubmit.co/ajax/rosie@buildtalentsvn.com',
  // Mã Google tag (dạng 'G-XXXX' hoặc 'GTM-XXXX') cho hocquanlynhansu.com. Để trống: chưa đo Google Analytics.
  ga4: 'GTM-N3FCGMKQ',
  // Mã Meta (Facebook) Pixel – dùng chung pixel "Build Talents Website" để chạy quảng cáo chiêu sinh. Để trống: không bật.
  metaPixel: '2418316391776255'
}, window.BT_CONFIG || {});

{
  const C = window.BT_CONFIG;
  const EN = document.documentElement.lang === 'en';
  const t = (vi, en) => EN ? en : vi;
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const store = {
    get(k) { try { return localStorage.getItem(k); } catch (e) { return null; } },
    set(k, v) { try { localStorage.setItem(k, v); } catch (e) { /* bỏ qua */ } },
    sget(k) { try { return sessionStorage.getItem(k); } catch (e) { return null; } },
    sset(k, v) { try { sessionStorage.setItem(k, v); } catch (e) { /* bỏ qua */ } }
  };

  /* ---------- Đo lường ---------- */
  const track = (name, params = {}) => {
    try { if (window.gtag) window.gtag('event', name, params); } catch (e) {}
    try { if (window.fbq) window.fbq('trackCustom', name, params); } catch (e) {}
  };
  const loadAnalytics = () => {
    if (C.ga4) {
      const s = document.createElement('script'); s.async = true;
      const isGtm = C.ga4.startsWith('GTM-');
      s.src = 'https://www.googletagmanager.com/' + (isGtm ? 'gtm.js' : 'gtag/js') + '?id=' + encodeURIComponent(C.ga4);
      document.head.appendChild(s);
      window.dataLayer = window.dataLayer || [];
      window.gtag = function () { window.dataLayer.push(arguments); };
      if (isGtm) window.dataLayer.push({ 'gtm.start': Date.now(), event: 'gtm.js' });
      window.gtag('js', new Date()); if (!isGtm) window.gtag('config', C.ga4);
    }
    if (C.metaPixel) {
      /* eslint-disable */
      !function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,document,'script','https://connect.facebook.net/en_US/fbevents.js');
      /* eslint-enable */
      window.fbq('init', C.metaPixel); window.fbq('track', 'PageView');
    }
  };
  if (C.ga4 || C.metaPixel) {
    const choice = store.get('bt_cookie');
    if (choice === 'yes') loadAnalytics();
    else if (!choice) {
      const box = document.createElement('div');
      box.className = 'cookie show'; box.setAttribute('role', 'dialog'); box.setAttribute('aria-label', 'Cookie');
      box.innerHTML = t('<p>Chúng tôi dùng cookie để đo lường và cải thiện trải nghiệm. Xem <a href="chinh-sach-bao-mat.html">Chính sách bảo mật</a>.</p><div class="btns"><button class="btn btn-wine" data-c="yes">Đồng ý</button><button class="btn btn-line" data-c="no">Chỉ cookie cần thiết</button></div>', '<p>We use cookies to measure and improve your experience. See our <a href="chinh-sach-bao-mat.html">Privacy Policy</a>.</p><div class="btns"><button class="btn btn-wine" data-c="yes">Accept</button><button class="btn btn-line" data-c="no">Essential only</button></div>');
      document.body.appendChild(box);
      box.addEventListener('click', e => {
        const b = e.target.closest('[data-c]'); if (!b) return;
        store.set('bt_cookie', b.dataset.c); box.remove();
        if (b.dataset.c === 'yes') loadAnalytics();
      });
    }
  }

  /* ---------- Nguồn truy cập (UTM) gắn kèm form ---------- */
  const qs = new URLSearchParams(location.search);
  const utm = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_content'].map(k => qs.get(k) ? `${k}=${qs.get(k)}` : '').filter(Boolean).join('&');
  if (utm) store.sset('bt_utm', utm);
  if (!store.sget('bt_ref') && document.referrer && !document.referrer.includes(location.host)) store.sset('bt_ref', document.referrer);

  /* ---------- Menu ---------- */
  const btn = $('.menu-btn'), nav = $('#nav');
  if (btn && nav) {
    btn.addEventListener('click', () => {
      const open = nav.classList.toggle('open');
      btn.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
  }
  for (const dd of $$('.dd')) {
    const b = $('button', dd);
    b?.addEventListener('click', () => {
      const o = dd.classList.toggle('open'); b.setAttribute('aria-expanded', o ? 'true' : 'false');
    });
    dd.addEventListener('keydown', e => { if (e.key === 'Escape') { dd.classList.remove('open'); b?.focus(); } });
  }
  document.addEventListener('click', e => { for (const dd of $$('.dd.open')) if (!dd.contains(e.target)) dd.classList.remove('open'); });

  /* ---------- Sự kiện gọi / Zalo / email ---------- */
  document.addEventListener('click', e => {
    const a = e.target.closest('a'); if (!a) return;
    const h = a.getAttribute('href') || '';
    if (h.startsWith('tel:')) track('click_call');
    else if (h.includes('zalo.me')) track('click_zalo');
    else if (h.startsWith('mailto:')) track('click_email');
  });

  /* ---------- Thư viện ảnh ---------- */
  for (const wrap of $$('[data-gallery]')) {
    const track_ = $('.gallery', wrap);
    const step = dir => {
      const fig = $('figure', track_);
      track_.scrollBy({ left: dir * (fig ? fig.getBoundingClientRect().width + 14 : 300), behavior: 'smooth' });
    };
    $('[data-prev]', wrap)?.addEventListener('click', () => step(-1));
    $('[data-next]', wrap)?.addEventListener('click', () => step(1));
    track_.addEventListener('keydown', e => {
      if (e.key === 'ArrowRight') { e.preventDefault(); step(1); }
      if (e.key === 'ArrowLeft') { e.preventDefault(); step(-1); }
    });
  }

  /* ---------- Dải logo chạy ---------- */
  for (const t of $$('.marquee .track')) t.innerHTML += t.innerHTML.replace(/<img /g, '<img aria-hidden="true" alt="" ');

  /* ---------- Đếm số khi xuất hiện ---------- */
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const counters = $$('[data-count]');
  if (counters.length && 'IntersectionObserver' in window && !reduce) {
    const io = new IntersectionObserver(entries => {
      for (const en of entries) {
        if (!en.isIntersecting) continue;
        const el = en.target, end = parseFloat(el.dataset.count), dec = (el.dataset.count.split('.')[1] || '').length;
        const pre = el.dataset.pre || '', suf = el.dataset.suf || '';
        const t0 = performance.now();
        const tick = t => {
          const p = Math.min(1, (t - t0) / 1200), v = end * (1 - Math.pow(1 - p, 3));
          el.textContent = pre + v.toFixed(dec).replace('.', EN ? '.' : ',') + suf;
          if (p < 1) requestAnimationFrame(tick);
        };
        requestAnimationFrame(tick); io.unobserve(el);
      }
    }, { threshold: .4 });
    for (const c of counters) io.observe(c);
  }

  /* ---------- Tab loại yêu cầu (trang liên hệ) ---------- */
  const tabs = $('[data-tabs]');
  if (tabs) {
    const sel = $('#f-type');
    const setType = v => {
      for (const b of $$('button', tabs)) b.setAttribute('aria-pressed', b.dataset.v === v ? 'true' : 'false');
      if (sel) sel.value = v;
      for (const el of $$('[data-for]')) el.hidden = !el.dataset.for.split('|').includes(v);
    };
    tabs.addEventListener('click', e => { const b = e.target.closest('button'); if (b) setType(b.dataset.v); });
    const map = { 'yeu-cau': 'Doanh nghiệp cần tuyển dụng', 'tuyen-dung': 'Doanh nghiệp cần tuyển dụng', 'dao-tao': 'Đào tạo', 'tu-van': 'Tư vấn nhân sự', 'ung-vien': 'Ứng viên', 'ho-so': 'Nhận hồ sơ năng lực' };
    setType(map[location.hash.slice(1)] || $('button', tabs).dataset.v);
    const pre = store.sget('bt_quiz');
    const msg = $('#f-msg');
    if (pre && msg && location.hash === '#tu-van' && !msg.value) msg.value = pre;
  }

  /* ---------- Gửi form ---------- */
  const collect = form => {
    const data = {}, lines = [];
    for (const f of $$('input,select,textarea', form)) {
      if (f.type === 'checkbox' || f.closest('[hidden]') || !f.value.trim()) continue;
      const lab = $(`label[for="${f.id}"]`, form);
      const name = lab ? lab.textContent.replace('*', '').trim() : f.name;
      data[name] = f.value.trim(); lines.push(`${name}: ${f.value.trim()}`);
    }
    data['Trang gửi'] = location.pathname.split('/').pop() || 'index.html';
    if (store.sget('bt_utm')) data['Nguồn chiến dịch'] = store.sget('bt_utm');
    if (store.sget('bt_ref')) data['Đến từ'] = store.sget('bt_ref');
    return { data, body: lines.join('\n') };
  };
  for (const form of $$('form[data-mail]')) {
    const done = form.parentElement.querySelector('.form-done');
    form.addEventListener('submit', async e => {
      e.preventDefault();
      let ok = true;
      for (const f of $$('[required]', form)) {
        if (f.closest('[hidden]')) continue;
        const bad = f.type === 'checkbox' ? !f.checked : (!f.value.trim() || (f.type === 'email' && !/^\S+@\S+\.\S+$/.test(f.value)));
        (f.type === 'checkbox' ? f.closest('.consent') : f).classList.toggle('err', bad);
        if (bad && ok) { f.focus(); ok = false; }
      }
      if (!ok) return;
      const { data, body } = collect(form);
      const who = $('#f-name, #c-name, #g-name', form)?.value.trim();
      const subject = form.dataset.mail + (who ? ' – ' + who : '');
      const href = `mailto:${C.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
      const sendBtn = $('button[type=submit]', form);
      let sent = false;
      if (C.formEndpoint) {
        try {
          sendBtn.disabled = true; sendBtn.textContent = t('Đang gửi…', 'Sending…');
          const r = await fetch(C.formEndpoint, { method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' }, body: JSON.stringify({ _subject: subject, ...data }) });
          sent = r.ok;
        } catch (err) { sent = false; }
        sendBtn.disabled = false; sendBtn.textContent = sendBtn.dataset.label || t('Gửi', 'Send');
      }
      track('generate_lead', { form: form.dataset.mail });
      if (done) {
        $('h3', done).textContent = sent ? (done.dataset.ok || t('Đã gửi thành công. Cảm ơn anh/chị!', 'Sent successfully. Thank you!')) : t('Nội dung đã sẵn sàng để gửi', 'Your message is ready to send');
        $('.done-text', done).hidden = sent;
        $('pre', done).textContent = body;
        $('[data-open]', done).href = href;
        $('.done-actions', done).hidden = sent;
        for (const x of $$('[data-after]', done)) x.hidden = false;
        done.classList.add('show');
        done.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      }
      if (sent) form.reset();
      else { try { window.location.href = href; } catch (err) { /* trình xem chặn mailto */ } }
    });
    done?.querySelector('[data-copy]')?.addEventListener('click', async ev => {
      try { await navigator.clipboard.writeText($('pre', done).textContent); ev.target.textContent = t('Đã sao chép', 'Copied'); }
      catch (err) { ev.target.textContent = t('Hãy bôi đen để sao chép', 'Select the text to copy'); }
    });
  }

  /* ---------- Bản tin ---------- */
  for (const nf of $$('form.news')) {
    nf.addEventListener('submit', async e => {
      e.preventDefault();
      const em = $('input', nf).value.trim();
      if (!/^\S+@\S+\.\S+$/.test(em)) { $('input', nf).focus(); return; }
      let sent = false;
      if (C.formEndpoint) {
        try { const r = await fetch(C.formEndpoint, { method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' }, body: JSON.stringify({ _subject: 'Đăng ký bản tin', Email: em }) }); sent = r.ok; } catch (err) {}
      }
      track('newsletter_signup');
      const ok = nf.nextElementSibling;
      if (sent) { ok.textContent = t('Cảm ơn anh/chị đã đăng ký nhận bản tin.', 'Thank you for subscribing.'); nf.reset(); }
      else { ok.innerHTML = t('Vui lòng gửi email đăng ký tới ', 'To subscribe, please email ') + '<a href="mailto:' + C.email + '?subject=' + encodeURIComponent('Đăng ký nhận bản tin') + '&body=' + encodeURIComponent('Email: ' + em) + '">' + C.email + '</a>.'; }
      ok.classList.add('show');
    });
  }

  /* ---------- Lọc bài viết ---------- */
  const pf = $('[data-filter]');
  if (pf) {
    pf.addEventListener('click', e => {
      const b = e.target.closest('button'); if (!b) return;
      for (const x of $$('button', pf)) x.setAttribute('aria-pressed', x === b ? 'true' : 'false');
      for (const p of $$('[data-cat]')) p.hidden = b.dataset.v !== 'all' && p.dataset.cat !== b.dataset.v;
    });
  }

  /* ---------- Việc làm ---------- */
  const jl = $('#jobs');
  if (jl) {
    const jobs = (window.BT_JOBS || []).filter(j => j && j.title).map(j => EN && j.en ? Object.assign({}, j, j.en) : j);
    const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
    const fSel = $('#j-field'), lSel = $('#j-loc'), q = $('#j-q');
    const uniq = k => [...new Set(jobs.map(j => j[k]).filter(Boolean))];
    if (fSel) for (const v of uniq('field')) fSel.insertAdjacentHTML('beforeend', `<option>${esc(v)}</option>`);
    if (lSel) for (const v of uniq('location')) lSel.insertAdjacentHTML('beforeend', `<option>${esc(v)}</option>`);
    const render = () => {
      const fv = fSel?.value || '', lv = lSel?.value || '', qv = (q?.value || '').toLowerCase();
      const list = jobs.filter(j => (!fv || j.field === fv) && (!lv || j.location === lv) && (!qv || (j.title + ' ' + (j.summary || '')).toLowerCase().includes(qv)));
      if (!jobs.length) { $('#jobs-filter').hidden = true; $('#jobs-empty').hidden = false; jl.innerHTML = ''; return; }
      $('#jobs-empty').hidden = true;
      jl.innerHTML = list.length ? list.map(j => `<article class="job"><div><h3>${esc(j.title)}</h3><div class="chips">${[j.field, j.location, j.level, j.salary].filter(Boolean).map(x => `<span class="chip">${esc(x)}</span>`).join('')}</div>${j.summary ? `<p class="muted" style="margin:10px 0 0;font-size:15px">${esc(j.summary)}</p>` : ''}</div><a class="btn btn-coral" href="ung-vien.html?vi-tri=${encodeURIComponent(j.title)}#gui-ho-so">${t('Ứng tuyển', 'Apply')}</a></article>`).join('')
        : t('<p class="muted">Chưa có vị trí khớp bộ lọc. Hãy thử bỏ bớt điều kiện.</p>', '<p class="muted">No positions match these filters. Try removing a condition.</p>');
    };
    for (const el of [fSel, lSel, q]) el?.addEventListener('input', render);
    render();
  }
  const vt = new URLSearchParams(location.search).get('vi-tri');
  if (vt && $('#c-want')) $('#c-want').value = vt;

  /* ---------- Đánh giá sức khỏe nhân sự ---------- */
  const quiz = $('#quiz');
  if (quiz) {
    const qs_ = $$('.q', quiz), total = qs_.length;
    const prog = $('.qbar .prog i'), cnt = $('#q-count');
    const upd = () => {
      const n = qs_.filter(q => $('input:checked', q)).length;
      prog.style.width = (n / total * 100) + '%'; cnt.textContent = `${n}/${total} ${t('câu', 'answered')}`;
      $('#q-go').disabled = n < total;
    };
    quiz.addEventListener('change', upd); upd();
    $('#q-go').addEventListener('click', () => {
      const areas = $$('.qgroup', quiz).map(g => {
        const vals = $$('input:checked', g).map(i => +i.value);
        const pct = Math.round(vals.reduce((a, b) => a + b, 0) / (vals.length * 3) * 100);
        return { name: g.dataset.area, pct, link: g.dataset.link, rec: g.dataset.rec };
      });
      const overall = Math.round(areas.reduce((a, b) => a + b.pct, 0) / areas.length);
      const level = overall >= 75 ? t('Nền tảng vững, sẵn sàng tăng tốc', 'Solid foundation, ready to accelerate') : overall >= 50 ? t('Đã có nền móng, còn nhiều điểm hở', 'Groundwork in place, with clear gaps') : t('Cần xây lại nền tảng nhân sự', 'The HR foundation needs rebuilding');
      const res = $('#result');
      $('.score-big', res).textContent = overall + '/100';
      $('#r-level').textContent = level;
      $('.rbars', res).innerHTML = areas.map(a => `<div class="rbar${a.pct < 60 ? ' low' : ''}"><div class="lab"><span>${a.name}</span><span>${a.pct}%</span></div><div class="track"><i style="width:${a.pct}%"></i></div></div>`).join('');
      const weak = areas.filter(a => a.pct < 75).sort((a, b) => a.pct - b.pct).slice(0, 2);
      $('.recs', res).innerHTML = (weak.length ? weak : areas.slice(0, 1)).map(a => `<div><b>${a.name}: ${a.pct}%</b><p style="margin:6px 0 8px;color:#f6dcdc;font-size:15px">${a.rec}</p><a href="${a.link}">${t('Xem giải pháp →', 'See solutions →')}</a></div>`).join('');
      const summary = `${t('Kết quả tự đánh giá sức khỏe nhân sự', 'HR Health Check result')}: ${overall}/100 (${level}). ` + areas.map(a => `${a.name} ${a.pct}%`).join('; ') + '.';
      store.sset('bt_quiz', summary);
      res.classList.add('show'); res.scrollIntoView({ behavior: 'smooth', block: 'start' });
      track('quiz_complete', { score: overall });
    });
  }

  for (const y of $$('[data-year]')) y.textContent = new Date().getFullYear();
}


/* ---------- Nút E-learning trên menu chính (06/12/2026) ---------- */
(function () {
  var nav = document.getElementById('nav');
  if (!nav || nav.querySelector('.nav-elearn')) return;
  var a = document.createElement('a');
  a.href = 'https://hoc.hocquanlynhansu.com/';
  a.className = 'nav-elearn';
  a.textContent = 'E-learning';
  a.style.fontWeight = '700';
  a.style.color = '#F47212';
  var cta = nav.querySelector('a.btn');
  nav.insertBefore(a, cta || null);
})();

/* build 06/12/2026 */
/* Giữ menu chính trên một dòng sau khi thêm nút E-learning: thu hẹp khoảng đệm nếu bị xuống dòng (06/12/2026) */
(function () {
  var nav = document.getElementById('nav');
  if (!nav) return;
  function items() { return nav.querySelectorAll(':scope > a:not(.btn), :scope > .dd > a, :scope > .dd > button'); }
  function fit() {
    items().forEach(function (x) { x.style.paddingInline = ''; });
    var cs = getComputedStyle(nav);
    if (cs.display !== 'flex' || cs.flexDirection.indexOf('column') === 0) return;
    var cta = nav.querySelector('a.btn');
    var first = nav.firstElementChild;
    if (!cta || !first) return;
    for (var p = 10; p >= 5; p--) {
      if (Math.abs(cta.getBoundingClientRect().top - first.getBoundingClientRect().top) < 30) return;
      items().forEach(function (x) { x.style.paddingInline = p + 'px'; });
    }
  }
  fit();
  window.addEventListener('resize', fit);
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(fit);
})();
