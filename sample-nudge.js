/* RŪḤ Temple — Sample discovery card */
(function () {
  var STORAGE_KEY = 'ruh_sample_card_closed';
  var SAMPLE_URL  = 'product.html#sample';

  /* Don't show on the product page itself */
  if (window.location.pathname.indexOf('product.html') !== -1) return;

  /* Don't show if visitor already closed it */
  try { if (localStorage.getItem(STORAGE_KEY)) return; } catch (e) {}

  var shown = false;

  function show() {
    if (shown) return;
    shown = true;

    var card = document.createElement('div');
    card.id = 'ruh-nudge';
    card.innerHTML =
      '<button id="ruh-nudge-close" aria-label="Close">&times;</button>' +
      '<p class="ruh-nudge-eyebrow">Begin with the ritual</p>' +
      '<p class="ruh-nudge-body">Terre Natale Discovery &mdash; 5&nbsp;ml, $35.<br>Credited toward your full bottle.</p>' +
      '<a href="' + SAMPLE_URL + '" class="ruh-nudge-btn">Discover the scent</a>';

    var style = document.createElement('style');
    style.textContent = [
      '#ruh-nudge {',
      '  position: fixed; bottom: 24px; right: 24px; z-index: 800;',
      '  background: #fff; border: 1px solid rgba(0,0,0,0.12);',
      '  box-shadow: 0 8px 40px rgba(0,0,0,0.12);',
      '  padding: 28px 32px 28px 28px;',
      '  max-width: 300px; width: calc(100vw - 48px);',
      '  transform: translateY(20px); opacity: 0;',
      '  transition: transform 0.5s cubic-bezier(0.22,1,0.36,1), opacity 0.5s ease;',
      '}',
      '#ruh-nudge.visible { transform: translateY(0); opacity: 1; }',
      '#ruh-nudge-close {',
      '  position: absolute; top: 10px; right: 12px;',
      '  background: none; border: none; cursor: pointer;',
      '  font-size: 18px; color: #aaa; line-height: 1; padding: 4px;',
      '}',
      '#ruh-nudge-close:hover { color: #1a1a1a; }',
      '.ruh-nudge-eyebrow {',
      '  font-family: "SF Pro Display","Cinzel",sans-serif;',
      '  font-size: 9px; letter-spacing: 0.45em; text-transform: uppercase;',
      '  color: #999; margin-bottom: 10px;',
      '}',
      '.ruh-nudge-body {',
      '  font-family: "Cormorant Garamond",Georgia,serif;',
      '  font-size: 15px; font-weight: 300; line-height: 1.65;',
      '  color: #1a1a1a; margin-bottom: 18px;',
      '}',
      '.ruh-nudge-btn {',
      '  display: inline-block;',
      '  font-family: "SF Pro Display","Cinzel",sans-serif;',
      '  font-size: 9px; letter-spacing: 0.38em; text-transform: uppercase;',
      '  color: #fff; background: #1a1a1a;',
      '  padding: 12px 20px; text-decoration: none;',
      '  transition: background 0.3s;',
      '}',
      '.ruh-nudge-btn:hover { background: #333; }',
      '@media (max-width: 480px) {',
      '  #ruh-nudge { bottom: 16px; right: 16px; left: 16px; max-width: none; width: auto; }',
      '}',
    ].join('\n');

    document.head.appendChild(style);
    document.body.appendChild(card);

    /* Animate in next frame */
    requestAnimationFrame(function () {
      requestAnimationFrame(function () { card.classList.add('visible'); });
    });

    /* Close button */
    document.getElementById('ruh-nudge-close').addEventListener('click', function () {
      card.style.opacity = '0';
      card.style.transform = 'translateY(20px)';
      setTimeout(function () { card.remove(); }, 500);
      try { localStorage.setItem(STORAGE_KEY, '1'); } catch (e) {}
    });
  }

  /* Trigger: 10 s timeout OR 50 % scroll depth, whichever comes first */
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
