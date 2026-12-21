(() => {
  const toggle = document.querySelector('[data-menu-toggle]');
  const nav = document.querySelector('[data-site-nav]');
  if (toggle && nav) {
    const close = () => { nav.classList.remove('open'); toggle.setAttribute('aria-expanded','false'); };
    toggle.addEventListener('click', (e) => { e.stopPropagation(); const open = nav.classList.toggle('open'); toggle.setAttribute('aria-expanded',String(open)); });
    nav.addEventListener('click', e => { if (e.target.closest('a')) close(); });
    document.addEventListener('click', e => { if (!nav.contains(e.target) && e.target !== toggle) close(); });
    document.addEventListener('keydown', e => { if (e.key === 'Escape') close(); });
  }
  document.querySelectorAll('img[data-fallback]').forEach(img => {
    img.addEventListener('error', () => {
      const fallback = img.dataset.fallback;
      if (fallback && img.src !== new URL(fallback, location.origin).href) img.src = fallback;
      else img.style.display = 'none';
    }, { once:false });
  });
})();

// Winter decoration is shared by the public pages; the hero photo stays editable.
(() => {
  const month = new Date().getMonth();
  const isWinter = month === 11 || month === 0 || month === 1;
  if (!isWinter || /^\/(?:admin|backend)(?:\/|$)/.test(location.pathname)) return;

  document.documentElement.dataset.season = 'winter';

  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const smallScreen = window.matchMedia('(max-width: 759px)');
  const preferenceKey = 'thursky:snowfall';
  let savedPreference = null;
  try { savedPreference = localStorage.getItem(preferenceKey); } catch { /* Storage is optional. */ }
  let enabled = savedPreference === 'on' ||
    (savedPreference !== 'off' && !navigator.connection?.saveData);
  let snowfall = null;

  const control = document.createElement('button');
  control.className = 'winter-toggle';
  control.type = 'button';
  control.setAttribute('aria-label', 'Schneefall');
  const icon = document.createElement('span');
  icon.setAttribute('aria-hidden', 'true');
  icon.textContent = '❄';
  const label = document.createElement('span');
  control.append(icon, label);
  const menuButton = document.querySelector('[data-menu-toggle]');
  if (menuButton) {
    const actions = document.createElement('div');
    actions.className = 'header-actions';
    menuButton.before(actions);
    actions.append(control, menuButton);
  } else {
    document.body.append(control);
  }

  function createSnowfall() {
    const layer = document.createElement('div');
    layer.className = 'winter-snowfall';
    layer.setAttribute('aria-hidden', 'true');
    layer.inert = true;
    const count = smallScreen.matches ? 32 : 72;
    const flakes = document.createDocumentFragment();
    for (let index = 0; index < count; index += 1) {
      const flake = document.createElement('span');
      const crystal = index % 3 === 0;
      const close = index % 5 === 0;
      const duration = (close ? 10 : 16) + Math.random() * 12;
      flake.className = close ? 'winter-snowflake winter-snowflake-close' : 'winter-snowflake';
      flake.textContent = crystal ? '❄' : '•';
      flake.style.left = `${(index + Math.random()) * 100 / count}%`;
      flake.style.fontSize = `${crystal ? 14 + Math.random() * 10 : 6 + Math.random() * 10}px`;
      flake.style.setProperty('--snow-duration', `${duration}s`);
      flake.style.setProperty('--snow-delay', `${-Math.random() * duration}s`);
      flake.style.setProperty('--snow-drift', `${Math.random() * 140 - 70}px`);
      flake.style.setProperty('--snow-turn', `${Math.random() * 180 - 90}deg`);
      flake.style.setProperty('--snow-opacity', String(0.48 + Math.random() * 0.45));
      flakes.append(flake);
    }
    layer.append(flakes);
    document.body.append(layer);
    return layer;
  }

  function updateSnowfall() {
    const active = enabled && !reducedMotion.matches;
    control.hidden = reducedMotion.matches;
    control.setAttribute('aria-pressed', String(active));
    control.title = active ? 'Schneefall ausschalten' : 'Schneefall einschalten';
    label.textContent = active ? 'Schnee an' : 'Schnee aus';
    if (active && !snowfall) snowfall = createSnowfall();
    if (!active && snowfall) {
      snowfall.remove();
      snowfall = null;
    }
    if (snowfall) snowfall.dataset.paused = String(document.hidden);
  }

  control.addEventListener('click', () => {
    enabled = !enabled;
    try { localStorage.setItem(preferenceKey, enabled ? 'on' : 'off'); } catch { /* Keep working without storage. */ }
    updateSnowfall();
  });
  reducedMotion.addEventListener('change', updateSnowfall);
  smallScreen.addEventListener('change', () => {
    if (snowfall) snowfall.remove();
    snowfall = null;
    updateSnowfall();
  });
  document.addEventListener('visibilitychange', updateSnowfall);
  updateSnowfall();
})();

