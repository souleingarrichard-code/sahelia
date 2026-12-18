/* Moteur : partie sauvegardée, sons, musique, fenêtres, effets */
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const R = n => Math.floor(Math.random() * n), un = a => a[R(a.length)];
const mele = a => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = R(i + 1); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const esc = s => String(s).replace(/[&<>"']/g, c => '&#' + c.charCodeAt(0) + ';');
const jour = (n = 0) => { const d = new Date(); d.setDate(d.getDate() + n); return d.getFullYear() * 10000 + (d.getMonth() + 1) * 100 + d.getDate(); };
const graine = s => { let h = 2166136261; for (const c of String(s)) h = Math.imul(h ^ c.charCodeAt(0), 16777619); return () => { h = Math.imul(h ^ h >>> 15, 2246822507); h = Math.imul(h ^ h >>> 13, 3266489909); return ((h ^= h >>> 16) >>> 0) / 4294967296; }; };
const s1 = n => n > 1 ? 's' : '';

/* ---------- typographie française ---------- */
const typo = s => s.replace(/(\S) ([:;?!»%])(?=[\s.,)]|$)/g, '$1\u00a0$2').replace(/« /g, '«\u00a0').replace(/(\p{L})'(?=[\p{L}\p{N}«])/gu, '$1’').replace(/(\p{L})-(?=(?:on|tu|il|elle|ce|je|nous|vous|ils|elles|moi|toi|le|la|les|en|y|t|là)(?!\p{L}))/gu, '$1-\u2060');
const soigne = r => { const w = document.createTreeWalker(r, 4), l = []; while (w.nextNode()) l.push(w.currentNode); for (const n of l) { if (n.parentElement?.closest('.code,.mono,textarea,input,script,style')) continue; const t = typo(n.data); if (t !== n.data) n.data = t; } };
new MutationObserver(l => { for (const m of l) for (const n of m.addedNodes) if (n.nodeType === 1) soigne(n); }).observe(document.documentElement, { childList: true, subtree: true });

/* ---------- la partie ---------- */
const CLE_S = 'gardiens-sahelia';
const NEUF = () => ({ v: 2, xp: 0, stars: {}, cards: {}, todo: {}, name: '', av: { skin: 2, hat: 'court', hc: 1, hair: 0, coat: 0, acc: '', bg: 1, barbe: 0 }, goal: 80, duel: {}, coins: 20, own: [], set: { th: 'nuit', sfx: .7, mus: .35, vib: true, fs: 1, anim: true, timer: 1, lettre: true }, day: { d: 0, xp: 0, c: {}, pris: {}, defi: 0 }, hist: {}, streak: { n: 0, best: 0, last: 0 }, rec: {}, badges: {}, err: [], lu: {}, tot: { ok: 0, ko: 0 }, accuse: '', intro: 0, raz: 0, upd: 0 });
const nb = (x, d = 0) => Number.isFinite(+x) ? +x : d, ob = x => x && typeof x === 'object' && !Array.isArray(x) ? x : {};
const lisible = o => {
  o = ob(o); const n = NEUF(), num = (src, f = x => nb(x)) => Object.fromEntries(Object.entries(ob(src)).map(([k, v]) => [k, f(v)]));
  n.xp = nb(o.xp); n.stars = num(o.stars, x => Math.max(0, Math.min(3, nb(x)))); n.todo = num(o.todo, Boolean); n.duel = num(o.duel, x => x ? 1 : 0); n.hist = num(o.hist); n.rec = num(o.rec); n.badges = num(o.badges); n.lu = num(o.lu, x => x ? 1 : 0);
  for (const [k, c] of Object.entries(ob(o.cards))) if (QZ[k]) n.cards[k] = { b: Math.min(5, Math.max(1, nb(c?.b, 1))), d: nb(c?.d), s: nb(c?.s) };
  n.name = String(o.name || '').slice(0, 16); n.goal = [40, 80, 150].includes(+o.goal) ? +o.goal : 80; n.coins = Math.max(0, nb(o.coins, 20)); n.own = Array.isArray(o.own) ? [...new Set(o.own.map(String))] : [];
  const a = ob(o.av); for (const k in n.av) if (a[k] !== undefined) n.av[k] = typeof n.av[k] === 'number' ? nb(a[k]) : String(a[k]);
  if (!HATS[n.av.hat]) n.av.hat = 'court'; n.av.skin %= PEAU.length; n.av.coat %= TENUE.length; n.av.hc %= TENUE.length; n.av.bg %= FOND.length; n.av.hair %= CHEV.length;
  const t = ob(o.set); for (const k in n.set) if (t[k] !== undefined) n.set[k] = typeof n.set[k] === 'number' ? nb(t[k]) : typeof n.set[k] === 'boolean' ? !!t[k] : String(t[k]);
  if (!THEMES.some(x => x[0] === n.set.th)) n.set.th = 'nuit';
  if (o.v !== 2 && o.snd === false) { n.set.sfx = 0; n.set.mus = 0; }
  const d = ob(o.day); n.day = { d: nb(d.d), xp: nb(d.xp), c: num(d.c), pris: num(d.pris, x => x ? 1 : 0), defi: nb(d.defi) };
  const s = ob(o.streak); n.streak = { n: nb(s.n), best: nb(s.best), last: nb(s.last) }; const q = ob(o.tot); n.tot = { ok: nb(q.ok), ko: nb(q.ko) };
  n.err = Array.isArray(o.err) ? o.err.map(Number).filter(k => QZ[k]).slice(-40) : []; n.accuse = String(o.accuse || ''); n.intro = nb(o.intro); n.raz = nb(o.raz); n.upd = nb(o.upd); return n;
};
/* réunit deux parties sans jamais perdre de progrès */
const reunir = (x, y) => {
  if (x.raz !== y.raz) return lisible(x.raz > y.raz ? x : y); /* une remise à zéro ou une restauration l'emporte */
  const [a, b] = x.upd >= y.upd ? [x, y] : [y, x], n = lisible(a), mx = (p, q) => { const r = { ...q }; for (const k in p) r[k] = Math.max(p[k], r[k] ?? 0); return r; };
  n.xp = Math.max(a.xp, b.xp); n.stars = mx(a.stars, b.stars); n.duel = mx(a.duel, b.duel); n.hist = mx(a.hist, b.hist); n.rec = mx(a.rec, b.rec); n.badges = mx(a.badges, b.badges); n.lu = mx(a.lu, b.lu);
  n.todo = { ...b.todo, ...a.todo }; n.own = [...new Set([...a.own, ...b.own])]; n.coins = a.xp >= b.xp ? a.coins : b.coins; n.cards = { ...a.cards }; for (const k in b.cards) if (!n.cards[k] || b.cards[k].s > n.cards[k].s) n.cards[k] = b.cards[k];
  n.tot = { ok: Math.max(a.tot.ok, b.tot.ok), ko: Math.max(a.tot.ko, b.tot.ko) }; n.streak.best = Math.max(a.streak.best, b.streak.best); if (b.streak.last > a.streak.last) n.streak = { ...b.streak, best: n.streak.best };
  if (!n.name && b.name) { n.name = b.name; n.av = b.av; n.goal = b.goal; } n.accuse = a.accuse || b.accuse; n.intro = Math.max(a.intro, b.intro); if (b.day.d === a.day.d) n.day = { d: a.day.d, xp: Math.max(a.day.xp, b.day.xp), c: mx(a.day.c, b.day.c), pris: mx(a.day.pris, b.day.pris), defi: Math.max(a.day.defi, b.day.defi) };
  return n;
};
const canon = o => JSON.stringify(o, (k, v) => v && typeof v === 'object' && !Array.isArray(v) ? Object.fromEntries(Object.entries(v).sort(([p], [q]) => p < q ? -1 : 1)) : v);
let S = NEUF(); try { const o = JSON.parse(localStorage.getItem(CLE_S)); if (o) S = lisible(o); } catch (e) {}

/* sauvegarde : sur l'appareil tout de suite, sur le compte une à la fois */
let ref = null, sale = false, envoi = false, tEnvoi = 0, etat = 'local', nuageOk; const nuage = new Promise(r => nuageOk = r);
const dire = e => { etat = e; const x = $('#etat'); if (x) x.textContent = ETATS[e]; };
const ETATS = { local: 'Partie gardée sur cet appareil.', envoi: 'Enregistrement sur ton compte…', ok: 'Partie enregistrée sur ton compte.', non: "Le compte ne répond pas pour l'instant. Ta partie reste gardée sur cet appareil." };
const garder = () => { try { localStorage.setItem(CLE_S, JSON.stringify(S)); } catch (e) {} };
const pousser = async () => { if (!ref || envoi || !sale) return; envoi = true; sale = false; dire('envoi'); try { await ref.set(JSON.parse(JSON.stringify(S))); dire('ok'); } catch (e) { sale = true; dire('non'); if (e?.code === 'revoked' || e?.code === 'not_granted' || e?.code === 'invalid_argument') ref = null; } envoi = false; if (sale && ref) { clearTimeout(tEnvoi); tEnvoi = setTimeout(pousser, 6000); } };
const save = () => { S.upd = Date.now(); garder(); sale = true; clearTimeout(tEnvoi); tEnvoi = setTimeout(pousser, 1200); };
addEventListener('visibilitychange', () => { if (document.hidden) { clearTimeout(tEnvoi); pousser(); Son.dors(); dispatchEvent(new Event('absent')); } else { Son.reveil(); dispatchEvent(new Event('present')); } });
(async () => { try {
  const use = window.claude?.use; if (!use) return nuageOk();
  const [db, user] = await Promise.all([window.claude.use('db'), window.claude.use('user')]); const id = db && user ? await user.id() : null; if (!id) return nuageOk();
  const r = db.doc('data/users/' + id + '/partie');
  r.onSnapshot(s => {
    if (s.metadata.hasPendingWrites) return; let neuf = false;
    if (s.exists) { const d = lisible(s.data()), av = canon(S), m = reunir(S, d); m.upd = Math.max(S.upd, d.upd); neuf = canon(m) !== av; if (neuf) { S = m; garder(); } if (canon(S) !== canon(d)) sale = true; } else if (S.xp || S.name) sale = true;
    if (!s.metadata.fromCache && !ref) { ref = r; dire(sale ? 'envoi' : 'ok'); nuageOk(); }
    if (sale && ref) { clearTimeout(tEnvoi); tEnvoi = setTimeout(pousser, 1200); } if (neuf) dispatchEvent(new Event('partie'));
  }, () => { ref = null; dire('non'); nuageOk(); });
} catch (e) { nuageOk(); } })();

/* ---------- progrès ---------- */
const st = i => S.stars[MI[i].id] || 0, etoiles = () => MI.reduce((a, m, i) => a + st(i), 0);
const sur = c => !!S.duel[CH[c].id], nbSur = () => CH.filter((c, i) => sur(i)).length, dansCh = c => MI.map((m, i) => i).filter(i => MI[i].ch === c);
const chOuv = c => c === 0 || sur(c - 1) || sur(c) || dansCh(c).some(i => st(i) > 0);
const mOuv = i => chOuv(MI[i].ch) && (st(i) > 0 || dansCh(MI[i].ch)[0] === i || st(i - 1) > 0), dOuv = c => chOuv(c) && dansCh(c).every(i => st(i) > 0);
const suite = () => { for (let c = 0; c < 10; c++) { if (sur(c)) continue; for (const i of dansCh(c)) if (!st(i)) return { m: i, c }; return { d: c, c }; } return S.accuse ? null : { e: 1, c: 9 }; };
const coursLus = () => COURS.filter((c, i) => parties(i).every((p, k) => S.lu[i + '-' + k])).length;
const parties = i => COURS[i][1].trim().split(/\n(?=# )/).map(t => { const l = t.replace(/^# /, ''); const k = l.indexOf('\n'); return [l.slice(0, k), l.slice(k + 1)]; });
const maitrise = c => { const q = QZ.map((x, i) => i).filter(i => QZ[i][0] === c); return Math.round(q.reduce((a, i) => a + (S.cards[i]?.b || 0), 0) / (q.length * 5) * 100); };
const dues = () => QZ.map((q, i) => i).filter(i => chOuv(QZ[i][0]) && (!S.cards[i] || S.cards[i].d <= jour()));
const GAP = [1, 1, 3, 7, 14, 30];
const carteVue = (k, ok) => { const b = ok ? Math.min(5, (S.cards[k]?.b || 0) + 1) : 1; S.cards[k] = { b, d: jour(ok ? GAP[b] : 1), s: Date.now() }; S.err = S.err.filter(x => x !== k); if (!ok) S.err.push(k); };
const today = () => { if (S.day.d !== jour()) S.day = { d: jour(), xp: 0, c: {}, pris: {}, defi: 0 }; return S.day; };
const serie = () => S.streak.last >= jour(-1) ? S.streak.n : 0;
const compte = (k, n = 1, max) => { const c = today().c; c[k] = max ? Math.max(c[k] || 0, n) : (c[k] || 0) + n; };
const gagne = (xp, co = 0) => {
  const d = today(); S.xp += xp; S.coins += co; d.xp += xp; S.hist[d.d] = (S.hist[d.d] || 0) + xp; for (const k of Object.keys(S.hist).sort().slice(0, -60)) delete S.hist[k];
  if (d.xp >= 20 && S.streak.last !== d.d) { S.streak.n = S.streak.last === jour(-1) ? S.streak.n + 1 : 1; S.streak.last = d.d; S.streak.best = Math.max(S.streak.best, S.streak.n); if (S.streak.n > 1) toast(`${S.streak.n} jours de suite`, 'Ta série continue.', ic('flame')); }
  trophees(); save();
};
const trophees = () => { for (const [id, icn, n, , test] of BADGES) if (!S.badges[id] && test(S)) { S.badges[id] = Date.now(); S.coins += 20; toast('Trophée : ' + n, '20 cauris gagnés', ic(icn)); } };
const OBJ = [['mis', 'Termine une mission', 1], ['rev', 'Réussis 8 cartes de révision', 8], ['combo', 'Enchaîne 5 bonnes réponses', 5], ['defi', 'Fais le défi du jour', 1], ['chrono', 'Joue un chrono', 1], ['cours', 'Lis une partie de cours', 1]];
const objectifs = () => { const d = today(), g = graine('obj' + d.d), l = [...OBJ].map(o => [g(), o]).sort((a, b) => a[0] - b[0]).slice(0, 2).map(x => x[1]); return [['xp', `Gagne ${S.goal} points`, S.goal, d.xp], ...l.map(o => [...o, d.c[o[0]] || 0])].map(([k, t, max, n]) => ({ k, t, max, n: Math.min(n, max), ok: n >= max, pris: !!d.pris[k] })); };

/* ---------- sons ---------- */
const Son = (() => {
  let ac, gs, gm, tim, pas = 0, quand = 0, mode = 'ville', phrase = [], cordes = {};
  const G = [146.83, 174.61, 196, 220, 261.63, 293.66, 349.23, 392, 440, 523.25, 587.33, 698.46];
  const pret = () => { if (!ac) { const A = window.AudioContext || window.webkitAudioContext; if (!A) return false; ac = new A(); gs = ac.createGain(); gm = ac.createGain(); gs.connect(ac.destination); gm.connect(ac.destination); regle(); } if (ac.state !== 'running') ac.resume().catch(() => {}); return true; };
  const regle = () => { if (!ac) return; gs.gain.value = S.set.sfx * .5; gm.gain.value = S.set.mus * .55; };
  const bip = (f, t, d, v = .25, type = 'triangle', f2) => { const o = ac.createOscillator(), g = ac.createGain(); o.type = type; o.frequency.setValueAtTime(f, t); if (f2) o.frequency.exponentialRampToValueAtTime(f2, t + d); g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(v, t + .012); g.gain.exponentialRampToValueAtTime(.0008, t + d); o.connect(g).connect(gs); o.start(t); o.stop(t + d + .02); };
  const souffle = (t, d, v, freq, out = gs) => { const n = Math.floor(ac.sampleRate * d), b = ac.createBuffer(1, n, ac.sampleRate), x = b.getChannelData(0); for (let i = 0; i < n; i++) x[i] = (Math.random() * 2 - 1) * (1 - i / n); const s = ac.createBufferSource(), f = ac.createBiquadFilter(), g = ac.createGain(); s.buffer = b; f.type = 'bandpass'; f.frequency.value = freq; g.gain.value = v; s.connect(f).connect(g).connect(out); s.start(t); };
  /* corde pincée, comme une kora */
  const corde = i => { if (cordes[i]) return cordes[i]; const sr = ac.sampleRate, n = Math.floor(sr * 1.7), b = ac.createBuffer(1, n, sr), x = b.getChannelData(0), N = Math.round(sr / G[i]); let p = 0; for (let k = 0; k < N; k++) { p = .5 * p + .5 * (Math.random() * 2 - 1); x[k] = p; } for (let k = N; k < n; k++) x[k] = .4975 * (x[k - N] + (k - N - 1 >= 0 ? x[k - N - 1] : 0)); for (let k = 0; k < n; k++) x[k] *= Math.min(1, (n - k) / (sr * .3)); return cordes[i] = b; };
  const pince = (i, t, v) => { const s = ac.createBufferSource(), g = ac.createGain(); s.buffer = corde(i); g.gain.value = v; s.connect(g).connect(gm); s.start(t); };
  const compose = () => { let p = 6; phrase = Array.from({ length: 32 }, (_, k) => { if (k % 2 && R(10) < 6 || R(10) < (mode === 'duel' ? 3 : 4)) return -1; p = Math.max(4, Math.min(11, p + un([-2, -1, -1, 0, 1, 1, 2]))); return p; }); };
  const tour = () => { if (!ac || ac.state !== 'running' || !S.set.mus) { quand = 0; return; } const d = mode === 'duel' ? .15 : .205; if (!quand || quand < ac.currentTime) quand = ac.currentTime + .08; while (quand < ac.currentTime + .3) { const k = pas % 32; if (!k && pas % 128 === 0) compose(); const bs = { 0: 0, 6: 3, 8: 4, 14: 2, 16: 0, 20: 3, 24: 1, 30: 2 }[k]; if (bs !== undefined) pince(bs, quand, .5); if (phrase[k] >= 0) pince(phrase[k], quand, k % 4 ? .26 : .36); if (mode === 'duel') { if (k % 8 === 0 || k % 8 === 5) { const o = ac.createOscillator(), g = ac.createGain(); o.frequency.setValueAtTime(120, quand); o.frequency.exponentialRampToValueAtTime(45, quand + .14); g.gain.setValueAtTime(.5, quand); g.gain.exponentialRampToValueAtTime(.001, quand + .2); o.connect(g).connect(gm); o.start(quand); o.stop(quand + .22); } if (k % 4 === 2) souffle(quand, .05, .25, 5200, gm); } quand += d; pas++; } };
  const FX = {
    tap: t => bip(520, t, .07, .12), ouvre: t => { bip(392, t, .1, .14); bip(587, t + .06, .14, .14); }, page: t => souffle(t, .12, .3, 2600), ferme: t => bip(420, t, .1, .12, 'triangle', 280),
    bon: t => { bip(659, t, .12, .24); bip(988, t + .09, .22, .24); }, moyen: t => { bip(523, t, .12, .2); bip(523, t + .12, .16, .16); }, faux: t => { bip(233, t, .2, .2, 'square', 165); }, cauri: t => { bip(1175, t, .06, .16); bip(1568, t + .06, .16, .16); },
    etoile: (t, n = 0) => { bip([784, 988, 1319][n] || 784, t, .3, .26); bip([1568, 1976, 2637][n] || 1568, t + .03, .22, .08, 'sine'); }, gagne: t => [523, 659, 784, 1047].forEach((f, i) => bip(f, t + i * .11, .3, .24)), perdu: t => [392, 330, 262].forEach((f, i) => bip(f, t + i * .16, .3, .2)),
    coup: t => { souffle(t, .16, .9, 900); bip(180, t, .18, .3, 'sawtooth', 60); }, aie: t => { souffle(t, .2, .7, 400); bip(140, t, .25, .25, 'square', 70); }, noir: t => { bip(300, t, .5, .2, 'sawtooth', 50); souffle(t, .4, .3, 300); }, tic: t => bip(1400, t, .03, .06)
  };
  return { fx: (n, ...a) => { if (!S.set.sfx || !pret()) return; try { FX[n](ac.currentTime + .01, ...a); } catch (e) {} }, regle, demarre: () => { if (!pret()) return; if (!tim) { compose(); tim = setInterval(tour, 90); } }, mode: m => { if (m !== mode) { mode = m; pas = 0; if (ac) compose(); } }, dors: () => ac?.suspend?.().catch(() => {}), reveil: () => { if (ac && tim) ac.resume().catch(() => {}); } };
})();
const vibre = p => { if (S.set.vib && navigator.vibrate) try { navigator.vibrate(p); } catch (e) {} };

/* ---------- réglages d'affichage ---------- */
const doux = matchMedia('(prefers-reduced-motion:reduce)'), calme = () => !S.set.anim || doux.matches;
const habille = () => { const h = document.documentElement; h.dataset.ambiance = S.set.th; h.style.setProperty('--fs', S.set.fs); h.classList.toggle('calme', calme()); Son.regle(); };
doux.addEventListener?.('change', habille);

/* ---------- bulles, fenêtres, confettis ---------- */
const file = []; let montre = false;
const toast = (t, d = '', i = '', vite) => { vite ? file.unshift([t, d, i, 1]) : file.push([t, d, i]); if (!montre) defile(); };
/* pendant une partie, les bonnes nouvelles attendent la fin */
const occupee = () => !$('#jeu').hidden && /joue|dial|lec|crea/.test($('#jeu').className), reprendsBulles = () => { if (!montre && file.length) defile(); };
const defile = () => { const z = $('#bulle'); if (!file.length || (occupee() && !file[0][3])) { montre = false; return; } const x = file.shift(); montre = true; z.innerHTML = `<div class="bulle">${x[2]}<div><b>${esc(x[0])}</b>${x[1] ? `<span>${esc(x[1])}</span>` : ''}</div></div>`; Son.fx('cauri'); setTimeout(() => { z.firstChild?.classList.add('part'); setTimeout(() => { z.innerHTML = ''; defile(); }, 260); }, 2300); };
let avantF = null, finF = null;
const feuille = (html, { libre = true, cls = '', fin = null } = {}) => {
  const f = $('#feuille'), v = $('#fond'); if (f.hidden) avantF = document.activeElement; f.className = cls; f.innerHTML = `<div class="poignee"></div>${libre ? `<button class="rond fx" data-ferme aria-label="Fermer">${ic('x')}</button>` : ''}<div class="fcorps">${html}</div>`;
  f.hidden = v.hidden = false; f.dataset.libre = libre ? 1 : ''; finF = fin; requestAnimationFrame(() => { f.classList.add('la'); v.classList.add('la'); }); f.focus({ preventScroll: true }); f.scrollTop = 0; Son.fx('ouvre'); return f;
};
const fermeF = () => { const f = $('#feuille'), v = $('#fond'); if (f.hidden) return; f.classList.remove('la'); v.classList.remove('la'); const c = finF; finF = null; setTimeout(() => { if (!f.classList.contains('la')) { f.hidden = v.hidden = true; f.innerHTML = ''; } }, calme() ? 0 : 220); try { avantF?.focus?.({ preventScroll: true }); } catch (e) {} c?.(); };
const confirme = (t, d, oui, fn, rouge) => { const f = feuille(`<h2>${t}</h2><p>${d}</p><button class="btn ${rouge ? 'rouge' : ''}" data-oui>${oui}</button><button class="btn alt" data-ferme>Annuler</button>`); $('[data-oui]', f).onclick = () => { finF = null; fermeF(); fn(); }; };
const confettis = (n = 110) => { if (calme()) return; const c = $('#confettis'), x = c.getContext('2d'), w = c.width = innerWidth, h = c.height = innerHeight, col = ['#ffd98a', '#ff5470', '#8fd9d3', '#ffffff', '#f6b23c', '#2aa7a3'], p = Array.from({ length: n }, (_, i) => ({ x: w * (i % 2 ? .12 : .88), y: h * .62, vx: (i % 2 ? 1 : -1) * (2 + Math.random() * 7), vy: -9 - Math.random() * 9, r: 4 + Math.random() * 5, a: Math.random() * 6, va: Math.random() * .3 - .15, c: un(col) })); c.hidden = false; const t0 = performance.now(); const f = t => { x.clearRect(0, 0, w, h); for (const q of p) { q.vy += .32; q.vx *= .985; q.x += q.vx; q.y += q.vy; q.a += q.va; x.save(); x.translate(q.x, q.y); x.rotate(q.a); x.fillStyle = q.c; x.fillRect(-q.r / 2, -q.r / 3, q.r, q.r * .66); x.restore(); } if (t - t0 < 2600) requestAnimationFrame(f); else { x.clearRect(0, 0, w, h); c.hidden = true; } }; requestAnimationFrame(f); };
/* texte lettre par lettre, qui garde sa place dès le départ */
const ecris = (el, txt, parle, fini) => { txt = typo(txt); el.setAttribute('aria-label', txt); if (!S.set.lettre || calme()) { el.textContent = txt; fini?.(); return () => {}; } let k = 0; el.innerHTML = '<span aria-hidden="true"></span><span aria-hidden="true" style="opacity:0"></span>'; const [a, b] = el.children; b.textContent = txt; parle?.classList.add('parle'); const t = setInterval(() => { k += 2; a.textContent = txt.slice(0, k); b.textContent = txt.slice(k); if (k % 6 === 0) Son.fx('tic'); if (k >= txt.length) stop(); }, 34); const stop = () => { clearInterval(t); a.textContent = txt; b.textContent = ''; parle?.classList.remove('parle'); const f = fini; fini = null; f?.(); }; return stop; };

/* ---------- petits morceaux d'écran ---------- */
const moi = (mood = 'calme', a = S.av) => bust({ skin: PEAU[a.skin], hat: a.hat, hc: TENUE[a.hc], hair: CHEV[a.hair], coat: TENUE[a.coat], col: a.coat === 6 ? '#7a3b2e' : '#ffd98a', acc: a.acc, barbe: a.barbe, mood });
const avatar = (mood, a = S.av) => `<span class="av" style="background:${FOND[a.bg]}">${moi(mood, a)}</span>`;
const tete = (w, mood) => w === 'moi' ? avatar(mood) : `<span class="av" style="background:${PERSO[w].bg}">${bust(mood ? { ...PERSO[w], mood } : PERSO[w])}</span>`;
const jauge = (p, c = '') => `<span class="jauge ${c}"><i style="width:${Math.max(0, Math.min(100, p))}%"></i></span>`;
const etoilesH = (n, c = '') => `<span class="etoiles ${c}" role="img" aria-label="${n} étoile${s1(n)} sur 3">${[1, 2, 3].map(k => ic('star', k <= n ? 'on' : '')).join('')}</span>`;
/* un bloc à deux colonnes devient un petit tableau, plus lisible sur téléphone ; le reste est du vrai code */
const codeH = t => { const l = t.split('\n').filter(x => x.trim()), c = l.map(x => x.trim().split(/\s{2,}/)); if (l.length > 1 && c.every((x, i) => x.length === 2 && !/^\s/.test(l[i]))) return `<div class="fichet">${c.map(([a, b]) => `<b class="mono">${esc(a)}</b><span>${esc(b)}</span>`).join('')}</div>`; return `<pre class="code">${esc(t)}</pre>`; };
const nomme = t => t.replace(/\{nom\}/g, S.name || 'agent');
