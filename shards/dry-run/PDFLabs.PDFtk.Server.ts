export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.pdflabs.com/tools/pdftk-server/',
		regex: /pdftk_server-(\d+(?:\.\d+)+)-win-setup\.exe/i,
	},
	urls: [
		'https://www.pdflabs.com/tools/pdftk-the-pdf-toolkit/pdftk_server-{version}-win-setup.exe',
	],
});
