/* Signal — progressive enhancement only.
   Everything on this page works with JavaScript switched off. */

(function () {
  'use strict';

  /* 1. Mark the section you are reading in the nav. */
  var links = Array.prototype.slice.call(document.querySelectorAll('.nav a[href^="#"]'));
  var pairs = links.map(function (link) {
    var id = link.getAttribute('href').slice(1);
    return { link: link, section: document.getElementById(id) };
  }).filter(function (p) { return p.section; });

  function setCurrent(active) {
    pairs.forEach(function (p) {
      if (p === active) {
        p.link.setAttribute('aria-current', 'true');
      } else {
        p.link.removeAttribute('aria-current');
      }
    });
  }

  if (pairs.length) { setCurrent(pairs[0]); }

  if ('IntersectionObserver' in window && pairs.length) {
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
      if (best) { setCurrent(pairs.filter(function (p) { return p.section === best.section; })[0]); }
    }, { rootMargin: '-45% 0px -50% 0px', threshold: [0, 0.2, 0.5, 1] });

    pairs.forEach(function (p) { observer.observe(p.section); });
  }

  /* 2. Contact form: compose a mailto link from the fields. */
  var form = document.querySelector('.form');
  if (form) {
    var status = form.querySelector('.form__status');
    var address = form.getAttribute('data-mailto') || 'alaamohames199@gmail.com';

    form.addEventListener('submit', function (event) {
      event.preventDefault();
      var name = (form.elements.name && form.elements.name.value || '').trim();
      var email = (form.elements.email && form.elements.email.value || '').trim();
      var message = (form.elements.message && form.elements.message.value || '').trim();

      if (!name || !email || !message) {
        if (status) { status.textContent = 'Please fill in your name, your email and a message.'; }
        return;
      }

      var subject = 'Portfolio enquiry from ' + name;
      var body = message + '\n\n' + name + '\n' + email;
      var href = 'mailto:' + address +
        '?subject=' + encodeURIComponent(subject) +
        '&body=' + encodeURIComponent(body);

      if (status) { status.textContent = 'Opening your mail app…'; }
      window.location.href = href;
    });
  }

  /* 3. Keep the footer year current. */
  var year = document.querySelector('.foot__year');
  if (year) { year.textContent = String(new Date().getFullYear()); }
}());
