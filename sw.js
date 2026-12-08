/* sw.js — service worker di Tengri (Dedalo, 2026-07-21).
 * Scopo: rendere l'app installabile e usabile OFFLINE (treno, aula, metro).
 * Strategia (dal 2026-12-08, v9): network-first per tutto cio' che sta su questo sito,
 * con la cache come rete di salvataggio offline; cache-first solo per le librerie
 * esterne, che portano la versione nell'indirizzo.
 * I progressi NON passano di qui: vivono in localStorage, non nella cache.
 */
/* VER alzato a 'tengri-v7' il 2026-09-20 col battesimo della casa: le pagine di
   primo livello sono cache-first, e senza questo salto chi ha gia' l'app installata
   avrebbe continuato a leggere il nome vecchio dalla copia in cache.

   VER alzato a 'tengri-v8' il 2026-10-08, e stavolta il salto da solo non bastava.
   Il 07-10 ho riparato i pop-up di tutti i nuclei, pubblicato, e verificato alla
   fonte che il sito servisse le pagine nuove. Per Giuseppe non funzionava lo stesso:
   l'app installata gli serviva la copia in cache, e la mia prova girava su file://
   dove un service worker non esiste. Verde sul disco, vecchio sul suo schermo.
   La causa vera non e' questa versione mancata: e' la riga qui sotto che diceva «i
   nuclei sono scritti una volta e non cambiano». Non e' piu' vero da settembre — la
   coda notturna li riscrive, e io ne ho rimontati settantaquattro in un colpo.

   VER alzato a 'tengri-v9' il 2026-12-08: il terzo caso, e lo stesso difetto ancora.
   Giuseppe: «prima mi diceva error 404 page not found». I tasti «movimento precedente /
   successivo» li scrive nav-tengri.js, che sta nella radice e quindi NON era fra i file
   vivi: era cache-first. Il 404 di quei tasti era stato riparato l'11-10, tre giorni dopo
   l'ultimo salto di VER, e chi aveva gia' in cache la barra vecchia ha continuato a
   ricevere i link rotti per due mesi, mentre il sito serviva la barra giusta (provati
   sul sito tutti i 240 link: nessuno rotto). Due volte prima di questa la cura e' stata
   aggiungere un'eccezione alla lista dei vivi, e la volta dopo mancava il file nuovo.
   Ora la lista non c'e' piu': tutto cio' che sta su questo sito e' vivo, e cache-first
   resta solo per le librerie esterne, che hanno la versione scritta nell'indirizzo e
   quindi non cambiano davvero. Il salto di VER butta la cache con la barra vecchia. */
var VER = 'tengri-v9';
var BASE = [
  './',
  'index.html',
  'percorso-app.html',
  'nuclei-indice.js',
  'mappa-percorso.html',
  'geometria/',
  'nuclei/motore-plot.js',
  'nuclei/progresso.js',
  'nuclei/esame-tag.js',
  'https://cdn.jsdelivr.net/npm/katex@0.16.9/dist/katex.min.css',
  'https://cdn.jsdelivr.net/npm/katex@0.16.9/dist/katex.min.js',
  'https://cdn.jsdelivr.net/npm/katex@0.16.9/dist/contrib/auto-render.min.js'
];

self.addEventListener('install', function (e) {
  e.waitUntil(
    caches.open(VER).then(function (c) {
      // addAll fallisce tutto se un solo file manca: qui i singoli add sono tolleranti
      return Promise.all(BASE.map(function (u) {
        return c.add(new Request(u, { mode: u.indexOf('http') === 0 ? 'no-cors' : 'same-origin' })).catch(function () {});
      }));
    }).then(function () { return self.skipWaiting(); })
  );
});

/* Le pagine dei movimenti gia' aperte si ricaricano da sole quando entra un worker
   nuovo (2026-12-08). Senza questo passo, buttare la cache vecchia non bastava: la
   pagina aperta nel momento dell'aggiornamento aveva gia' in memoria la barra vecchia,
   e il primo clic su «movimento precedente» dava ancora 404. Giuseppe l'ha visto in
   Chrome subito dopo la pubblicazione della v9. Si ricaricano solo i movimenti, dove
   stanno i tasti fra i movimenti; i quiz no, perche' una ricarica a meta' farebbe
   perdere la domanda in corso. Succede una volta per worker nuovo, quindi non gira
   in tondo.
   La ricarica parte FUORI da waitUntil, e non e' un dettaglio: la prima stesura la
   metteva dentro, e la pagina restava appesa per sempre. La ricarica e' una richiesta
   che passa da questo worker, il worker non serve richieste finche' non ha finito di
   attivarsi, e l'attivazione aspettava la ricarica. Visto in prova il 08-12, prima di
   pubblicare. */
self.addEventListener('activate', function (e) {
  var pronto = caches.keys().then(function (k) {
    return Promise.all(k.filter(function (x) { return x !== VER; }).map(function (x) { return caches.delete(x); }));
  }).then(function () { return self.clients.claim(); });
  e.waitUntil(pronto);
  pronto.then(function () { return self.clients.matchAll({ type: 'window' }); })
    .then(function (aperte) {
      aperte.forEach(function (c) {
        if (c.navigate && new URL(c.url).pathname.indexOf('/nuclei/') >= 0) {
          c.navigate(c.url).catch(function () {});
        }
      });
    }).catch(function () {});
});

self.addEventListener('fetch', function (e) {
  var req = e.request;
  if (req.method !== 'GET') return;

  // CIÒ CHE CAMBIA DA SOLO: prima la rete, con la cache come rete di salvataggio.
  // Perché (29-08-2026, quando i quiz sono stati riuniti sotto il percorso): i quiz
  // crescono OGNI NOTTE — Analisi Vettoriale è passata da 370 a 521 domande in un
  // mese. Con la strategia cache-first, il primo quiz aperto sul telefono restava
  // congelato per sempre: le domande nuove esistevano sul sito e non arrivavano mai
  // a chi le deve studiare, a meno di alzare VER a mano dopo ogni notte. Cioè
  // esattamente il difetto che `pubblica-quiz.py` esiste per impedire, spostato di
  // un passo più in là — dal server al telefono.
  // I NUCLEI STANNO QUI DENTRO dal 2026-10-08, e prima no. La riga di prima diceva
  // che «sono scritti una volta e non cambiano»: era vero a luglio, quando il
  // percorso era finito e fermo. Da settembre la coda notturna li riscrive — P1, P2,
  // P4 e P6 hanno rifatto decine di movimenti — e il 07-10 ne ho rimontati 74 in un
  // colpo per riparare i pop-up. Con la cache-first, ogni nucleo gia' aperto restava
  // congelato sul telefono di Giuseppe FINO AL PROSSIMO salto di VER fatto a mano:
  // cioe' il lavoro arrivava sul sito e non a lui, che e' lo stesso difetto che
  // `pubblica-quiz.py` esiste per impedire, spostato di un passo piu' in la'.
  // Offline non si perde niente: se la rete manca si serve la copia in cache, come
  // prima. Si paga una richiesta di rete quando la rete c'e'.
  // Dal 2026-12-08 (v9) qui non c'e' piu' un elenco dei file vivi: la barra, le pagine
  // della radice e quelle dei corsi cambiano anche loro, e ogni file dimenticato
  // nell'elenco restava fermo sul telefono. Vivo e' tutto cio' che sta sul nostro sito.
  var vivo = new URL(req.url, self.location.href).origin === self.location.origin;
  if (vivo) {
    e.respondWith(
      fetch(req).then(function (r) {
        // In cache solo le risposte intere e riuscite: un 404 messo in cache verrebbe
        // servito offline al posto della pagina, e un pezzo di video (206) la cache
        // lo rifiuta.
        if (r && r.status === 200) {
          var copia = r.clone();
          caches.open(VER).then(function (c) { return c.put(req, copia); }).catch(function () {});
        }
        return r;
      }).catch(function () { return caches.match(req); })
    );
    return;
  }

  // tutto il resto: cache-first, e ciò che si scarica finisce in cache per la volta dopo
  e.respondWith(
    caches.match(req).then(function (hit) {
      if (hit) return hit;
      return fetch(req).then(function (r) {
        if (r && (r.status === 200 || r.type === 'opaque')) {
          var copia = r.clone();
          caches.open(VER).then(function (c) { c.put(req, copia); });
        }
        return r;
      }).catch(function () { return caches.match('percorso-app.html'); });
    })
  );
});
