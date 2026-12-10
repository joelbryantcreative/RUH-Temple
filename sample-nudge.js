/* RŪḤ Temple — Sample discovery card */
(function () {
  var STORAGE_KEY = 'ruh_sample_card_closed';
  var SAMPLE_URL  = 'product.html#sample';
  var IMG_SRC     = 'Sample Mockup.png';

  /* Don't show on the product page */
  if (window.location.pathname.indexOf('product.html') !== -1) return;

  /* Don't show if already dismissed */
  try { if (localStorage.getItem(STORAGE_KEY)) return; } catch (e) {}

  var shown = false;

  function show() {
    if (shown) return;
    shown = true;

    /* ── Styles ── */
    var style = document.createElement('style');
    style.textContent = [
      /* Desktop: corner card */
      '#ruh-nudge {',
      '  position: fixed; bottom: 28px; right: 28px; z-index: 800;',
      '  background: #fff; border: 1px solid rgba(0,0,0,0.13);',
      '  box-shadow: 0 12px 48px rgba(0,0,0,0.14);',
      '  width: 340px;',
      '  display: flex; flex-direction: column;',
      '  transform: translateY(24px); opacity: 0;',
      '  transition: transform 0.55s cubic-bezier(0.22,1,0.36,1), opacity 0.5s ease;',
      '  overflow: hidden;',
      '}',
      '#ruh-nudge.visible { transform: translateY(0); opacity: 1; }',

      /* Image strip */
      '#ruh-nudge-img {',
      '  width: 100%; height: 160px; object-fit: contain; object-position: center center; background: #f7f5f2;',
      '  display: block; border-bottom: 1px solid rgba(0,0,0,0.08);',
      '}',

      /* Body */
      '#ruh-nudge-body {',
      '  padding: 22px 24px 24px;',
      '  position: relative;',
      '}',

      /* Close */
      '#ruh-nudge-close {',
      '  position: absolute; top: 10px; right: 12px;',
      '  background: none; border: none; cursor: pointer;',
      '  font-size: 20px; color: #888; line-height: 1; padding: 4px;',
      '}',
      '#ruh-nudge-close:hover { color: #1a1a1a; }',

      /* Eyebrow */
      '.ruh-nudge-eyebrow {',
      '  font-family: "SF Pro Display","Cinzel",sans-serif;',
      '  font-size: 9px; letter-spacing: 0.46em; text-transform: uppercase;',
      '  color: #888; margin-bottom: 10px;',
      '}',

      /* Main text */
      '.ruh-nudge-main {',
      '  font-family: "Cormorant Garamond",Georgia,serif;',
      '  font-size: 19px; font-weight: 400; line-height: 1.5;',
      '  color: #1a1a1a; margin-bottom: 4px;',
      '}',

      /* Price callout */
      '.ruh-nudge-price {',
      '  font-family: "SF Pro Display","Cinzel",sans-serif;',
      '  font-size: 15px; font-weight: 500; letter-spacing: 0.04em;',
      '  color: #1a1a1a; margin-bottom: 12px;',
      '}',

      /* Credit line */
      '.ruh-nudge-credit {',
      '  font-family: "Cormorant Garamond",Georgia,serif;',
      '  font-size: 13px; font-style: italic; color: #2a2a2a;',
      '  line-height: 1.55; margin-bottom: 18px;',
      '}',

      /* CTA button */
      '.ruh-nudge-btn {',
      '  display: block; width: 100%; box-sizing: border-box;',
      '  font-family: "SF Pro Display","Cinzel",sans-serif;',
      '  font-size: 9px; letter-spacing: 0.38em; text-transform: uppercase;',
      '  color: #fff; background: #1a1a1a; text-align: center;',
      '  padding: 14px 20px; text-decoration: none;',
      '  transition: background 0.3s;',
      '}',
      '.ruh-nudge-btn:hover { background: #333; }',

      /* Mobile: slim bottom banner */
      '@media (max-width: 600px) {',
      '  #ruh-nudge {',
      '    bottom: 0; right: 0; left: 0; width: 100%;',
      '    flex-direction: row; align-items: center;',
      '    border-left: none; border-right: none; border-bottom: none;',
      '    box-shadow: 0 -4px 24px rgba(0,0,0,0.12);',
      '    transform: translateY(100%); border-radius: 0;',
      '  }',
      '  #ruh-nudge.visible { transform: translateY(0); opacity: 1; }',
      '  #ruh-nudge-img { display: none; }',
      '  #ruh-nudge-body {',
      '    padding: 14px 48px 14px 16px;',
      '    display: flex; flex-direction: column; flex: 1;',
      '  }',
      '  .ruh-nudge-eyebrow { display: none; }',
      '  .ruh-nudge-main { font-size: 15px; margin-bottom: 2px; }',
      '  .ruh-nudge-price { font-size: 13px; margin-bottom: 0; }',
      '  .ruh-nudge-credit { display: none; }',
      '  .ruh-nudge-btn {',
      '    display: none;',
      '  }',
      '  /* Make the whole banner tappable on mobile */',
      '  #ruh-nudge-body { cursor: pointer; }',
      '  #ruh-nudge-close {',
      '    top: 50%; right: 14px; transform: translateY(-50%);',
      '  }',
      '}',
    ].join('\n');
    document.head.appendChild(style);

    /* ── Card HTML ── */
    var card = document.createElement('div');
    card.id = 'ruh-nudge';
    card.innerHTML =
      '<img id="ruh-nudge-img" src="' + IMG_SRC + '" alt="Terre Natale 5ml sample">' +
      '<div id="ruh-nudge-body">' +
        '<button id="ruh-nudge-close" aria-label="Close">&times;</button>' +
        '<p class="ruh-nudge-eyebrow">Begin with the ritual</p>' +
        '<p class="ruh-nudge-main">Terre Natale Discovery</p>' +
        '<p class="ruh-nudge-price">5 ml &nbsp;&mdash;&nbsp; $35</p>' +
        '<p class="ruh-nudge-credit">We&rsquo;ll email your $35 credit once your sample arrives &mdash; apply it toward the full bottle.</p>' +
        '<a href="' + SAMPLE_URL + '" class="ruh-nudge-btn">Discover the scent</a>' +
      '</div>';

    document.body.appendChild(card);

    /* Animate in */
    requestAnimationFrame(function () {
      requestAnimationFrame(function () { card.classList.add('visible'); });
    });

    /* Mobile: tap body to navigate */
    var body = document.getElementById('ruh-nudge-body');
    if (window.innerWidth <= 600) {
      body.addEventListener('click', function (e) {
        if (!e.target.closest('#ruh-nudge-close')) {
          window.location.href = SAMPLE_URL;
        }
      });
    }

    /* Close */
    function dismiss() {
      card.style.opacity = '0';
      card.style.transform = window.innerWidth <= 600 ? 'translateY(100%)' : 'translateY(24px)';
      setTimeout(function () { card.remove(); }, 500);
      try { localStorage.setItem(STORAGE_KEY, '1'); } catch (e) {}
    }
    document.getElementById('ruh-nudge-close').addEventListener('click', function (e) {
      e.stopPropagation();
      dismiss();
    });
  }

  /* Trigger: 10 s or 50% scroll */
  var timer = setTimeout(show, 10000);

  function onScroll() {
    var scrolled = window.scrollY + window.innerHeight;
    var total    = document.documentElement.scrollHeight;
    if (scrolled / total >= 0.5) {
      clearTimeout(timer);
      window.removeEventListener('scroll', onScroll);
      show();
    }
  }
  window.addEventListener('scroll', onScroll, { passive: true });
})();
