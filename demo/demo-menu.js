/* NotePanda 1.5.14 public demo navigation. No account state or data collection. */
(() => {
  'use strict';
  const entries = [
    ['welcome', 'Onboarding', '/welcome'],
    ['login', 'Log in', '/login'],
    ['signup', 'Sign-up screens', '/register/personal'],
    ['reset', 'Forgot password', '/forgot-password'],
    ['home', 'Continue as Demo Student', '/home'],
  ];

  // Flutter selects guest versus fictional student at startup. Preserve all
  // explicit hash routes and set only a bare demo visit to onboarding.
  if (!location.hash || location.hash === '#/') {
    const starting = new URL(location.href);
    starting.hash = '/welcome';
    history.replaceState(history.state, '', starting);
  }

  function mount() {
    const dock = document.createElement('aside');
    dock.className = 'np-demo-nav';
    dock.setAttribute('aria-label', 'NotePanda demo navigation');

    const toggle = document.createElement('button');
    toggle.type = 'button';
    toggle.className = 'np-demo-toggle';
    toggle.textContent = 'Demo menu';
    toggle.setAttribute('aria-controls', 'np-demo-panel');
    toggle.setAttribute('aria-expanded', 'false');

    const panel = document.createElement('nav');
    panel.id = 'np-demo-panel';
    panel.className = 'np-demo-panel';
    panel.setAttribute('aria-label', 'Choose a demo screen');
    panel.hidden = true;

    const title = document.createElement('strong');
    title.textContent = 'Explore the demo';
    panel.append(title);

    const notice = document.createElement('p');
    notice.textContent = 'Sample screens only. Don’t enter real account details.';
    panel.append(notice);

    for (const [key, label, route] of entries) {
      const link = document.createElement('a');
      link.textContent = label;
      const next = new URL(location.href);
      // The query change makes this a full document load, not a hash-only
      // navigation, so the original demo boots with the correct guest state.
      next.searchParams.set('demoScreen', key);
      next.hash = route;
      link.href = next.toString();
      if (location.hash === '#' + route) link.setAttribute('aria-current', 'page');
      if (key === 'home') link.className = 'np-demo-continue';
      panel.append(link);
    }

    function show(open, focusToggle = false) {
      panel.hidden = !open;
      toggle.setAttribute('aria-expanded', String(open));
      if (focusToggle) toggle.focus();
    }

    toggle.addEventListener('click', () => show(panel.hidden));
    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && !panel.hidden) show(false, true);
    });
    document.addEventListener('pointerdown', (event) => {
      if (!panel.hidden && !dock.contains(event.target)) show(false);
    });
    window.addEventListener('hashchange', () => {
      for (const link of panel.querySelectorAll('a')) {
        if (new URL(link.href).hash === location.hash) link.setAttribute('aria-current', 'page');
        else link.removeAttribute('aria-current');
      }
    });

    dock.append(toggle, panel);
    document.body.append(dock);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', mount, {once: true});
  } else {
    mount();
  }
})();
