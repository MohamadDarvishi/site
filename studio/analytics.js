(() => {
  const script = document.currentScript;
  if (!document.querySelector('meta[name="site-analytics"][content="enabled"]')) return;
  const endpoint = new URL('../analytics/event', script.src);
  if (!/^https?:$/.test(location.protocol) || location.origin !== endpoint.origin) return;
  const path = location.pathname.endsWith('/') ? location.pathname + 'index.html' : location.pathname;
  function send(kind, font = '') {
    const data = JSON.stringify({kind, path, font});
    const blob = new Blob([data], {type:'application/json'});
    if (navigator.sendBeacon && navigator.sendBeacon(endpoint, blob)) return;
    fetch(endpoint, {method:'POST', headers:{'Content-Type':'application/json'}, body:data, keepalive:true}).catch(() => {});
  }
  send('view');
  document.addEventListener('click', event => {
    const a = event.target.closest('a[href]');
    if (!a) return;
    const url = new URL(a.href, location.href);
    if (url.origin !== location.origin || !/\.zip$/i.test(url.pathname)) return;
    const font = ['Arad','Ario','Sorena','Unixel'].find(name => path.split('/').includes(name));
    if (font) send('download', font);
  });
})();
