/* Video di presentazione: parte da solo senza audio, si ferma alla fine e riparte solo se si tocca */
(function () {
  var box = document.getElementById('video-home');
  if (!box) return;
  var v = box.querySelector('video'), b = box.querySelector('button');
  var conAudio = false, finito = false, inVista = false, pronto = false;
  var calmo = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  var risparmio = navigator.connection && navigator.connection.saveData;
  box.hidden = false;
  function scritta(t) { b.textContent = t; b.hidden = false; }
  function prova() {
    if (!pronto || !inVista || conAudio || finito || document.hidden) return;
    var p = v.play();
    if (p && p.catch) p.catch(function () { if (!conAudio && v.paused && inVista && !v.error) scritta('▶ Guarda il video'); });
  }
  function apri() {
    /* con l'audio si riparte dall'inizio */
    conAudio = true; finito = false; b.hidden = true;
    v.muted = false; v.controls = true;
    try { v.currentTime = 0; } catch (e) {}
    var p = v.play();
    if (p && p.catch) p.catch(function () { if (v.paused) scritta('▶ Guarda il video'); });
  }
  b.addEventListener('click', function (e) { e.stopPropagation(); apri(); });
  v.addEventListener('click', function () { if (!conAudio) apri(); });
  v.addEventListener('playing', function () { if (!conAudio) scritta('▶ Tocca per l\'audio'); else b.hidden = true; });
  v.addEventListener('ended', function () { finito = true; scritta('▶ Riguarda il video'); });
  v.addEventListener('error', function () { box.hidden = true; });
  document.addEventListener('visibilitychange', function () { if (document.hidden) v.pause(); else prova(); });
  if (calmo || risparmio || !('IntersectionObserver' in window)) { scritta('▶ Guarda il video'); return; }
  scritta('▶ Tocca per l\'audio');
  new IntersectionObserver(function (r) {
    inVista = r[r.length - 1].intersectionRatio >= 0.4;
    if (inVista) prova(); else v.pause();
  }, { threshold: [0, 0.4] }).observe(box);
  /* il video si scarica solo quando la pagina è già pronta */
  function parti() { setTimeout(function () { pronto = true; prova(); }, +box.dataset.attesa || 0); }
  if (document.readyState === 'complete') parti(); else window.addEventListener('load', parti);
})();
