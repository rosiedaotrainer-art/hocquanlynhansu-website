/* Học Quản Lý Nhân Sự: bộ lọc khóa học theo vai trò (HR · HRM · HRD · Quản lý) */
{
  const box = document.querySelector('[data-filter]');
  const list = document.querySelector('[data-list]');
  if (box && list) {
    const apply = f => {
      for (const b of box.querySelectorAll('button')) b.setAttribute('aria-pressed', b.dataset.f === f ? 'true' : 'false');
      for (const c of list.querySelectorAll('.course')) c.hidden = !(f === 'all' || (c.dataset.roles || '').split(' ').includes(f));
    };
    box.addEventListener('click', e => {
      const b = e.target.closest('button[data-f]'); if (!b) return;
      apply(b.dataset.f);
      try { history.replaceState(null, '', b.dataset.f === 'all' ? location.pathname : '#' + b.dataset.f); } catch (err) {}
    });
    const h = location.hash.slice(1);
    if (box.querySelector(`button[data-f="${h}"]`)) apply(h);
  }
  /* đo lượt tải ebook */
  document.addEventListener('click', e => {
    const a = e.target.closest('a[data-ebook]'); if (!a) return;
    try { if (window.gtag) window.gtag('event', 'ebook_download', { title: a.dataset.ebook }); } catch (err) {}
    try { if (window.fbq) window.fbq('track', 'Lead', { content_name: a.dataset.ebook }); } catch (err) {}
  });
}
/* Video YouTube: bấm mới tải trình phát (nhẹ trang, không đặt cookie YouTube trước khi xem) */
document.addEventListener('click', e => {
  const b = e.target.closest('button.yt[data-id]'); if (!b || b.classList.contains('on')) return;
  const f = document.createElement('iframe');
  f.src = 'https://www.youtube-nocookie.com/embed/' + encodeURIComponent(b.dataset.id) + '?autoplay=1&rel=0';
  f.title = b.getAttribute('aria-label') || 'Video';
  f.allow = 'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture';
  f.allowFullscreen = true;
  const d = document.createElement('div'); d.className = 'yt on'; d.appendChild(f); b.replaceWith(d);
  try { if (window.gtag) window.gtag('event', 'video_play', { video_id: b.dataset.id }); } catch (err) {}
});
