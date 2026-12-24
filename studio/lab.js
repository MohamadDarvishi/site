window.initFontLab = () => {
  const editor = document.querySelector('#lab-editor');
  if (!editor) return;
  const get = id => document.getElementById(id);
  const samples = JSON.parse(get('lab-data').textContent);
  const featureInputs = [...document.querySelectorAll('[data-lab-feature]')];
  const defaults = featureInputs.map(el => el.checked);
  const style = get('lab-style');
  const initialStyle = style?.value;
  const originalFamily = editor.style.fontFamily;
  function update() {
    editor.style.fontSize = Math.max(6, Math.min(200, Number(get('lab-size').value) || 24)) + 'px';
    editor.style.lineHeight = Math.max(1, Math.min(3, Number(get('lab-line').value) || 1.5));
    editor.style.textAlign = get('lab-align').value;
    const negative = get('lab-negative')?.checked;
    const outline = get('lab-outline')?.checked;
    editor.style.backgroundColor = negative ? '#111' : '';
    editor.style.color = negative ? '#fff' : '';
    editor.style.webkitTextStroke = outline ? '1px ' + (negative ? '#fff' : 'currentColor') : '';
    editor.style.webkitTextFillColor = outline ? 'transparent' : '';
    if (get('lab-weight')) editor.style.fontWeight = Math.max(100, Math.min(1000, Number(get('lab-weight').value) || 400));
    if (style) {
      if (['normal','pixel'].includes(style.value)) {
        editor.style.fontFamily = style.value === 'pixel' ? '"face-Sorena-pixel", sans-serif' : originalFamily;
      } else {
        editor.style.fontVariationSettings = '"DSTY" ' + style.value;
      }
    }
    editor.style.fontKerning = get('lab-kern')?.checked === false ? 'none' : 'normal';
    editor.style.fontFeatureSettings = featureInputs.map(el => '"' + el.dataset.labFeature + '" ' + Number(el.checked)).join(', ');
  }
  for (const [number, range] of [['lab-size','lab-size-range'],['lab-line','lab-line-range']]) {
    get(number).addEventListener('input', () => {get(range).value = get(number).value; update();});
    get(range).addEventListener('input', () => {get(number).value = get(range).value; update();});
  }
  if (get('lab-weight-range')) {
    get('lab-weight').addEventListener('input', () => {get('lab-weight-range').value = get('lab-weight').value;});
    get('lab-weight-range').addEventListener('input', () => {get('lab-weight').value = get('lab-weight-range').value; update();});
  }
  [style, get('lab-weight'), get('lab-align'), get('lab-negative'), get('lab-outline'), ...featureInputs].filter(Boolean).forEach(el => el.addEventListener('input', update));
  get('lab-preset').addEventListener('change', () => {editor.value = samples[Number(get('lab-preset').value)];});
  get('lab-reset').addEventListener('click', () => {
    get('lab-size').value = get('lab-size-range').value = '24';
    get('lab-line').value = get('lab-line-range').value = '1.5';
    if (get('lab-weight')) get('lab-weight').value = '400';
    if (get('lab-weight-range')) get('lab-weight-range').value = '400';
    if (style) style.value = initialStyle;
    get('lab-align').selectedIndex = 0;
    get('lab-preset').selectedIndex = 0;
    editor.value = samples[0];
    featureInputs.forEach((el, i) => {el.checked = defaults[i];});
    for (const id of ['lab-negative','lab-outline']) if (get(id)) get(id).checked = false;
    update();
  });
  editor.value = samples[0];
  update();
};
window.initFontLab();
