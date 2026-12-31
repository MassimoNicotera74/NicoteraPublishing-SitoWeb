/* Libri: date di uscita (aaaa-mm-gg). Un libro senza data resta «In arrivo».
   Quando la data è passata il libro passa da «Prossime uscite» a «I miei libri»
   e il numero dei libri pubblicati si aggiorna da solo su tutte le pagine. */
(function () {
  var USCITE = [
    '2026-09-02', '2026-09-08', '2026-09-08', '2026-09-13', '2026-09-18',
    '2026-09-23', '2026-09-26', '2026-09-29', '2026-12-05', '2026-12-10',
    '2026-12-17', '2026-12-23', '2026-12-30', '2026-12-30', '2027-01-15', '2027-02-25'
  ];
  var d = new Date();
  var oggi = d.getFullYear() + '-' + ('0' + (d.getMonth() + 1)).slice(-2) + '-' + ('0' + d.getDate()).slice(-2);

  var pubblicati = USCITE.filter(function (x) { return x <= oggi; }).length;

  var PAROLE = ['zero', 'uno', 'due', 'tre', 'quattro', 'cinque', 'sei', 'sette', 'otto', 'nove', 'dieci',
    'undici', 'dodici', 'tredici', 'quattordici', 'quindici', 'sedici', 'diciassette', 'diciotto', 'diciannove', 'venti',
    'ventuno', 'ventidue', 'ventitré', 'ventiquattro', 'venticinque', 'ventisei', 'ventisette', 'ventotto', 'ventinove', 'trenta'];
  function parola(n) { return PAROLE[n] || String(n); }

  /* Sposta i libri usciti nello scaffale dei pubblicati (solo su libri.html) */
  var pub = document.getElementById('libri-pubblicati');
  var prox = document.getElementById('libri-prossimi');
  if (pub && prox) {
    var carte = prox.querySelectorAll('.libro[data-uscita]');
    for (var i = 0; i < carte.length; i++) {
      var c = carte[i];
      if (c.getAttribute('data-uscita') <= oggi) {
        var et = c.querySelector('.libro-data');
        if (et) et.parentNode.removeChild(et);
        var l = c.querySelector('.libro-link');
        if (l) l.hidden = false;
        pub.appendChild(c);
      }
    }
    pubblicati = pub.querySelectorAll('.libro').length;
    var sez = document.getElementById('prossime-uscite');
    if (sez && !prox.querySelector('.libro')) sez.hidden = true;
  }

  /* Aggiorna i numeri: cifra (8), parola (otto), Parola (Otto) */
  var el = document.querySelectorAll('[data-conta-libri]');
  for (var j = 0; j < el.length; j++) {
    var tipo = el[j].getAttribute('data-conta-libri');
    var p = parola(pubblicati);
    el[j].textContent = tipo === 'cifra' ? String(pubblicati)
      : tipo === 'Parola' ? p.charAt(0).toUpperCase() + p.slice(1) : p;
  }
})();
