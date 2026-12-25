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

/* 4. Copy the email address.
   The button only exists in the layout when this script runs, so with
   JavaScript off there is no dead control, just selectable text. Where the
   clipboard API is missing or refused, the address is selected instead so
   one keystroke still copies it. */

(function copyEmail() {
  'use strict';

  var buttons = document.querySelectorAll('[data-copy]');
  if (!buttons.length) { return; }

  Array.prototype.forEach.call(buttons, function (button) {
    var row = button.parentNode;
    var note = row.querySelector('.copy__note');
    var label = button.querySelector('.copy__label');
    var address = row.querySelector('.email-line__address');
    var value = button.getAttribute('data-copy');
    var timer = null;

    function say(message, nextLabel) {
      if (note) { note.textContent = message; }
      if (label) { label.textContent = nextLabel; }
      if (timer) { clearTimeout(timer); }
      timer = setTimeout(function () {
        if (note) { note.textContent = ''; }
        if (label) { label.textContent = 'Copy'; }
      }, 2800);
    }

    function selectAddress() {
      if (!address || !window.getSelection || !document.createRange) { return false; }
      var range = document.createRange();
      range.selectNodeContents(address);
      var selection = window.getSelection();
      selection.removeAllRanges();
      selection.addRange(range);
      return true;
    }

    function fallback() {
      if (selectAddress()) {
        say('Address selected. Press Ctrl+C, or Command+C on a Mac.', 'Copy');
      } else {
        say('Select the address above and copy it.', 'Copy');
      }
    }

    button.addEventListener('click', function () {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(value).then(function () {
          say('Email address copied.', 'Copied');
        }, fallback);
      } else {
        fallback();
      }
    });
  });
}());
