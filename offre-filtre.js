(function () {
  var nav = document.getElementById('offre-filtre');
  if (!nav) return;
  var liens = nav.querySelectorAll('a[data-filtre]');
  var branches = { service: document.getElementById('service'), produit: document.getElementById('produit') };
  function appliquer(f, defiler) {
    Object.keys(branches).forEach(function (k) {
      if (branches[k]) branches[k].hidden = !(f === 'tous' || f === k);
    });
    liens.forEach(function (a) {
      if (a.getAttribute('data-filtre') === f) a.setAttribute('aria-current', 'true');
      else a.removeAttribute('aria-current');
    });
    if (defiler && f !== 'tous' && branches[f]) branches[f].scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
  function depuisHash() {
    var h = (location.hash || '').slice(1);
    if (h === 'service' || h === 'produit' || h === 'tous') { appliquer(h, h !== 'tous'); return; }
    var cible = h ? document.getElementById(h) : null;
    if (cible) {
      var b = cible.closest('.offre-branche');
      if (b) { appliquer('tous', false); cible.scrollIntoView(); return; }
    }
    appliquer('tous', false);
  }
  liens.forEach(function (a) {
    a.addEventListener('click', function (e) {
      e.preventDefault();
      var f = a.getAttribute('data-filtre');
      history.replaceState(null, '', '#' + f);
      appliquer(f, true);
    });
  });
  window.addEventListener('hashchange', depuisHash);
  depuisHash();
})();
