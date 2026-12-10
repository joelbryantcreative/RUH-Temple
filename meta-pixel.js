/* RŪḤ Temple — Meta Pixel */
(function () {
  var PIXEL_ID = '1039986462481958';

  var VARIANTS = {
    'full-bottle': { id: '56250002899266', price: 350 },
    'sample':      { id: '56250002932034', price: 35 },
  };

  /* ── Base pixel snippet ── */
  /* eslint-disable */
  !function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?
  n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;
  n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;
  t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}
  (window,document,'script','https://connect.facebook.net/en_US/fbevents.js');
  /* eslint-enable */

  fbq('init', PIXEL_ID);
  fbq('track', 'PageView');

  /* ── Helper: fire ViewContent once per page load ── */
  var viewContentFired = false;
  function fireViewContent(variantKey) {
    if (viewContentFired) return;
    viewContentFired = true;
    var v = VARIANTS[variantKey] || VARIANTS['full-bottle'];
    fbq('track', 'ViewContent', {
      content_ids:  [v.id],
      content_type: 'product',
      value:        v.price,
      currency:     'AUD',
    });
  }

  /* ── Fire ViewContent when an element scrolls into view ── */
  function fireWhenVisible(el, variantKey) {
    if (!('IntersectionObserver' in window)) {
      fireViewContent(variantKey);
      return;
    }
    var io = new IntersectionObserver(function (entries) {
      for (var i = 0; i < entries.length; i++) {
        if (entries[i].isIntersecting) {
          fireViewContent(variantKey);
          io.disconnect();
          return;
        }
      }
    }, { threshold: 0.3 });
    io.observe(el);
  }

  function initViewContent() {
    /* Product page: detected by its variant picker, not by the URL,
       so it also works on clean URLs (/product), ad links with
       query strings, and hosts that rewrite product.html. */
    var pricingOptions = document.querySelector('.pricing-option[data-variant]');
    if (pricingOptions) {
      var key = window.location.hash === '#sample' ? 'sample' : 'full-bottle';
      fireViewContent(key);
      return;
    }

    /* Homepage: Terre Natale bottle panel scrolls into view */
    var bottlePanel = document.getElementById('bottle-panel');
    if (bottlePanel) fireWhenVisible(bottlePanel, 'full-bottle');

    /* Shop page: Terre Natale tile scrolls into view */
    var shopTile = document.querySelector('.shop-tile[data-shopify="terre-natale"]');
    if (shopTile) fireWhenVisible(shopTile, 'full-bottle');
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initViewContent);
  } else {
    initViewContent();
  }

  document.addEventListener('DOMContentLoaded', function () {

    /* ── Patch RuhCart.addTerrNatale → AddToCart ── */
    function hookCart() {
      if (!window.RuhCart || !window.RuhCart.addTerrNatale) {
        return setTimeout(hookCart, 100);
      }
      var orig = window.RuhCart.addTerrNatale.bind(window.RuhCart);
      window.RuhCart.addTerrNatale = function (variantKey) {
        var key = variantKey || 'full-bottle';
        var v   = VARIANTS[key] || VARIANTS['full-bottle'];
        fbq('track', 'AddToCart', {
          content_ids:  [v.id],
          content_type: 'product',
          value:        v.price,
          currency:     'AUD',
        });
        return orig(variantKey);
      };
    }
    hookCart();
  });
})();
