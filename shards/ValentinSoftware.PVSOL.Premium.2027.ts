export default defineShard({
	strategy: 'redirect-match',
	version: '{version|_|.}',
	redirectMatch: {
		url: ['https://valentin-software.com/downloads/pvsol-premium/latest'],
		regex: /setup_pvsolpremium_(\d+(?:_\d+)+)/i,
	},
});
