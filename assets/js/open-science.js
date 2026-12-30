(() => {
  const block = document.querySelector('.impact-totals');
  if (!block) return;
  const stars = block.querySelector('[data-total="stars"]');
  const downloads = block.querySelector('[data-total="downloads"]');
  const date = block.querySelector('time');
  const month = new Intl.DateTimeFormat('en-US', { month: 'long', year: 'numeric', timeZone: 'UTC' });
  const format = new Intl.NumberFormat('en-US');
  const key = 'open-science-totals';

  function show(data) {
    if (!data || !Number.isSafeInteger(data.stars) || !Number.isSafeInteger(data.downloads) ||
        data.stars <= 0 || data.downloads <= 0 || !/^\d{4}-\d{2}-\d{2}$/.test(data.updated) ||
        !Number.isFinite(Date.parse(data.updated)) || data.updated < block.dataset.updated) return false;
    stars.textContent = format.format(data.stars);
    downloads.textContent = format.format(data.downloads);
    date.dateTime = data.updated;
    date.textContent = month.format(Date.parse(data.updated));
    block.dataset.updated = data.updated;
    block.title = 'As of ' + data.updated + ' (UTC)';
    return true;
  }

  show({ stars: Number(stars.textContent), downloads: Number(downloads.textContent), updated: block.dataset.updated });
  try {
    show(JSON.parse(localStorage.getItem(key)));
  } catch { /* The page includes a complete snapshot even without storage. */ }

  let lastCheck = 0;
  async function refresh() {
    if (document.hidden || Date.now() - lastCheck < 300000) return;
    lastCheck = Date.now();
    try {
      const response = await fetch('https://raw.githubusercontent.com/DanielLin97/daniellin97.github.io/impact-data/impact.json', {
        referrerPolicy: 'no-referrer', signal: AbortSignal.timeout(10000)
      });
      if (!response.ok) return;
      const data = await response.json();
      if (show(data)) localStorage.setItem(key, JSON.stringify(data));
    } catch { /* Never replace the displayed counts on a failed refresh. */ }
  }

  refresh();
  document.addEventListener('visibilitychange', refresh);
  setInterval(refresh, 300000);
})();
