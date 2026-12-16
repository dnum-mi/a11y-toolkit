/* Mesure d'audience avec Matomo, configurée pour l'exemption de consentement
   de la CNIL : aucun cookie déposé, préférence « Ne pas me suivre » respectée.
   L'anonymisation des adresses IP se règle côté serveur Matomo.
   Tant que MATOMO_URL et SITE_ID sont vides, le script ne fait rien. */
(function () {
	'use strict';

	var MATOMO_URL = ''; // ex. 'https://stats.exemple.gouv.fr/' (avec la barre finale)
	var SITE_ID = ''; // identifiant du site fourni par l'instance Matomo

	if (!MATOMO_URL || !SITE_ID) {
		return;
	}

	var _paq = window._paq = window._paq || [];
	_paq.push(['disableCookies']);
	_paq.push(['setDoNotTrack', true]);
	_paq.push(['trackPageView']);
	_paq.push(['enableLinkTracking']);
	_paq.push(['setTrackerUrl', MATOMO_URL + 'matomo.php']);
	_paq.push(['setSiteId', SITE_ID]);

	var script = document.createElement('script');
	script.async = true;
	script.src = MATOMO_URL + 'matomo.js';
	document.head.appendChild(script);
})();
