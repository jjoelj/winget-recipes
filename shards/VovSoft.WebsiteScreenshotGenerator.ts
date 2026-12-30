export default defineShard({
	strategy: 'static',
	version: {
		source: 'product',
	},
	urls: [
		{
			url: 'https://files.vovsoft.com/website-screenshot-generator.exe',
			overrides: {
				Architecture: 'x64',
			},
		},
		'https://files.vovsoft.com/website-screenshot-generator-portable.zip',
	],
	state: {
		source: 'response-header',
		url: 'https://files.vovsoft.com/website-screenshot-generator.exe',
		header: 'etag',
	},
	releaseNotes: {
		releaseNotesUrl: 'https://vovsoft.com/version-history/website-screenshot-generator/',
	},
	replace: true,
});
