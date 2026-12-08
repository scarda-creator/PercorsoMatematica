/* nav-tengri.js — la barra che tiene insieme la casa. Dedalo, 2026-09-19.
 *
 * PERCHE' ESISTE
 *   I 66 nuclei non avevano un solo link: ne' alla home, ne' al movimento accanto.
 *   Si arrivava a `nuclei/em-14-relativita.html` e da li' l'unica via d'uscita era il
 *   tasto indietro del browser - che dalla schermata Home dell'app installata non
 *   c'e'. Giuseppe: «vorrei innanzitutto aggiungessi i pulsanti di avanti e indietro
 *   tra home, percorso, mappa eccetera».
 *
 * COME
 *   Un file solo, incluso da ogni pagina, che si inietta da se'. Niente da ricordarsi
 *   quando si aggiunge una pagina: si aggiunge lo script e la barra c'e'.
 *   - le due frecce usano la history VERA del browser, non una finta pila interna:
 *     cosi' funzionano anche i gesti del telefono e il tasto indietro di sistema;
 *   - dentro un nucleo compaiono anche «movimento precedente / successivo» DELLO
 *     STESSO CAMPO, letti da `nuclei-indice.js`: l'ordine non e' scritto qui, e
 *     quindi non puo' andare fuori sincrono con l'indice;
 *   - se la pagina ha gia' una sua barra appiccicata in alto (i quiz ce l'hanno),
 *     questa si fa da parte e resta statica invece di coprirla.
 */
(function () {
  if (window.__TGN__) return;
  window.__TGN__ = true;

  /* Dove sono: i nuclei stanno un piano sotto, come le cartelle dei corsi.
   *
   * RIPARATO il 2026-10-11 (run notturno, costruendo Topologia). Qui c'era un ELENCO A
   * MANO delle cartelle che stanno un piano sotto, e tre corsi non vi erano mai stati
   * aggiunti: `astrofisica`, `meccanica-quantistica`, `topologia`. Su quelle tre case
   * la barra calcolava `base = ""` e mandava ogni voce DENTRO la cartella del corso
   * invece che nella radice — tutti i link rotti, e rotti in silenzio, perche' nessuna
   * macchina leggeva questo elenco.
   *
   * Il guasto non e' la dimenticanza: e' l'elenco. Ora la profondita' non si indovina e
   * non si enumera, si LEGGE dove e' scritta per forza — nell'attributo `src` con cui
   * questa pagina ha caricato questo script, che e' `../nav-tengri.js` un piano sotto e
   * `nav-tengri.js` nella radice. Il prefisso di quel src *e'* `base`, per costruzione:
   * se il link alla barra funziona, funzionano anche i link che la barra scrive.
   * Aggiungere un corso non richiede piu' di toccare questo file. */
  var p = location.pathname.replace(/\\/g, "/");
  var mio = document.currentScript ? (document.currentScript.getAttribute("src") || "") : null;
  // Fallback per il caso in cui lo script sia iniettato e `currentScript` sia nullo:
  // li' non c'e' un src da leggere, e la sola cosa nota e' che i nuclei stanno sotto.
  var base = mio === null ? (/\/nuclei\//.test(p) ? "../" : "")
                          : mio.replace(/nav-tengri\.js.*$/, "");
  var sotto = base !== "";
  var dentroNucleo = /\/nuclei\/[^/]+\.html$/.test(p);

  /* LE VOCI, riviste il 2026-10-02 su direttiva di Giuseppe.
   *
   * «e' importante che tu aggiunga un tasto home per tornare subito nella pagina
   * iniziale, che avra' in alto lo scaffale e in basso la mappa.»
   *
   * Tre cambiamenti, e il primo e' il piu' importante: **la prima voce si chiama Home
   * e si vede sempre**, anche quando sei nella pagina in cui porta. Prima si chiamava
   * «Scaffale» e, trovandosi nella home, diventava un `<b>` non cliccabile: giusto per
   * un menu, sbagliato per un tasto di ritorno — chi e' dentro un nucleo e vuole uscire
   * cerca la parola «home», non il nome della stanza.
   *
   * «Percorso» esce: Giuseppe lo ha dichiarato obsoleto lo stesso giorno, perche'
   * l'unita' di organizzazione e' la materia e non il movimento di un percorso unico.
   * La pagina resta sul disco e raggiungibile per URL finche' la ragnatela non e'
   * finita — si ritira un indirizzo quando c'e' dove mandare chi lo apriva, non prima
   * (e' la lezione dei tre indirizzi dei quiz, ritirati il 29-08).
   *
   * «Mappa» e «Rotte» sono due voci per una cosa sola e vanno fuse nella ragnatela
   * con la tesi al centro. Finche' quella non c'e', restano entrambe. */
  /* AGGIORNATO IL 2026-10-05: «Mappa» e «Rotte» erano due voci per una cosa sola, e la
   * ragnatela le ha fuse. Ora la barra ha tre voci e non quattro. Le due pagine vecchie
   * restano sul disco e raggiungibili per URL — un indirizzo si ritira quando c'e' dove
   * mandare chi lo apriva, e ora c'e': la lezione dei tre indirizzi dei quiz, 29-08. */
  var VOCI = [
    ["Home", "index.html"],
    ["Ragnatela", "ragnatela.html"],
    ["Stato", "stato.html"]
  ];

  var css = document.createElement("style");
  css.textContent = [
    ".tgn{display:flex;align-items:center;gap:6px;flex-wrap:wrap;padding:8px 14px;",
    "  background:rgba(12,16,22,.94);border-bottom:1px solid #2b333d;z-index:9999;",
    "  font:14px/1.4 system-ui,-apple-system,'Segoe UI',Roboto,sans-serif;color:#eef3f8}",
    ".tgn.appesa{position:sticky;top:0;backdrop-filter:blur(8px)}",
    ".tgn b,.tgn a,.tgn button{background:#161b22;border:1px solid #2b333d;color:#eef3f8;",
    "  border-radius:9px;padding:5px 11px;font-size:.85rem;cursor:pointer;text-decoration:none;",
    "  font-weight:500;transition:.14s;display:inline-flex;align-items:center;gap:5px}",
    ".tgn a:hover,.tgn button:hover{border-color:#5eead4;color:#fff}",
    ".tgn b{border-color:#5eead4;color:#5eead4;cursor:default}",
    /* La casa si riconosce senza leggerla: bordo acceso e il glifo della casetta.
       Serve dentro un nucleo, dove la barra ha dieci voci e si cerca l'uscita. */
    ".tgn a.casa{border-color:#5eead4;color:#5eead4;font-weight:600}",
    ".tgn a.casa:hover{background:#13302c;color:#fff}",
    /* Il marchio: non e' un bottone, e' il nome della casa. Nessun bordo, nessun
       riquadro - e sparisce sotto i 420px, dove ogni pixel serve alle voci. */
    ".tgn .marchio{background:none;border:0;padding:0 10px 0 4px;color:#5eead4;",
    "  font:600 .95rem/1 Georgia,'Times New Roman',serif;letter-spacing:.14em;",
    "  text-transform:uppercase;cursor:default;user-select:none}",
    "@media(max-width:420px){.tgn .marchio{display:none}}",
    ".tgn .sp{flex:1;min-width:8px}",
    /* RIPARATO il 2026-12-08 (Giuseppe: «aggiustare il pulsante per cambiare tra i
       movimenti»). Il bottone e' inline-flex, e su un contenitore flex `text-overflow`
       non agisce: il testo veniva tagliato a secco al bordo, senza puntini, e la freccia
       del «successivo», che sta in fondo, finiva fuori dal bottone. I due bottoni
       sembravano uguali. Ora la freccia e' un pezzo a se' che non si stringe mai, e
       solo il titolo si accorcia, con i puntini. */
    ".tgn .vicini{display:flex;gap:6px;min-width:0}",
    ".tgn .vicini a{max-width:min(40vw,340px);min-width:0}",
    ".tgn .vicini .fr{flex:none;font-weight:700}",
    ".tgn .vicini .tt{min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}",
    /* Sul telefono i due bottoni vanno su una riga loro, meta' larghezza ciascuno: il
       precedente a sinistra, il successivo a destra, anche quando c'e' solo lui. */
    "@media(max-width:640px){.tgn .vicini{width:100%;order:9}",
    "  .tgn .vicini a{flex:0 1 calc(50% - 3px);max-width:none}",
    "  .tgn .vicini a.succ{justify-content:flex-end;margin-left:auto}}"
  ].join("");
  document.head.appendChild(css);

  var bar = document.createElement("div");
  bar.className = "tgn";
  var qui = p.split("/").pop() || "index.html";
  bar.innerHTML =
    '<span class="marchio" title="Tengri — la casa dello studio">Tengri</span>' +
    '<button data-tgn="back" title="Indietro">&#8592;</button>' +
    '<button data-tgn="fwd" title="Avanti">&#8594;</button>' +
    VOCI.map(function (v, i) {
      /* La Home resta un LINK sempre, anche quando sei gia' li': e' un tasto di
         ritorno, non una voce di menu. Le altre diventano in grassetto quando sei
         nella loro pagina, che e' il modo giusto di dire «sei qui». */
      var ci_sono = !sotto && v[1] === qui;
      if (ci_sono && i > 0) return "<b>" + v[0] + "</b>";
      return '<a class="' + (i === 0 ? "casa" : "") + '" href="' + base + v[1] + '">'
        + (i === 0 ? "&#8962; " : "") + v[0] + "</a>";
    }).join("") +
    '<span class="sp"></span><span class="vicini" id="tgn-vicini"></span>';

  function attacca() {
    document.body.insertBefore(bar, document.body.firstChild);
    bar.querySelector('[data-tgn="back"]').onclick = function () { history.back(); };
    bar.querySelector('[data-tgn="fwd"]').onclick = function () { history.forward(); };
    /* Se la pagina ha gia' qualcosa di appiccicato in alto - l'HUD dei quiz - la
       nostra barra resta statica: due barre sovrapposte nascondono quella sotto,
       e quella sotto e' l'unica che conta mentre si risponde. */
    var scontro = false;
    var figli = document.body.children;
    for (var i = 1; i < Math.min(figli.length, 25); i++) {
      var s = getComputedStyle(figli[i]);
      if ((s.position === "sticky" || s.position === "fixed") && parseFloat(s.top || "999") < 60) {
        scontro = true; break;
      }
    }
    if (!scontro) bar.classList.add("appesa");
    if (dentroNucleo) vicini();
  }

  /* I due movimenti accanto, dentro lo stesso campo. */
  function vicini() {
    function disegna() {
      var IDX = window.PM_INDICE;
      if (!IDX || !IDX.nuclei) return;
      var file = "nuclei/" + (p.split("/").pop());
      var io_ = -1;
      for (var i = 0; i < IDX.nuclei.length; i++) {
        if ((IDX.nuclei[i].file || "").replace(/\\/g, "/") === file) { io_ = i; break; }
      }
      if (io_ < 0) return;
      var mov = IDX.nuclei[io_].mov;
      var stesso = IDX.nuclei.filter(function (n) {
        return n.mov === mov && (n.file || "").indexOf("nuclei/") === 0;
      });
      var k = stesso.indexOf(IDX.nuclei[io_]);
      var box = document.getElementById("tgn-vicini");
      var h = "";
      // NESSUN `base` qui, e il perche' va detto perche' e' il contrario della riga
      // sotto: queste due voci portano a un nucleo FRATELLO, cioe' a un file nella
      // stessa cartella di quello che si sta leggendo. `base` vale `../` dentro un
      // nucleo, e sommandolo si otteneva `../tp-02-....html`, cioe' la radice di
      // percorso-matematica, dove nessun nucleo e' mai stato: «movimento precedente» e
      // «successivo» erano 404 in OGNI nucleo di OGNI corso. Trovato e riparato il
      // 2026-10-11. `nuclei-indice.js`, poco sotto, sta davvero un piano su: li' `base`
      // ci vuole, ed e' quel contrasto a rendere sbagliato l'uso qui.
      if (k > 0) {
        h += '<a class="prec" href="' + stesso[k - 1].file.split("/").pop() +
             '" title="Movimento precedente: ' + testo(stesso[k - 1].titolo) + '">' +
             '<span class="fr">&#8592;</span><span class="tt">' +
             breve(stesso[k - 1].titolo) + "</span></a>";
      }
      if (k >= 0 && k < stesso.length - 1) {
        h += '<a class="succ" href="' + stesso[k + 1].file.split("/").pop() +
             '" title="Movimento successivo: ' + testo(stesso[k + 1].titolo) + '">' +
             '<span class="tt">' + breve(stesso[k + 1].titolo) +
             '</span><span class="fr">&#8594;</span></a>';
      }
      box.innerHTML = h;
    }
    if (window.PM_INDICE) return disegna();
    var s = document.createElement("script");
    s.src = base + "nuclei-indice.js";
    s.onload = disegna;
    document.head.appendChild(s);
  }

  /* I titoli portano la numerazione davanti («7 — Residui: ...»): nella barra basta
     quella e la prima manciata di parole, il resto sta nel tooltip. Quanto ne entra lo
     decide la larghezza del bottone (i puntini li mette il CSS), non un conto di
     caratteri: il taglio a 42 caratteri piu' la freccia sforava comunque il bottone. */
  function testo(t) { return String(t || "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/"/g, "&quot;"); }
  function breve(t) {
    t = String(t || "");
    var i = t.indexOf(":");
    if (i > 0 && i < 60) t = t.slice(0, i);
    return testo(t);
  }

  if (document.body) attacca();
  else document.addEventListener("DOMContentLoaded", attacca);
})();
