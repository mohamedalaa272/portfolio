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
