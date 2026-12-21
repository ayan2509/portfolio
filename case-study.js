/* Case-study helpers shared by every page under projects/.
   Diagram labels: SVG text is sized in viewBox units, so a diagram that is
   drawn smaller than its viewBox shrinks its labels with it. This sets
   --svg-k (viewBox units per screen pixel) on each diagram; the label rules
   multiply their --cs-* size by it whenever it is above 1, so a label never
   renders below its role on screen. */

/* The "A" in the header goes back to the page the visitor came from, the
   homepage or All projects, at the spot they left it (both save it as
   lastList). Someone who opened the project directly gets the homepage. */
(() => {
  const logo = document.querySelector('.header .logo');
  if (!logo) return;
  logo.addEventListener('click', (e) => {
    if (e.button || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    try {
      const last = JSON.parse(sessionStorage.getItem('lastList'));
      if (!last || !last.url) return;
      sessionStorage.setItem('skipLoader', 'true');
      sessionStorage.setItem('returnTo', String(last.y));
      e.preventDefault();
      location.href = last.url;
    } catch (err) { /* no storage: the plain link home */ }
  });
})();
(() => {
  const set = (svg) => {
    const vb = svg.viewBox && svg.viewBox.baseVal;
    const r = svg.getBoundingClientRect();
    if (!vb || !vb.width || !r.width) return;
    const k = Math.max(vb.width / r.width, vb.height / r.height);
    svg.style.setProperty('--svg-k', k.toFixed(3));
  };
  const svgs = [...document.querySelectorAll('svg[viewBox]')].filter((s) => s.querySelector('text'));
  if (!svgs.length) return;
  const ro = 'ResizeObserver' in window ? new ResizeObserver((es) => es.forEach((e) => set(e.target))) : null;
  svgs.forEach((s) => { set(s); if (ro) ro.observe(s); });
})();

/* Reveals: each .fv-anim element plays its entrance once when it comes
   into view (.is-in). Without motion, or without an observer, the
   finished state shows straight away. */
(() => {
  const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  document.querySelectorAll('.fv-anim').forEach((el) => {
    if (still || !('IntersectionObserver' in window)) {
      el.classList.remove('fv-anim');
      return;
    }
    new IntersectionObserver((entries, obs) => {
      if (entries.some((e) => e.isIntersecting)) {
        el.classList.add('is-in');
        obs.disconnect();
      }
    }, { threshold: 0.25 }).observe(el);
  });
})();

/* Floating section nav, on every case study: <nav id="prFnav" data-fnav>.
   It shows from the first listed section until the next-project link
   comes into view; the button opens the list, the section under the
   middle of the screen is marked current. A page either writes its
   links or leaves the list empty, and the list is then built from each
   section's band title, so a new section shows up on its own. */
(() => {
  const fnav = document.querySelector('#prFnav[data-fnav]');
  if (!fnav) return;
  const btn   = fnav.querySelector('.pr-fnav-btn');
  const list  = fnav.querySelector('.pr-fnav-list');
  if (!list.querySelector('a')) {
    document.querySelectorAll('.pr-sec[id]').forEach((sec) => {
      const title = sec.querySelector('.pr-band-title');
      if (!title) return;
      const li = document.createElement('li');
      const a  = document.createElement('a');
      a.href = '#' + sec.id;
      a.textContent = title.textContent.trim();
      li.append(a);
      list.append(li);
    });
  }
  const links = Array.from(list.querySelectorAll('a'));
  const first = links.length ? document.querySelector(links[0].getAttribute('href')) : null;
  const next  = document.querySelector('.pr-next');
  if (!first) return;

  const setOpen = (open) => {
    list.hidden = !open;
    btn.setAttribute('aria-expanded', String(open));
  };
  btn.addEventListener('click', () => setOpen(list.hidden));
  links.forEach((a) => a.addEventListener('click', () => setOpen(false)));
  document.addEventListener('click', (e) => { if (!fnav.contains(e.target)) setOpen(false); });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && !list.hidden) { setOpen(false); btn.focus(); } });

  const targets = links.map((a) => document.querySelector(a.getAttribute('href')));
  // Measured only when a section's top crosses the middle of the screen or
  // the next-project link crosses the bottom edge, never on every scroll
  const update = () => {
    const vh = window.innerHeight;
    const on = first.getBoundingClientRect().top < vh * 0.5 && (!next || next.getBoundingClientRect().top > vh - 24);
    fnav.classList.toggle('is-on', on);
    fnav.inert = !on;   // hidden, it takes no focus and no clicks
    if (!on) setOpen(false);
    let cur = null;
    targets.forEach((t, i) => { if (t && t.getBoundingClientRect().top < vh * 0.5) cur = links[i]; });
    links.forEach((a) => a.toggleAttribute('aria-current', a === cur));
    if (cur) cur.setAttribute('aria-current', 'true');
  };
  if ('IntersectionObserver' in window) {
    const half = new IntersectionObserver(update, { rootMargin: '0px 0px -50% 0px' });
    targets.forEach((t) => { if (t) half.observe(t); });
    if (next) new IntersectionObserver(update, { rootMargin: '0px 0px -24px 0px' }).observe(next);
  } else {
    window.addEventListener('scroll', update, { passive: true });
  }
  window.addEventListener('resize', update);
  update();
})();

/* Subsection breadcrumb, on every case study: each subsection is marked
   with data-sub="Name". A section's opening content (all that comes before
   its first separator: an hr.pr-sub-rule, or the top edge of a .pr-sec--top
   block) never shows a breadcrumb, and a name there is ignored. A named subsection after a
   separator line makes the band read SECTION / SUBSECTION once that line
   reaches the band's bottom edge. An IntersectionObserver watches the strip
   from the top of the viewport to that edge, on the separators and the
   subsections, so a jump (a link, a fast scroll) is caught too. */
(() => {
  if (!('IntersectionObserver' in window)) return;
  const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  document.querySelectorAll('.pr-sec').forEach((sec) => {
    const band = sec.querySelector(':scope > .pr-band');
    const title = band && band.querySelector('.pr-band-title');
    if (!title) return;
    const rules = Array.from(sec.querySelectorAll('hr.pr-sub-rule, .pr-sec--top'));
    // each named subsection after a separator line, with that line as its trigger
    const subs = [], triggers = [];
    sec.querySelectorAll('[data-sub]').forEach((s) => {
      // a separator before it, or the .pr-sec--top block that is itself the subsection
      const before = rules.filter((r) => r === s || (r.compareDocumentPosition(s) & Node.DOCUMENT_POSITION_FOLLOWING));
      if (!before.length) return;   // part of the opening content
      subs.push(s);
      triggers.push(before[before.length - 1]);
    });
    if (!subs.length) return;

    const crumb = document.createElement('span');
    crumb.className = 'pr-crumb is-empty';
    crumb.setAttribute('aria-hidden', 'true');
    const sep = document.createElement('span');
    sep.className = 'pr-crumb-sep';
    sep.textContent = '/';
    const sub = document.createElement('span');
    sub.className = 'pr-crumb-sub';
    crumb.append(sep, sub);
    title.after(crumb);

    let cur = null, timer = 0;
    const show = (label) => {
      if (label === cur) return;
      const was = cur;
      cur = label;
      clearTimeout(timer);
      if (!label) { crumb.classList.add('is-empty'); return; }
      if (!was || still) { sub.textContent = label; crumb.classList.remove('is-empty'); sub.classList.remove('is-swapping'); return; }
      sub.classList.add('is-swapping');
      timer = setTimeout(() => { sub.textContent = label; sub.classList.remove('is-swapping'); }, 150);
    };
    const pick = () => {
      const line = band.getBoundingClientRect().bottom + 1;
      let i = -1;
      triggers.forEach((t, j) => { if (t.getBoundingClientRect().top <= line) i = j; });
      show(i < 0 ? '' : subs[i].dataset.sub);
    };

    let io = null;
    const watch = () => {
      if (io) io.disconnect();
      const line = (parseFloat(getComputedStyle(band).top) || 0) + band.offsetHeight;
      io = new IntersectionObserver(pick, {
        rootMargin: `0px 0px -${Math.max(0, window.innerHeight - line - 1)}px 0px`,
      });
      new Set([...triggers, ...subs]).forEach((t) => io.observe(t));
    };
    watch();
    pick();
    window.addEventListener('resize', () => { watch(); pick(); });
  });
})();

/* Lightbox: any .pr-zoom figure (role="button", tabindex="0") opens a
   full-screen view of its image, or of its data-zoom-label while the
   image hasn't loaded. It is a modal dialog: focus goes to the close
   button and stays inside; click anywhere or press Escape to close, and
   focus returns to the figure that opened it. The overlay is built
   here, only on pages that have a zoomable figure; its styles are
   .pr-lightbox in case-study.css. */
(() => {
  const boxes = document.querySelectorAll('.pr-zoom');
  if (!boxes.length) return;
  const lightbox = document.createElement('div');
  lightbox.className = 'pr-lightbox';
  lightbox.id = 'prLightbox';
  lightbox.hidden = true;
  lightbox.setAttribute('role', 'dialog');
  lightbox.setAttribute('aria-modal', 'true');
  lightbox.setAttribute('aria-label', 'Enlarged image');
  lightbox.innerHTML =
    '<button class="pr-lightbox-close" type="button" aria-label="Close"><svg class="px" viewBox="0 0 24 24" fill="currentColor" shape-rendering="crispEdges" aria-hidden="true"><path d="M7 19H5V17H7V19ZM19 19H17V17H19V19ZM9 15V17H7V15H9ZM17 17H15V15H17V17ZM11 15H9V13H11V15ZM15 15H13V13H15V15ZM13 13H11V11H13V13ZM11 11H9V9H11V11ZM15 11H13V9H15V11ZM9 9H7V7H9V9ZM17 9H15V7H17V9ZM7 7H5V5H7V7ZM19 7H17V5H19V7Z"/></svg></button>' +
    '<div class="pr-lightbox-body" id="prLightboxBody"></div>';
  document.body.append(lightbox);
  const body = lightbox.querySelector('.pr-lightbox-body');
  const closeBtn = lightbox.querySelector('.pr-lightbox-close');
  let opener = null;

  const open = (box) => {
    opener = box;
    const img = box.querySelector('img');
    if (img && box.classList.contains('is-loaded')) {
      const big = document.createElement('img');
      big.src = img.currentSrc || img.src;
      big.alt = img.alt;
      body.replaceChildren(big);
    } else {
      const note = document.createElement('div');
      note.className = 'pr-lightbox-note';
      note.textContent = box.dataset.zoomLabel || '';
      body.replaceChildren(note);
    }
    lightbox.setAttribute('aria-label', (img && img.alt) || box.getAttribute('aria-label') || 'Enlarged image');
    lightbox.hidden = false;
    document.body.style.overflow = 'hidden';
    closeBtn.focus();
  };
  const close = () => {
    lightbox.hidden = true;
    body.replaceChildren();
    document.body.style.overflow = '';
    if (opener) opener.focus();
    opener = null;
  };

  boxes.forEach((box) => {
    box.addEventListener('click', () => open(box));
    box.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); open(box); }
    });
  });
  lightbox.addEventListener('click', close);
  document.addEventListener('keydown', (e) => {
    if (lightbox.hidden) return;
    if (e.key === 'Escape') close();
    // the close button is the dialog's only control, so Tab stays on it
    else if (e.key === 'Tab') { e.preventDefault(); closeBtn.focus(); }
  });
})();

/* Photo rows: turn each "Nfr" in --cols into minmax(0, Nfr), so a
   wide image can't push its column past its share and every photo in
   the row ends up exactly the same height. */
document.querySelectorAll('.pr-photo-row').forEach((row) => {
  const cols = row.style.getPropertyValue('--cols');
  if (cols) row.style.setProperty('--cols-safe', cols.replace(/([\d.]+fr)/g, 'minmax(0, $1)'));
});
