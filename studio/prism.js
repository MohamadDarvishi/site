(() => {
  const root = document.documentElement;
  const theme = value => {
    root.dataset.theme = value;
    const button = document.querySelector('.theme-switch');
    if (button) {
      button.textContent = value === 'light' ? '☾' : '☼';
      button.setAttribute('aria-pressed', String(value === 'light'));
    }
  };
  let saved = 'dark';
  try { saved = localStorage.getItem('site-theme') || 'dark'; } catch {}
  theme(saved === 'light' ? 'light' : 'dark');
  const nav = document.querySelector('.site-header .nav');
  if (!nav) return;
  const label = {fa:'تغییر پوسته',en:'Toggle theme',ar:'تبديل المظهر'}[root.lang] || 'Toggle theme';
  const button = document.createElement('button');
  button.type = 'button';
  button.className = 'theme-switch';
  button.setAttribute('aria-label', label);
  nav.append(button);
  theme(root.dataset.theme);
  button.addEventListener('click', () => {
    const value = root.dataset.theme === 'light' ? 'dark' : 'light';
    theme(value);
    try { localStorage.setItem('site-theme', value); } catch {}
  });
  const links = nav.querySelector('.nav-links');
  if (links) {
    const menu = document.createElement('button');
    menu.type = 'button';
    menu.className = 'menu-switch';
    menu.textContent = '☰';
    menu.setAttribute('aria-label', {fa:'منو',en:'Menu',ar:'القائمة'}[root.lang] || 'Menu');
    menu.setAttribute('aria-expanded', 'false');
    nav.append(menu);
    const close = () => { links.classList.remove('expanded'); menu.setAttribute('aria-expanded','false'); };
    menu.addEventListener('click', () => {
      const open = links.classList.toggle('expanded');
      menu.setAttribute('aria-expanded', String(open));
    });
    links.addEventListener('click', event => { if (event.target.closest('a')) close(); });
    document.addEventListener('keydown', event => { if (event.key === 'Escape') close(); });
    document.addEventListener('click', event => { if (!nav.contains(event.target)) close(); });
  }
})();
