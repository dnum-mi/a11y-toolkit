/* Version publiée du site, affichée dans le pied de page de chaque page.
   À mettre à jour avant chaque release : le workflow « Release » vérifie
   que le tag poussé correspond à cette valeur. */
(function () {
	'use strict';

	var VERSION = 'v1.0.0';

	document.querySelectorAll('[data-version]').forEach(function (el) {
		el.textContent = 'Version ' + VERSION;
		el.hidden = false;
	});
})();
