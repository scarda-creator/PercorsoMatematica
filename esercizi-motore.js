/* esercizi-motore.js — la sezione esercizi di un corso di Tengri. 2026-11-29.
 *
 * PERCHE' ESISTE
 *   Giuseppe, 2026-11-29: «all the exercises will go in the exercises section of the
 *   course, not with the theory, and each has to be presented stand alone with some tips
 *   that can be shown or unshown, in order to understand the construction of the math
 *   behind it». Fino a quel giorno gli esercizi vivevano dentro i movimenti, nelle tappe
 *   «Esercizi — tocca a te», e il loro reveal aveva due difetti per questo uso: mostrava
 *   da solo il primo passo appena la pagina si apriva, e un passo aperto non si richiudeva.
 *
 * COME
 *   Una pagina per corso, `<corso>/esercizi.html`, che carica i suoi contenuti
 *   (`<corso>/esercizi-contenuti.js`, che definisce `window.ESERCIZI`) e questo motore.
 *   Ogni esercizio:
 *     - testo autonomo: non rimanda ad altri esercizi, fogli o note;
 *     - `serve`: le definizioni del corso che usa, scritte per intero, chiuse;
 *     - `indizi`: passi della costruzione, ciascuno si apre e si chiude da solo;
 *     - `costruzione`: la soluzione completa, aperta a parte;
 *     - `figure`: specifiche di motore-plot.js, disegnate dentro l'indizio che le chiama
 *       con <div data-figura="id"></div>.
 *   Il mostra/nascondi e' <details>: funziona senza JavaScript, con la tastiera e col
 *   lettore di schermo, e non si puo' rompere.
 *
 *   Le asserzioni stanno nel blocco CONTROLLO del file dei contenuti, e ogni esercizio
 *   comincia a inizio riga con `{ num:'...'`: `verifica-matematica.py` lo legge come un
 *   nucleo, e `dove` e' il `num` dell'esercizio.
 */
(function () {
  var E = window.ESERCIZI;
  var radice = document.getElementById('esercizi');
  if (!E || !radice) return;

  var css = document.createElement('style');
  css.textContent = [
    ':root{--bg:#0e1117;--panel:#161b22;--panel2:#1c232d;--border:#2b333d;--txt:#eef3f8;',
    '  --muted:#b9c4d1;--accent:#4c8dff;--accent2:#8fb0ff;--gram:#5eead4;--grambg:#0f2a26;',
    '  --warn:#d8a13a;--warnbg:#332a10}',
    '*{box-sizing:border-box}',
    'html,body{margin:0;background:var(--bg);color:var(--txt);',
    '  font-family:-apple-system,"Segoe UI",Roboto,Helvetica,Arial,sans-serif;font-size:17px;line-height:1.6}',
    '.es-foglio{max-width:52rem;margin:0 auto;padding:1.6rem 1.1rem 5rem}',
    '.es-head h1{font-size:1.55rem;margin:.4rem 0 .2rem}',
    '.es-head .sub{color:var(--muted);font-size:.93rem;margin:0 0 1rem}',
    '.es-indice{background:var(--panel);border:1px solid var(--border);border-radius:12px;padding:.8rem 1.1rem;margin:0 0 2rem}',
    '.es-indice h2{font-size:.72rem;text-transform:uppercase;letter-spacing:.8px;color:var(--muted);margin:.3rem 0}',
    '.es-indice a{color:var(--accent2);text-decoration:none}',
    '.es-indice a:hover{text-decoration:underline}',
    '.es-indice ol{margin:.2rem 0 .6rem;padding-left:1.3rem}',
    '.es-sezione{font-size:1.1rem;color:var(--gram);margin:2.6rem 0 .8rem;padding-top:.6rem;border-top:1px solid var(--border)}',
    '.es-card{background:var(--panel);border:1px solid var(--border);border-radius:14px;padding:1.1rem 1.2rem 1.2rem;margin:0 0 1.6rem;scroll-margin-top:4rem}',
    '.es-card h3{font-size:1.12rem;margin:0 0 .2rem}',
    '.es-meta{color:var(--muted);font-size:.82rem;margin:0 0 .8rem}',
    '.es-testo{background:var(--panel2);border-left:3px solid var(--accent);border-radius:8px;padding:.7rem 1rem;margin:0 0 1rem}',
    '.es-testo p{margin:.45rem 0}',
    'details{border:1px solid var(--border);border-radius:10px;margin:.5rem 0;background:#121821}',
    'details>summary{cursor:pointer;list-style:none;padding:.55rem .9rem;font-size:.95rem;color:var(--accent2);user-select:none}',
    'details>summary::-webkit-details-marker{display:none}',
    'details>summary:before{content:"\\25B8";display:inline-block;width:1.1em;transition:transform .12s;color:var(--muted)}',
    'details[open]>summary:before{transform:rotate(90deg)}',
    'details>summary .n{color:var(--muted);font-variant-numeric:tabular-nums;margin-right:.35em}',
    'details>.corpo{padding:.1rem 1rem .8rem;border-top:1px solid var(--border)}',
    'details.serve>summary{color:var(--gram)}',
    'details.serve{background:var(--grambg)}',
    'details.costruzione{border-color:#5a4a1f;background:var(--warnbg)}',
    'details.costruzione>summary{color:var(--warn);font-weight:600}',
    '.es-comandi{display:flex;gap:.5rem;margin:.2rem 0 .3rem;flex-wrap:wrap}',
    '.es-comandi button{background:var(--panel2);border:1px solid var(--border);color:var(--muted);border-radius:8px;',
    '  padding:.25rem .7rem;font-size:.8rem;cursor:pointer}',
    '.es-comandi button:hover{border-color:var(--gram);color:var(--txt)}',
    '.es-nota{border-left:3px solid var(--warn);background:var(--warnbg);border-radius:8px;padding:.5rem .9rem;margin:-.4rem 0 1rem;font-size:.93rem}',
    '.es-fig{margin:.8rem 0}',
    '.es-fig .leggi{color:var(--muted);font-size:.9rem;margin:.4rem 0 0}',
    '.katex-display{overflow-x:auto;overflow-y:hidden;padding:.2rem 0}',
    'b{color:#fff}'
  ].join('\n');
  document.head.appendChild(css);

  /* Lo stesso scudo del motore dei nuclei (_template-nucleo.html, ramo del 26-11 di Chirone):
     dentro una formula ogni `<` diventa `&lt;`, cosi' `$E<V_0$` non apre un tag e non si
     mangia il resto del paragrafo. Fuori dalle formule l'HTML non si tocca; un segmento che
     contiene `</` non e' una formula ma un dollaro spaiato, e si lascia stare. La regex si
     costruisce con \x24 e \x5c per non sembrare una formula a chi legge il file come testo. */
  var MATH_RE = (function () {
    var D = '\\x24', B = '\\x5c';
    return new RegExp(D + D + '[^]+?' + D + D +
      '|' + B + '\\x28[^]+?' + B + '\\x29' +
      '|' + B + '\\x5b[^]+?' + B + '\\x5d' +
      '|(?<!' + B + ')' + D + '(?:' + B + '[^]|[^' + D + B + '])+?' + D, 'g');
  })();
  function mathSafe(html) {
    if (typeof html !== 'string' || html.indexOf('<') < 0) return html;
    return html.replace(MATH_RE, function (m) {
      return (m.indexOf('<') < 0 || m.indexOf('</') >= 0) ? m : m.replace(/</g, '&lt;');
    });
  }
  function el(tag, cls, html) {
    var d = document.createElement(tag);
    if (cls) d.className = cls;
    if (html !== undefined) d.innerHTML = mathSafe(html);
    return d;
  }
  function pannello(cls, etichetta, corpo, aperto) {
    var d = el('details', cls);
    if (aperto) d.open = true;
    d.appendChild(el('summary', '', etichetta));
    d.appendChild(el('div', 'corpo', corpo));
    return d;
  }

  var foglio = el('div', 'es-foglio');
  var head = el('header', 'es-head');
  head.appendChild(el('h1', '', E.titolo));
  head.appendChild(el('p', 'sub', E.sottotitolo || ''));
  foglio.appendChild(head);

  // indice, per sezione
  var indice = el('nav', 'es-indice');
  (E.sezioni || []).forEach(function (S) {
    var lista = E.esercizi.filter(function (x) { return x.sezione === S.id; });
    if (!lista.length) return;
    indice.appendChild(el('h2', '', S.titolo));
    var ol = el('ol');
    lista.forEach(function (x) {
      ol.appendChild(el('li', '', '<a href="#es-' + x.num + '">' + x.title + '</a>'));
    });
    indice.appendChild(ol);
  });
  foglio.appendChild(indice);

  var figure = [];
  (E.sezioni || []).forEach(function (S) {
    var lista = E.esercizi.filter(function (x) { return x.sezione === S.id; });
    if (!lista.length) return;
    foglio.appendChild(el('h2', 'es-sezione', S.titolo));
    lista.forEach(function (x) {
      var card = el('section', 'es-card');
      card.id = 'es-' + x.num;
      card.appendChild(el('h3', '', x.title));
      card.appendChild(el('div', 'es-meta', x.fonte || ''));
      card.appendChild(el('div', 'es-testo', x.testo));
      if (x.nota) card.appendChild(el('div', 'es-nota', x.nota));
      if (x.serve) card.appendChild(pannello('serve', 'Che cosa serve: le definizioni del corso', x.serve));
      var tutti = [];
      var pre = x.prefisso || 'Indizio';
      (x.indizi || []).forEach(function (I, i) {
        var d = pannello('indizio', '<span class="n">' + pre + ' ' + (i + 1) + ' ·</span>' + I.label, I.body);
        tutti.push(d);
        card.appendChild(d);
      });
      if (x.costruzione) card.appendChild(pannello('costruzione', 'La costruzione completa', x.costruzione));
      if (tutti.length > 1) {
        var cmd = el('div', 'es-comandi');
        var apri = el('button', '', 'apri tutti gli indizi');
        var chiudi = el('button', '', 'chiudi tutto');
        apri.onclick = function () { tutti.forEach(function (d) { d.open = true; }); };
        chiudi.onclick = function () { card.querySelectorAll('details').forEach(function (d) { d.open = false; }); };
        cmd.appendChild(apri); cmd.appendChild(chiudi);
        card.insertBefore(cmd, tutti[0]);
      }
      card.querySelectorAll('[data-figura]').forEach(function (box) {
        figure.push({ box: box, spec: (x.figure || {})[box.getAttribute('data-figura')] });
      });
      foglio.appendChild(card);
    });
  });
  radice.appendChild(foglio);

  // figure: la larghezza si dichiara, non si deduce dal DOM (il box puo' essere chiuso)
  figure.forEach(function (F) {
    if (!F.spec) { F.box.innerHTML = '<i>figura mancante</i>'; return; }
    var w = Math.min(560, (radice.clientWidth || 600) - 60);
    if (F.spec.intro) F.box.appendChild(el('p', 'leggi', F.spec.intro));
    (F.spec.plots || [F.spec]).forEach(function (s) {
      if (s.w === undefined) s.w = w;
      var b = el('div', 'es-fig');
      F.box.appendChild(b);
      if (window.PM_Plot) PM_Plot.render(b, s);
    });
    if (F.spec.leggi) F.box.appendChild(el('p', 'leggi', '<b>Come si legge.</b> ' + F.spec.leggi));
  });

  function typeset() {
    if (window.renderMathInElement) {
      renderMathInElement(radice, { delimiters: [
        { left: '$$', right: '$$', display: true },
        { left: '$', right: '$', display: false }], throwOnError: false });
    } else setTimeout(typeset, 60);
  }
  typeset();
  if (location.hash) {
    var t = document.getElementById(location.hash.slice(1));
    if (t) setTimeout(function () { t.scrollIntoView(); }, 120);
  }
})();
