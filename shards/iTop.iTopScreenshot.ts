export default defineShard({
	strategy: 'static',
	version: {
		source: 'product',
	},
	urls: ['https://download.itopupdate.com/dl/itop-screenshot-setup.exe'],
	state: {
		source: 'response-header',
		url: 'https://download.itopupdate.com/dl/itop-screenshot-setup.exe',
		header: 'etag',
	},
	replace: true,
});
