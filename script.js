/* Progressive enhancement only.
   Every word on the page is readable with JavaScript switched off. */

(function () {
  'use strict';

  /* 1. Footer year, so it never goes stale. */
  var year = document.getElementById('year');
  if (year) {
    year.textContent = String(new Date().getFullYear());
  }

  /* 2. Mark the section you are reading in the header nav. */
  var links = Array.prototype.slice.call(
    document.querySelectorAll('.nav a[href^="#"]')
  );
  var pairs = links.map(function (link) {
    return { link: link, section: document.querySelector(link.getAttribute('href')) };
  }).filter(function (pair) { return pair.section; });

  if (!pairs.length || !('IntersectionObserver' in window)) { return; }

  function setCurrent(active) {
    pairs.forEach(function (pair) {
      if (pair === active) {
        pair.link.setAttribute('aria-current', 'true');
      } else {
        pair.link.removeAttribute('aria-current');
      }
    });
  }

  var visible = new Map();

  var observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      var pair = pairs.filter(function (p) { return p.section === entry.target; })[0];
      if (!pair) { return; }
      if (entry.isIntersecting) {
        visible.set(pair.section, entry.intersectionRatio);
      } else {
        visible.delete(pair.section);
      }
    });

    if (!visible.size) { return; }

    var best = null;
    visible.forEach(function (ratio, section) {
      if (!best || ratio > best.ratio) { best = { ratio: ratio, section: section }; }
    });

    if (best) {
      setCurrent(pairs.filter(function (p) { return p.section === best.section; })[0]);
    }
  }, { rootMargin: '-40% 0px -50% 0px', threshold: [0, 0.25, 0.6, 1] });

  pairs.forEach(function (pair) { observer.observe(pair.section); });
}());

/* 3. Motion.
   The hero settles in on load and each section eases in once as it comes
   into view. Both are skipped entirely when the visitor asks for reduced
   motion or the browser cannot observe intersections, in which case
   everything is simply shown. */

(function motion() {
  'use strict';

  var root = document.documentElement;
  var items = document.querySelectorAll('[data-reveal]');
  var reduce = window.matchMedia &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function settle() {
    root.classList.add('is-ready');
  }

  function showAll() {
    Array.prototype.forEach.call(items, function (el) {
      el.classList.add('is-in');
    });
    settle();
  }

  if (reduce || !('IntersectionObserver' in window)) {
    showAll();
    return;
  }

  /* Start on the first painted frame: one rAF to let the browser compute the
     start state, a second to change it, so the transition always runs. */
  var started = false;

  function start() {
    if (started) { return; }
    started = true;
    settle();
  }

  requestAnimationFrame(function () { requestAnimationFrame(start); });

  /* One reveal per element: the observer drops each block as it passes. */
  var observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (!entry.isIntersecting) { return; }
      observer.unobserve(entry.target);
      entry.target.classList.add('is-in');
    });
  }, { rootMargin: '0px 0px -10% 0px', threshold: 0 });

  Array.prototype.forEach.call(items, function (el) {
    observer.observe(el);
  });
}());
