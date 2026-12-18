/* Version iPhone et navigateur : jeu gardé pour jouer sans Internet, conseil d'installation, textes.
   Chargé après app.js. */
{
  const ios = /iP(hone|ad|od)/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
  const installe = navigator.standalone === true || matchMedia('(display-mode: standalone)').matches;

  /* garde tous les fichiers du jeu sur le téléphone : après la première ouverture, plus besoin d'Internet */
  if ('serviceWorker' in navigator && (location.protocol === 'https:' || location.hostname === 'localhost'))
    addEventListener('load', () => navigator.serviceWorker.register('sw.js').catch(() => {}));

  /* dans Safari, l'écran d'ouverture explique comment installer le jeu */
  const o = $('#ouverture');
  if (ios && !installe && o && !o.hidden) {
    o.classList.add('conseil');
    o.insertAdjacentHTML('beforeend', '<p class="astuce">Pour l\'installer : <svg viewBox="0 0 24 24" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" d="M12 3v12M8 7l4-4 4 4M8.500 10H6v11h12V10h-2.500"/></svg> Partager (parfois dans le menu « ••• »), puis « Sur l\'écran d\'accueil ».</p>');
  }

  /* la partie reste sur l'appareil */
  const k = AIDE.findIndex(x => /progression est-elle gardée/.test(x[0]));
  if (k >= 0) AIDE[k][1] = "Oui, sur cet appareil, même sans Internet. Avant de changer de téléphone, copie ta sauvegarde dans Paramètres et garde le code en lieu sûr.";
  AIDE.push(["Comment installer le jeu sur mon téléphone ?", "Sur iPhone : ouvre le jeu dans Safari, touche Partager (parfois dans le menu « ••• »), puis « Sur l'écran d'accueil ». Sur Android : dans le menu de Chrome, choisis « Ajouter à l'écran d'accueil ». Ouvre-le une première fois avec Internet : ensuite, il marche sans."]);
  const apropos = E.apropos;
  E.apropos = p => apropos(p).replace(/Ta partie est gardée[^<]*/, "Ta partie est gardée sur cet appareil. Une fois installé, le jeu marche sans Internet, sans publicité et sans vrai argent.");
}
