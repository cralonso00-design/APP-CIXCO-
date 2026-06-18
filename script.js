// Mobile navigation toggle
(function () {
  const toggle = document.getElementById('navToggle');
  const nav = document.getElementById('nav');
  if (toggle && nav) {
    toggle.addEventListener('click', () => nav.classList.toggle('open'));
    nav.querySelectorAll('a').forEach((l) =>
      l.addEventListener('click', () => nav.classList.remove('open'))
    );
    document.addEventListener('click', (e) => {
      if (nav.classList.contains('open') &&
          !nav.contains(e.target) && !toggle.contains(e.target)) {
        nav.classList.remove('open');
      }
    });
  }
})();

// Back-to-top button on the floating rail
(function () {
  const back = document.getElementById('railBack');
  if (back) back.addEventListener('click', () =>
    window.scrollTo({ top: 0, behavior: 'smooth' }));
})();

// Chat widget open/close
(function () {
  const popup = document.getElementById('chatPopup');
  const bubble = document.getElementById('chatBubble');
  const close = document.getElementById('chatClose');
  if (!popup || !bubble) return;
  bubble.addEventListener('click', () => popup.classList.toggle('hidden'));
  if (close) close.addEventListener('click', () => popup.classList.add('hidden'));
})();
