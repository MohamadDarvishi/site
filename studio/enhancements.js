(() => {
  const normalize = value => value.toLocaleLowerCase().normalize('NFKD')
    .replace(/[\u064b-\u065f\u0670\u0640]/g, '').replace(/ي/g, 'ی').replace(/ك/g, 'ک')
    .replace(/[\u200c\u200d]/g, ' ').trim();
  const search = document.querySelector('#faq-search');
  if (search) {
    const items = [...document.querySelectorAll('[data-faq]')];
    const filter = () => {
      const terms = normalize(search.value).split(/\s+/).filter(Boolean);
      let found = 0;
      items.forEach(item => {
        const match = terms.every(term => normalize(item.textContent).includes(term));
        item.hidden = !match;
        if (match) found++;
      });
      document.querySelectorAll('[data-category]').forEach(section => {
        section.hidden = !section.querySelector('[data-faq]:not([hidden])');
      });
      document.querySelector('#popular-faq').hidden = terms.length > 0;
      document.querySelector('#all-faq').hidden = !items.some(item => !item.hidden && item.closest('#all-faq'));
      document.querySelector('#faq-empty').hidden = found > 0;
    };
    search.addEventListener('input', filter);
    filter();
  }
  let labControlsController;
  window.initLabControls = () => {
  labControlsController?.abort();
  labControlsController = new AbortController();
  const helps = [...document.querySelectorAll('.feature-help')];
  helps.forEach(help => {
    const summary = help.querySelector('summary');
    let pinned = false;
    help.addEventListener('pointerenter', event => { if (event.pointerType === 'mouse') help.open = true; });
    help.addEventListener('pointerleave', () => { if (!pinned) help.open = false; });
    summary.addEventListener('click', event => {
      event.preventDefault();
      pinned = !pinned;
      help.open = pinned;
    });
    document.addEventListener('click', event => {
      if (!help.contains(event.target)) { pinned = false; help.open = false; }
    }, {signal:labControlsController.signal});
    help.addEventListener('keydown', event => {
      if (event.key === 'Escape') { pinned = false; help.open = false; summary.focus(); }
    });
  });
  const number = document.querySelector('#lab-weight');
  const range = document.querySelector('#lab-weight-range');
  if (number && range) {
    range.addEventListener('input', () => { number.value = range.value; number.dispatchEvent(new Event('input')); });
    number.addEventListener('input', () => { range.value = number.value; });
    document.querySelector('#lab-reset').addEventListener('click', () => { range.value = number.value; });
  }
  const align = document.querySelector('#lab-align');
  if (align) {
    const label = align.closest('label');
    const group = document.createElement('div');
    group.className = 'align-buttons';
    group.setAttribute('role', 'group');
    group.setAttribute('aria-label', label.firstChild.textContent.trim());
    const lengths = {
      left: [[3,21],[3,15],[3,21],[3,15]],
      center: [[3,21],[6,18],[3,21],[6,18]],
      right: [[3,21],[9,21],[3,21],[9,21]],
      justify: [[3,21],[3,21],[3,21],[3,21]]
    };
    const buttons = [];
    for (const value of ['left','center','right','justify']) {
      const option = [...align.options].find(o => o.value === value);
      if (!option) continue;
      const button = document.createElement('button');
      button.type = 'button'; button.title = option.textContent;
      button.setAttribute('aria-label', option.textContent);
      button.innerHTML = '<svg viewBox="0 0 24 24" fill="none" aria-hidden="true">' +
        lengths[value].map(([a,b],i) => '<path d="M'+a+' '+(5+i*4.5)+'H'+b+'"/>').join('') + '</svg>';
      button.addEventListener('click', () => {
        align.value = value;
        align.dispatchEvent(new Event('input'));
        sync();
      });
      buttons.push([button,value]); group.append(button);
    }
    function sync() { buttons.forEach(([button,value]) => button.setAttribute('aria-pressed', String(align.value === value))); }
    label.hidden = true;
    label.after(group);
    document.querySelector('#lab-reset').addEventListener('click', sync);
    sync();
  }
  };
  window.initLabControls();
  document.querySelectorAll('[data-copy]').forEach(button => {
    const label = button.textContent;
    button.addEventListener('click', async () => {
      try {
        await navigator.clipboard.writeText(button.dataset.copy);
      } catch {
        const field = document.createElement('textarea');
        field.value = button.dataset.copy;
        field.style.position = 'fixed'; field.style.opacity = '0';
        document.body.append(field); field.select();
        const ok = document.execCommand('copy'); field.remove();
        if (!ok) return;
      }
      button.textContent = button.dataset.done;
      setTimeout(() => { button.textContent = label; }, 1800);
    });
  });
})();
