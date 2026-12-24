(() => {
  const get = id => document.getElementById(id);
  const number = n => new Intl.NumberFormat('fa-IR').format(n);
  function rows(id, values) {
    const body = get(id); body.replaceChildren();
    values.forEach(values => {
      const tr = document.createElement('tr');
      values.forEach(value => {const td = document.createElement('td'); td.textContent = value; tr.append(td);});
      body.append(tr);
    });
  }
  get('stats-form').addEventListener('submit', async event => {
    event.preventDefault();
    get('status').textContent = 'در حال دریافت…';
    try {
      const response = await fetch('stats?days=' + encodeURIComponent(get('days').value), {
        headers: {Authorization:'Bearer ' + get('token').value}, cache:'no-store'
      });
      if (!response.ok) throw Error(response.status === 401 ? 'کلید مدیریت معتبر نیست.' : 'دریافت آمار ناموفق بود.');
      const data = await response.json();
      const views = new Map(), downloads = new Map(), days = new Map();
      let totalViews = 0, totalDownloads = 0;
      data.rows.forEach(row => {
        const map = row.kind === 'view' ? views : downloads;
        const key = row.kind === 'view' ? row.path : row.font;
        map.set(key, (map.get(key) || 0) + row.total);
        const day = days.get(row.day) || [0,0];
        day[row.kind === 'view' ? 0 : 1] += row.total; days.set(row.day, day);
        if (row.kind === 'view') totalViews += row.total; else totalDownloads += row.total;
      });
      const ranked = map => [...map].sort((a,b) => b[1]-a[1]).map(([key,n]) => [key,number(n)]);
      rows('views',ranked(views)); rows('downloads',ranked(downloads));
      rows('daily',[...days].sort((a,b) => b[0].localeCompare(a[0])).map(([day,[v,d]]) => [day,number(v),number(d)]));
      get('totals').replaceChildren();
      for (const [label,n] of [['بازدید',totalViews],['کلیک دانلود',totalDownloads]]) {
        const p = document.createElement('p'); p.textContent = label + ' ' + number(n); get('totals').append(p);
      }
      get('status').textContent = 'آمار به‌روز شد.';
    } catch (error) {get('status').textContent = error.message || 'خطا در دریافت آمار.';}
  });
})();
