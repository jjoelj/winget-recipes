export default defineShard({
	strategy: 'redirect-match',
	redirectMatch: {
		url: ['https://stelliverse.fr/download.php'],
		regex: /Stelliverse_(\d+(?:\.\d+)+)/i,
		maxRedirects: 2,
	},
});
