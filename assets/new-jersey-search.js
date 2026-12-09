'use strict';

(async function () {
  const input = document.getElementById('nj-town-search');
  const results = document.getElementById('nj-town-results');
  const status = document.getElementById('nj-town-status');
  if (!input || !results || !status) return;
  try {
    const response = await fetch('/assets/new-jersey-directory.json');
    if (!response.ok) throw new Error('Directory unavailable');
    const towns = await response.json();
    function render() {
      const query = input.value.trim().toLowerCase().split(/\s+/).filter(Boolean);
      results.replaceChildren();
      results.hidden = !query.length;
      status.textContent = '';
      if (!query.length) return;
      const matches = towns.filter(([name, county, , alias]) => query.every(word => (name + ' ' + county + ' ' + alias).toLowerCase().includes(word)));
      status.textContent = matches.length
        ? matches.length + (matches.length === 1 ? ' municipality found.' : ' municipalities found.') + (matches.length > 24 ? ' Showing the first 24.' : '')
        : 'No match. Try another name or browse by county below.';
      for (const [name, county, url] of matches.slice(0, 24)) {
        const item = document.createElement('li');
        const link = document.createElement('a');
        link.href = url;
        link.textContent = name + ', ' + county + ' County';
        item.append(link);
        results.append(item);
      }
    }
    input.addEventListener('input', render);
    render();
  } catch (error) {
    status.textContent = 'Town search is unavailable. Browse the county links below.';
  }
})();
