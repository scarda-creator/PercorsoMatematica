/* migra-esercizi.js — porta gli esercizi di un movimento nella sezione esercizi del suo corso. 2026-11-29.
 *
 * PERCHE' ESISTE
 *   Giuseppe, 2026-11-29: gli esercizi stanno nella sezione esercizi del corso, «not with the
 *   theory», ognuno da solo, con indizi che si mostrano e si nascondono; e quelli che oggi stanno
 *   nelle tappe «Esercizi — tocca a te» dei movimenti devono «ricadere nel secondo dei 3 slot di
 *   ogni corso, teoria esercizi e lavagne».
 *
 * CHE COSA FA, per ogni movimento passato
 *   1. legge il movimento come dato (il file e' il corpo dell'array TAPPE, con R`` = String.raw);
 *   2. trova la tappa il cui titolo comincia con «Esercizi»: deve essere la PENULTIMA e l'ultima
 *      non deve avere asserzioni (altrimenti si ferma: e' un caso da guardare a mano);
 *   3. ogni blocco `esercizio` diventa un esercizio autonomo: titolo, fonte, testo, i passi come
 *      indizi che si aprono e si chiudono, la nota d'esame se c'e'; i percorsi delle figure
 *      vengono riscritti per la pagina del corso;
 *   4. ogni asserzione che puntava alla tappa va con l'esercizio nel cui testo compare la sua
 *      `appare` (se non compare in nessuno, si ferma);
 *   5. dal movimento toglie la tappa e rinumera l'ultima; toglie le asserzioni spostate.
 *   Un blocco che non e' un esercizio dentro la tappa esercizi lo ferma: non si butta niente.
 *
 * USO
 *   node migra-esercizi.js <corso> gd-01 gd-02 ...        prova a secco: dice cosa farebbe
 *   node migra-esercizi.js <corso> gd-01 gd-02 ... --scrivi
 *   La sezione esercizi del corso e' ../<corso>/esercizi-contenuti.js (deve esistere).
 */
const fs = require('fs');
const path = require('path');
const args = process.argv.slice(2);
const SCRIVI = args.includes('--scrivi');
const [corso, ...nomi] = args.filter(a => !a.startsWith('--'));
const DIR = __dirname;
const ESF = path.join(DIR, '..', corso, 'esercizi-contenuti.js');
if (!fs.existsSync(ESF)) { console.error('manca ' + ESF); process.exit(2); }

function leggiTappe(testo) {
  return new Function('R', '"use strict"; return [' + testo + '];')(String.raw);
}
function raw(s) {           // dentro R`...` non possono stare ` ne' ${
  if (s.includes('`') || s.includes('${')) throw new Error('stringa con ` o ${: ' + s.slice(0, 60));
  return 'R`' + s + '`';
}
function figure(s) {        // la pagina del corso sta un piano accanto ai nuclei
  return s.replace(/(src|href)="(?!https?:|\.\.\/|\/|#|data:)([^"]+\.(?:svg|png|jpg|jpeg|gif))"/g, '$1="../nuclei/$2"');
}
function rigaDove(riga) { const m = riga.match(/"dove":\s*"([^"]+)"/); return m ? m[1] : null; }

let es = fs.readFileSync(ESF, 'utf8');
const nuoveSezioni = [], nuoviEsercizi = [], nuoveAsserzioni = [];
const rapporto = [];
let fermati = 0;

for (const nome of nomi) {
  const f = fs.readdirSync(path.join(DIR, 'contenuti')).find(x => x.startsWith(nome + '-') && x.endsWith('.js'));
  if (!f) { console.log(nome + ': file non trovato'); fermati++; continue; }
  const via = path.join(DIR, 'contenuti', f);
  const t = fs.readFileSync(via, 'utf8');
  const crlf = t.includes('\r\n');
  const T = leggiTappe(t);
  const meta = JSON.parse(t.match(/\/\*META([\s\S]*?)META\*\//)[1]);
  const i = T.findIndex(x => /^Esercizi/.test(x.title));
  if (i < 0) { console.log(nome + ': nessuna tappa Esercizi'); continue; }
  const NN = T[i].num, ultima = T[T.length - 1];
  const blocco = t.match(/\/\*CONTROLLO([\s\S]*?)CONTROLLO\*\//);
  const righe = blocco ? blocco[1].split(/\r?\n/) : [];
  const ass = righe.filter(r => /^\s*\{/.test(r));
  if (i !== T.length - 2) { console.log(nome + ': la tappa Esercizi non e\' la penultima — a mano'); fermati++; continue; }
  if (ass.some(r => rigaDove(r) === ultima.num)) { console.log(nome + ': l\'ultima tappa ha asserzioni — a mano'); fermati++; continue; }
  const altri = T[i].blocchi.filter(b => !['esercizio', 'plot', 'collaudo'].includes(b.t));
  if (altri.length) { console.log(nome + ': nella tappa Esercizi ci sono blocchi ' + altri.map(b => b.t).join(',') + ' — a mano'); fermati++; continue; }

  // 3. gli esercizi. Un `plot` illustra l'esercizio che lo precede e ne diventa un indizio
  //    (la figura si apre e si chiude come gli altri); un `collaudo` diventa una scheda di
  //    domande, con le risposte una per una.
  const schede = [];
  let nes = 0, nfig = 0, errore = null;
  for (const b of T[i].blocchi) {
    if (b.t === 'esercizio') {
      nes++;
      schede.push({ num: nome + '-' + nes, b, titolo: (b.title || '').replace(/^\s*\d+\s*·\s*/, ''),
                    indizi: (b.steps || []).map(s => ({ label: s.label, body: s.body })), figure: {} });
    } else if (b.t === 'plot') {
      const s = schede[schede.length - 1];
      if (!s || s.collaudo) { errore = 'figura senza esercizio prima'; break; }
      const id = 'f' + (++nfig);
      s.figure[id] = b;
      s.indizi.push({ label: 'La figura: ' + (b.title || ''), body: '<div data-figura="' + id + '"></div>' });
    } else {
      const dom = (b.html || '').match(/<li>[\s\S]*?<\/li>/g) || [];
      const ris = (b.sol || '').match(/<li>[\s\S]*?<\/li>/g) || [];
      const coppie = dom.length && dom.length === ris.length;
      schede.push({ num: nome + '-c', b, collaudo: true, titolo: (b.title || 'Controlla di aver capito'),
                    indizi: coppie ? ris.map((r, k) => ({ label: 'domanda ' + (k + 1), body: r.replace(/^<li>|<\/li>$/g, '') })) : [],
                    costruzione: coppie ? null : b.sol, figure: {} });
    }
  }
  if (errore) { console.log(nome + ': ' + errore + ' — a mano'); fermati++; continue; }
  const esercizi = schede.map(s => {
    const b = s.b;
    const figJS = Object.keys(s.figure).length ? '  figure:{\n' + Object.entries(s.figure).map(([id, p]) =>
      '   ' + id + ':{' + (p.intro ? 'intro:' + raw(figure(p.intro)) + ', ' : '') + (p.leggi ? 'leggi:' + raw(figure(p.leggi)) + ', ' : '') +
      'plots:' + JSON.stringify(p.plots || [p]) + '}').join(',\n') + '\n  },' : null;
    const tutto = [b.title, b.testo || b.html || '', ...s.indizi.map(x => x.label + ' ' + x.body), b.nota || '', b.sol || '',
                   ...Object.values(s.figure).map(p => (p.intro || '') + ' ' + (p.leggi || '') + ' ' + (p.title || ''))].join('\n');
    return {
      num: s.num, testoTutto: tutto,
      js: [
        "{ num:'" + s.num + "', sezione:'" + nome + "',",
        '  title:' + raw(s.collaudo ? s.titolo + ' — ' + nome : s.titolo) + ',',
        '  fonte:' + raw(s.collaudo ? 'domande di controllo sul movimento ' + nome : (b.src ? b.src + ' · ' : '') + 'dal movimento ' + nome) + ',',
        s.collaudo ? "  prefisso:'Risposta'," : null,
        '  testo:' + raw(figure(b.testo || b.html || '')) + ',',
        b.nota ? '  nota:' + raw(figure(b.nota)) + ',' : null,
        s.indizi.length ? '  indizi:[\n' + s.indizi.map(x => '   {label:' + raw(x.label) + ', body:' + raw(figure(x.body)) + '}').join(',\n') + '\n  ],' : null,
        (s.costruzione || (!s.collaudo && b.sol)) ? '  costruzione:' + raw(figure(s.costruzione || b.sol)) + ',' : null,
        figJS,
        '},'
      ].filter(Boolean).join('\n')
    };
  });
  // 4. le asserzioni
  const spostate = ass.filter(r => rigaDove(r) === NN);
  let orfane = 0;
  for (const r of spostate) {
    const a = JSON.parse(r.trim().replace(/,$/, ''));
    const cerca = a.appare || a.vale;
    const e = esercizi.find(x => cerca && x.testoTutto.includes(cerca));
    if (!e) { orfane++; console.log('   ' + nome + ': asserzione senza esercizio — ' + String(cerca).slice(0, 60)); continue; }
    nuoveAsserzioni.push(r.trim().replace(/,$/, '').replace(/"dove":\s*"[^"]+"/, '"dove": "' + e.num + '"'));
  }
  if (orfane) { console.log(nome + ': ' + orfane + ' asserzioni senza esercizio — a mano'); fermati++; continue; }
  nuoveSezioni.push("    { id: '" + nome + "', titolo: " + JSON.stringify(nome + ' · ' + meta.nome.split(':')[0]) + ' }');
  esercizi.forEach(e => nuoviEsercizi.push(e.js));

  // 5. il movimento senza la tappa
  const eol = crlf ? '\r\n' : '\n';
  let u = t.replace(/\r\n/g, '\n');
  const a0 = u.indexOf("\n{ num:'" + NN + "'"), a1 = u.indexOf("\n{ num:'" + ultima.num + "'");
  if (a0 < 0 || a1 < 0) throw new Error(nome + ': tappe non trovate nel testo');
  // la riga di commento che precede ogni tappa va via con la sua tappa
  const inizio = (s, k) => { const p = s.lastIndexOf('\n', k - 1); return /^\/\*[^\n]*\*\/\s*$/.test(s.slice(p + 1, k)) ? p : k; };
  u = u.slice(0, inizio(u, a0)) + u.slice(inizio(u, a1));
  u = u.replace("\n{ num:'" + ultima.num + "'", "\n{ num:'" + NN + "'");
  u = u.replace(new RegExp('(/\\*[- ]*)' + ultima.num + '( ·)'), '$1' + NN + '$2');
  if (blocco) {
    const tenute = ass.filter(r => rigaDove(r) !== NN).map(r => r.replace(/,\s*$/, ''));
    u = u.replace(/\/\*CONTROLLO[\s\S]*?CONTROLLO\*\//, '/*CONTROLLO\n[\n' + tenute.join(',\n') + '\n]\nCONTROLLO*/');
  }
  rapporto.push(`${nome}: tappa ${NN} tolta (${esercizi.length} esercizi, ${spostate.length} asserzioni), «${ultima.title.slice(0, 30)}» ${ultima.num}→${NN}`);
  if (SCRIVI) fs.writeFileSync(via, u.replace(/\n/g, eol));
}

// la sezione esercizi: sezioni nuove in testa, esercizi e asserzioni in coda
if (nuoviEsercizi.length) {
  es = es.replace(/(\n  sezioni: \[\n)/, '$1' + nuoveSezioni.join(',\n') + ',\n');
  es = es.replace(/\n  \]\n\};\s*$/, '\n\n' + nuoviEsercizi.join('\n\n') + '\n\n  ]\n};\n');
  if (nuoveAsserzioni.length) es = es.replace(/\n\]\nCONTROLLO\*\//, ',\n ' + nuoveAsserzioni.join(',\n ') + '\n]\nCONTROLLO*/');
  if (SCRIVI) fs.writeFileSync(ESF, es);
}
rapporto.forEach(r => console.log(r));
console.log(`\n${SCRIVI ? 'SCRITTO' : 'PROVA A SECCO'} — movimenti migrati ${rapporto.length}, fermati ${fermati}, esercizi ${nuoviEsercizi.length}, asserzioni ${nuoveAsserzioni.length}`);
