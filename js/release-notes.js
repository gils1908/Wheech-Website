// Release notes tabs. Without JavaScript both lists show, each under its own heading.
(function () {
  const list = document.querySelector('.release-tabs');
  if (!list) return;
  const tabs = Array.from(list.querySelectorAll('[role="tab"]'));
  const panelOf = (tab) => document.getElementById(tab.getAttribute('aria-controls'));

  function select(tab, focus) {
    tabs.forEach((t) => {
      const on = t === tab;
      t.setAttribute('aria-selected', on ? 'true' : 'false');
      t.tabIndex = on ? 0 : -1;
      panelOf(t).hidden = !on;
    });
    if (focus) tab.focus();
  }

  function initial() {
    const fromHash = tabs.find((t) => '#' + t.getAttribute('aria-controls') === location.hash);
    if (fromHash) return fromHash;
    return document.getElementById(/Android/i.test(navigator.userAgent) ? 'tab-android' : 'tab-ios');
  }

  tabs.forEach((tab, i) => {
    panelOf(tab).setAttribute('role', 'tabpanel');
    tab.addEventListener('click', () => {
      select(tab);
      history.replaceState(null, '', '#' + tab.getAttribute('aria-controls'));
    });
    tab.addEventListener('keydown', (e) => {
      if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
      e.preventDefault();
      const step = e.key === 'ArrowRight' ? 1 : -1;
      select(tabs[(i + step + tabs.length) % tabs.length], true);
    });
  });

  window.addEventListener('hashchange', () => select(initial()));
  document.documentElement.classList.add('has-release-tabs');
  list.hidden = false;
  select(initial());
})();
