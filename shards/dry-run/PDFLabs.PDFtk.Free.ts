export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.pdflabs.com/tools/pdftk-the-pdf-toolkit/',
		regex: /pdftk_free-(\d+(?:\.\d+)+)-win-setup\.exe/i,
	},
	urls: ['https://www.pdflabs.com/tools/pdftk-the-pdf-toolkit/pdftk_free-{version}-win-setup.exe'],
});
