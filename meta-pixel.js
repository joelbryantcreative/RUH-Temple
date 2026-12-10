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

  document.addEventListener('DOMContentLoaded', function () {

    /* ── ViewContent on product page ── */
    if (window.location.pathname.indexOf('product.html') !== -1) {
      fbq('track', 'ViewContent', {
        content_ids:  [VARIANTS['full-bottle'].id],
        content_type: 'product',
        value:        VARIANTS['full-bottle'].price,
        currency:     'AUD',
      });
    }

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

    /* ── InitiateCheckout on checkout button click ── */
    document.addEventListener('click', function (e) {
      var el = e.target.closest('#ruh-cart-checkout');
      if (!el || !el.href || el.getAttribute('href') === '#') return;
      fbq('track', 'InitiateCheckout', {
        content_type: 'product',
        currency:     'AUD',
      });
    });
  });
})();
