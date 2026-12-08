(function () {
  var root = document.documentElement;
  var saved = null;
  try { saved = localStorage.getItem('anni-concepts-theme'); } catch (e) {}
  var prefersDark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
  var current = saved || (prefersDark ? 'dark' : 'light');

  function apply(theme) {
    root.setAttribute('data-theme', theme);
    var btn = document.getElementById('themeToggle');
    if (btn) btn.textContent = theme === 'dark' ? 'Light mode' : 'Dark mode';
  }

  apply(current);

  window.addEventListener('DOMContentLoaded', function () {
    apply(current);
    var btn = document.getElementById('themeToggle');
    if (!btn) return;
    btn.addEventListener('click', function () {
      current = current === 'dark' ? 'light' : 'dark';
      try { localStorage.setItem('anni-concepts-theme', current); } catch (e) {}
      apply(current);
    });
  });
})();
