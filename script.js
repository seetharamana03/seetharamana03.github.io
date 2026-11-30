document.addEventListener('DOMContentLoaded', () => {
  const nav = document.querySelector('.nav-links');
  const menu = document.querySelector('.menu');
  menu.addEventListener('click', () => { const open = menu.getAttribute('aria-expanded') === 'true'; menu.setAttribute('aria-expanded', String(!open)); nav.classList.toggle('open', !open); });
  nav.querySelectorAll('a').forEach(a => a.addEventListener('click', () => { menu.setAttribute('aria-expanded','false'); nav.classList.remove('open'); }));
  const list = document.getElementById('project-list');
  const icon = '<svg viewBox="0 0 100 70" fill="none" aria-hidden="true"><rect x="2" y="2" width="96" height="66" rx="4"/><path d="M2 49l25-23 20 18 16-14 35 27"/><circle cx="72" cy="18" r="5"/></svg>';
  projects.forEach((p, i) => {
    const card = document.createElement('article'); card.className = 'project'; card.dataset.category = p.category;
    card.innerHTML = `<div class="project-media ${p.category}"><div class="media-fallback">${icon}<span>PROJECT MEDIA</span><small>assets/${p.media}</small></div></div><div class="project-body"><p class="role-type">${p.label}</p><h3>${p.title}</h3><p>${p.summary}</p><details><summary>More details</summary><p>${p.detail}</p></details><ul class="tags" aria-label="Technologies">${p.tags.map(t => `<li>${t}</li>`).join('')}</ul>${p.link ? `<a class="text-link" href="${p.link}">${p.linkLabel}</a>` : ''}</div>`;
    const container = card.querySelector('.project-media');
    // To enable media, place the matching file in assets/ and set available: true in projects.js.
    if (p.available) { const el = document.createElement(p.media.endsWith('.mp4') ? 'video' : 'img'); el.src = 'assets/' + p.media; if (el.tagName === 'VIDEO') { el.controls = true; el.preload = 'metadata'; el.setAttribute('aria-label',p.title+' demonstration'); } else { el.alt = p.title; el.loading='lazy'; } container.replaceChildren(el); }
    list.append(card);
  });
  document.querySelectorAll('.filter').forEach(button => button.addEventListener('click', () => {
    document.querySelectorAll('.filter').forEach(b => { b.classList.toggle('active', b === button); b.setAttribute('aria-pressed', String(b === button)); });
    list.querySelectorAll('.project').forEach(card => { card.hidden = button.dataset.filter !== 'all' && button.dataset.filter !== card.dataset.category; });
  }));
});
