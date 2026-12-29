export default defineShard({
	strategy: 'static',
	version: {
		source: 'product',
	},
	urls: [
		{
			url: 'https://download.itopvpn.com/dl/itop-private-browser-setup.exe',
			overrides: {
				Architecture: 'x64',
			},
		},
	],
	state: {
		source: 'response-header',
		url: 'https://download.itopvpn.com/dl/itop-private-browser-setup.exe',
		header: 'etag',
	},
	replace: true,
});
