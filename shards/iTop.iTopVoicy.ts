export default defineShard({
	strategy: 'static',
	version: {
		source: 'product',
	},
	urls: [
		{
			url: 'https://download.itopupdate.com/dl/itop-voicy-setup.exe',
			overrides: {
				Architecture: 'x64',
			},
		},
	],
	state: {
		source: 'response-header',
		url: 'https://download.itopupdate.com/dl/itop-voicy-setup.exe',
		header: 'etag',
	},
	replace: true,
});
