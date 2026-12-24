(() => {
  const picker = document.querySelector('#font-picker');
  const host = document.querySelector('#lab-host');
  if (!picker || !host) return;
  const fonts = ['Arad','Ario','Sorena','Unixel'];
  const requested = new URL(location.href).searchParams.get('font');
  picker.value = fonts.includes(requested) ? requested : 'Arad';
  function syncLanguages() {
    document.querySelectorAll('.language a').forEach(link => {
      const url = new URL(link.href, location.href);
      url.searchParams.set('font', picker.value);
      link.href = url.href;
    });
  }
  function show(preserve) {
    const text = preserve ? host.querySelector('#lab-editor')?.value : null;
    const template = document.getElementById('template-' + picker.value);
    host.replaceChildren(template.content.cloneNode(true));
    window.initFontLab?.();
    window.initLabControls?.();
    if (text !== null && text !== undefined) host.querySelector('#lab-editor').value = text;
    if (preserve) {
      const url = new URL(location.href);
      url.searchParams.set('font', picker.value);
      history.replaceState(null, '', url);
    }
    syncLanguages();
  }
  show(false);
  picker.addEventListener('change', () => show(true));
})();
