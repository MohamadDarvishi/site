(() => {
  const specimen = document.querySelector('[data-specimen]');
  if (specimen) {
    const sample = specimen.querySelector('#sample');
    const preview = specimen.querySelector('#preview');
    const size = specimen.querySelector('#size');
    const weight = specimen.querySelector('#weight');
    const initial = sample.value;
    const dotStyle = specimen.querySelector('#dot-style');
    const features = [...specimen.querySelectorAll('[data-feature]')];
    const initialStyle = dotStyle ? dotStyle.value : '';
    function update() {
      preview.textContent = sample.value || '\u00a0';
      preview.style.fontSize = size.value + 'px';
      specimen.querySelector('#size-value').textContent = size.value;
      if (weight) {
        preview.style.fontWeight = weight.value;
        specimen.querySelector('#weight-value').textContent = weight.value;
      }
      if (dotStyle) preview.style.fontVariationSettings = '"DSTY" ' + dotStyle.value;
      if (features.length) {
        preview.style.fontFeatureSettings = ['"rlig" 1', '"kern" 1', ...features.map(el => '"' + el.dataset.feature + '" ' + (el.checked ? 1 : 0))].join(', ');
      }
    }
    [sample, size, weight].filter(Boolean).forEach(el => el.addEventListener('input', update));
    [dotStyle, ...features].filter(Boolean).forEach(el => el.addEventListener('change', update));
    specimen.querySelector('#reset').addEventListener('click', () => {
      sample.value = initial;
      size.value = '72';
      if (weight) weight.value = '400';
      if (dotStyle) dotStyle.value = initialStyle;
      features.forEach(el => { el.checked = false; });
      update();
    });
    update();
  }
  const language = document.querySelector('.language');
  if (language) {
    document.addEventListener('click', event => {
      if (!language.contains(event.target)) language.open = false;
    });
    document.addEventListener('keydown', event => {
      if (event.key === 'Escape' && language.open) {
        language.open = false;
        language.querySelector('summary').focus();
      }
    });
  }
})();
