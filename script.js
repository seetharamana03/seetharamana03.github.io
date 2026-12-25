document.addEventListener('DOMContentLoaded', () => {
  const nav = document.querySelector('.nav-links');
  const menu = document.querySelector('.menu');
  menu.addEventListener('click', () => { const open = menu.getAttribute('aria-expanded') === 'true'; menu.setAttribute('aria-expanded', String(!open)); nav.classList.toggle('open', !open); });
  nav.querySelectorAll('a').forEach(a => a.addEventListener('click', () => { menu.setAttribute('aria-expanded','false'); nav.classList.remove('open'); }));
  const list = document.getElementById('project-list');
  projects.forEach(p => {
    const card = document.createElement('article'); card.className = 'project'; card.dataset.category = p.category;
    card.innerHTML = `<div class="project-media ${p.category}"></div><div class="project-body"><p class="role-type">${p.label}</p><h3>${p.title}</h3><p>${p.preview || p.summary}</p>${p.detail ? `<details><summary>More details</summary><p>${p.preview ? p.summary + ' ' : ''}${p.detail}</p></details>` : ''}<ul class="tags" aria-label="Technologies">${p.tags.map(t => `<li>${t}</li>`).join('')}</ul>${p.link ? `<a class="text-link" href="${p.link}">${p.linkLabel}</a>` : ''}</div>`;
    const container = card.querySelector('.project-media');
    if (p.inProgress) {
      container.classList.add('coming-soon');
      container.innerHTML = '<span>Coming soon</span>';
    } else if (p.youtube?.length) {
      container.classList.add('youtube-media');
      const controls = document.createElement('div');
      controls.className = 'video-selector';
      controls.setAttribute('role', 'group');
      controls.setAttribute('aria-label', 'Select a demonstration video');
      const frame = document.createElement('iframe');
      frame.loading = 'lazy';
      frame.allow = 'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share';
      frame.allowFullscreen = true;
      frame.referrerPolicy = 'strict-origin-when-cross-origin';
      const link = document.createElement('a');
      link.target = '_blank';
      link.rel = 'noopener noreferrer';
      const selectVideo = index => {
        const id = p.youtube[index];
        frame.src = `https://www.youtube-nocookie.com/embed/${id}?playsinline=1`;
        frame.title = `${p.title} demonstration ${index + 1}`;
        link.href = `https://www.youtube.com/shorts/${id}`;
        link.textContent = `Watch video ${index + 1} on YouTube`;
        controls.querySelectorAll('button').forEach((button, i) => {
          button.setAttribute('aria-pressed', String(i === index));
        });
      };
      p.youtube.forEach((id, index) => {
        const button = document.createElement('button');
        button.type = 'button';
        button.textContent = `Video ${index + 1}`;
        button.addEventListener('click', () => selectVideo(index));
        controls.append(button);
      });
      const reel = document.createElement('div');
      reel.className = 'reel-frame';
      reel.append(frame);
      container.append(controls, reel, link);
      selectVideo(0);
    } else if (p.available) {
      const isVideo = /\.(mp4|webm)$/i.test(p.media);
      const el = document.createElement(isVideo ? 'video' : 'img');
      el.src = 'assets/' + p.media;
      if (isVideo) {
        container.classList.add('has-video');
        if (p.portrait) container.classList.add('portrait-video');
        el.controls = true;
        el.playsInline = true;
        el.preload = 'metadata';
        el.poster = 'assets/' + p.media.replace(/\.(mp4|webm)$/i, '.jpg');
        el.setAttribute('aria-label', `${p.title} demonstration`);
      } else {
        el.alt = p.title;
        el.loading = 'lazy';
      }
      container.append(el);
    } else {
      container.remove();
    }
    list.append(card);
  });
  document.querySelectorAll('.filter').forEach(button => button.addEventListener('click', () => {
    document.querySelectorAll('.filter').forEach(b => { b.classList.toggle('active', b === button); b.setAttribute('aria-pressed', String(b === button)); });
    list.querySelectorAll('.project').forEach(card => { card.hidden = button.dataset.filter !== 'all' && button.dataset.filter !== card.dataset.category; });
  }));
});
