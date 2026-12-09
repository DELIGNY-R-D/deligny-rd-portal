/* Prévient la page qui l'héberge de la hauteur réelle de la démonstration,
   pour que le cadre ne défile pas à l'intérieur de lui-même (sur téléphone,
   toucher l'interface faisait glisser le contenu). Même origine uniquement. */
(function () {
  if (window.parent === window) return;
  var dernier = 0;
  function envoyer() {
    var h = Math.ceil(document.documentElement.scrollHeight);
    if (h === dernier) return;
    dernier = h;
    window.parent.postMessage({ deligny: 'hauteur-demo', h: h }, location.origin);
  }
  window.addEventListener('load', envoyer);
  window.addEventListener('resize', envoyer);
  if (window.ResizeObserver) new ResizeObserver(envoyer).observe(document.documentElement);
  setInterval(envoyer, 800);
})();
