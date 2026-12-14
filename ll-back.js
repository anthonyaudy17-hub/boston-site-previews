/* LocalLift demo back button: fixed top-right pill just below each demo's header.
   Came from LocalLift (?from=ll or referrer localliftboston.com): goes back, or to /examples.
   Direct visit (e.g. a link texted to a business owner): opens https://localliftboston.com/ */
(function () {
  'use strict';
  if (window.__llBack) return; window.__llBack = 1;
  var HOME = 'https://localliftboston.com/';
  var EXAMPLES = 'https://localliftboston.com/examples';
  var fromLL = false;
  try { fromLL = new URLSearchParams(location.search).get('from') === 'll'; } catch (e) {}
  if (!fromLL && document.referrer) {
    try { var h = new URL(document.referrer).hostname; fromLL = /(^|\.)localliftboston\.com$/.test(h); } catch (e) {}
  }
  var css = '#ll-back{position:fixed;z-index:2147483000;right:calc(12px + env(safe-area-inset-right,0px));top:max(84px, calc(env(safe-area-inset-top, 0px) + 8px));' +
    'display:inline-flex;align-items:center;justify-content:center;gap:6px;min-height:44px;min-width:44px;padding:0 15px 0 12px;box-sizing:border-box;' +
    'border-radius:999px;background:rgba(9,12,20,.82);color:#fff !important;-webkit-backdrop-filter:blur(14px) saturate(1.3);backdrop-filter:blur(14px) saturate(1.3);' +
    'border:1px solid rgba(255,255,255,.26);box-shadow:0 6px 20px rgba(0,0,0,.32),inset 0 1px 0 rgba(255,255,255,.10);' +
    'font:600 14px/1 -apple-system,BlinkMacSystemFont,"SF Pro Text","Segoe UI",Roboto,Helvetica,Arial,sans-serif;letter-spacing:.01em;text-decoration:none !important;' +
    'transition:opacity .16s ease,background-color .18s ease,transform .18s ease,box-shadow .18s ease;white-space:nowrap;cursor:pointer;-webkit-tap-highlight-color:transparent;touch-action:manipulation;' +
    '}' +
    '#ll-back svg{width:17px;height:17px;flex:none;display:block;stroke:#fff;fill:none;stroke-width:2.2;stroke-linecap:round;stroke-linejoin:round}' +
    '#ll-back .ll-back-long{display:none}' +
    '@media (min-width:768px){#ll-back{right:calc(20px + env(safe-area-inset-right,0px));padding:0 18px 0 14px;font-size:14.5px}#ll-back .ll-back-short{display:none}#ll-back .ll-back-long{display:inline}}' +
    '@media (hover:hover){#ll-back:hover{background:rgba(9,12,20,.94);transform:translateY(-1px);box-shadow:0 9px 26px rgba(0,0,0,.4),inset 0 1px 0 rgba(255,255,255,.14)}#ll-back:hover svg{transform:translateX(-2px)}#ll-back svg{transition:transform .18s ease}}' +
    '#ll-back:active{transform:scale(.97)}' +
    '#ll-back.ll-back-hide{opacity:0;pointer-events:none}' +
    '#ll-back:focus-visible{outline:2px solid #fff;outline-offset:3px}' +
    '@media (prefers-reduced-motion:reduce){#ll-back,#ll-back svg{transition:none}#ll-back:hover{transform:none}}' +
    '@supports not ((backdrop-filter:blur(1px)) or (-webkit-backdrop-filter:blur(1px))){#ll-back{background:rgba(9,12,20,.94)}}';
  function mount() {
    if (document.getElementById('ll-back')) return;
    var st = document.createElement('style'); st.id = 'll-back-css'; st.textContent = css; document.head.appendChild(st);
    var a = document.createElement('a'); a.id = 'll-back';
    a.href = fromLL ? EXAMPLES : HOME;
    var shortL = fromLL ? 'Back' : 'LocalLift';
    var longL = fromLL ? 'Back to LocalLift' : 'LocalLift';
    a.setAttribute('aria-label', fromLL ? 'Back to LocalLift' : 'Go to LocalLift');
    a.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M15 5l-7 7 7 7"/></svg>' +
      '<span class="ll-back-short" aria-hidden="true">' + shortL + '</span><span class="ll-back-long" aria-hidden="true">' + longL + '</span>';
    if (fromLL) a.addEventListener('click', function (ev) {
      if (ev.defaultPrevented || ev.button !== 0 || ev.metaKey || ev.ctrlKey || ev.shiftKey || ev.altKey) return;
      if (window.history.length > 1) { ev.preventDefault(); window.history.back(); }
    });
    document.body.appendChild(a);
    place();
    window.addEventListener('resize', place, { passive: true });
    window.addEventListener('orientationchange', function () { setTimeout(place, 250); }, { passive: true });
    // headers can change height as the page loads fonts / hydrates
    var n = 0, iv = setInterval(function () { place(); if (++n > 12) clearInterval(iv); }, 500);
  }
  var lastTop = -1, restBottom = 0;
  function place() {
    var a = document.getElementById('ll-back'); if (!a) return;
    var hd = document.querySelector('header');
    if (hd && window.scrollY < 2) {
      var r = hd.getBoundingClientRect();
      // remember the header's resting bottom so the pill never jumps when a header shrinks on scroll
      if (r.height > 20 && r.top < 4) restBottom = Math.round(r.bottom);
    }
    var bottom = restBottom || (hd ? Math.round(hd.getBoundingClientRect().height) : 64);
    var gap = window.innerWidth >= 768 ? 14 : 10;
    var top = Math.round(bottom + gap);
    if (top !== lastTop) { a.style.top = 'max(' + top + 'px, calc(env(safe-area-inset-top, 0px) + 8px))'; lastTop = top; }
  }
  // If page content (a button, link or form field) scrolls underneath the pill, fade the pill out so it never covers a control.
  // Button-like controls only (buttons, form fields, pill/box links). Big card links that span the page are left alone.
  function isControl(c) {
    var t = c.tagName;
    if (t === 'BUTTON' || t === 'INPUT' || t === 'SELECT' || t === 'TEXTAREA' || t === 'SUMMARY') return true;
    if (c.getAttribute('role') === 'button') return true;
    var r = c.getBoundingClientRect();
    if (r.width > window.innerWidth * 0.7 && r.height > 120) return false;
    return true; // links: inline text links, underlined links and buttons all count
  }
  function inHeader(c) { var h = c.closest('header'); return !!h && getComputedStyle(h).position === 'fixed'; }
  var ticking = false;
  function covered() {
    var a = document.getElementById('ll-back'); if (!a) return;
    var hidden = a.classList.contains('ll-back-hide');
    var r = a.getBoundingClientRect(), hit = false, pad = 4;
    var ctrls = document.querySelectorAll('a[href],button,input,select,textarea,summary,[role=button]');
    for (var k = 0; k < ctrls.length && !hit; k++) {
      var c = ctrls[k];
      if (c === a || a.contains(c) || !isControl(c)) continue;
      var q = c.getBoundingClientRect();
      if (q.width < 2 || q.height < 2) continue;
      if (q.left < r.right + pad && q.right > r.left - pad && q.top < r.bottom + pad && q.bottom > r.top - pad) {
        var cs = getComputedStyle(c);
        if (cs.visibility !== 'hidden' && cs.display !== 'none' && +cs.opacity !== 0 && !inHeader(c)) hit = true;
      }
    }
    if (hidden) a.style.visibility = '';
    if (hit !== hidden) {
      a.classList.toggle('ll-back-hide', hit);
      if (hit) { a.setAttribute('aria-hidden', 'true'); a.setAttribute('tabindex', '-1'); }
      else { a.removeAttribute('aria-hidden'); a.removeAttribute('tabindex'); }
    }
  }
  function schedule() { if (!ticking) { ticking = true; requestAnimationFrame(function () { ticking = false; covered(); }); } }
  function mountGuard() {
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule, { passive: true });
    window.addEventListener('load', function () { setTimeout(covered, 300); });
    setTimeout(covered, 800);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', function () { mount(); mountGuard(); }); else { mount(); mountGuard(); }
})();
