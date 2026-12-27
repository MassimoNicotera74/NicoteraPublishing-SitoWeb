/* mostra in fondo alle pagine il totale delle visite al sito, lo stesso numero della web app e dell'app Android */
(function () {
  var el = document.getElementById('visite'), box = document.getElementById('visite-box');
  if (!el || !box || !window.fetch) return;
  fetch('https://nicoterapublishing.goatcounter.com/counter/TOTAL.json', { cache: 'no-store' })
    .then(function (r) { if (!r.ok) throw 0; return r.json(); })
    .then(function (d) {
      if (!d || !d.count) return;
      el.textContent = d.count;
      box.hidden = false;
    })
    .catch(function () {});
})();
