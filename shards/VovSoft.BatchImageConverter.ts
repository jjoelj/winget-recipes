export default defineShard({
	strategy: 'static',
	version: {
		source: 'product',
	},
	urls: [
		{
			url: 'https://files.vovsoft.com/batch-image-converter.exe',
			overrides: {
				Architecture: 'x64',
			},
		},
		'https://files.vovsoft.com/batch-image-converter-portable.zip',
	],
	state: {
		source: 'response-header',
		url: 'https://files.vovsoft.com/batch-image-converter.exe',
		header: 'etag',
	},
	releaseNotes: {
		releaseNotesUrl: 'https://vovsoft.com/version-history/batch-image-converter/',
	},
	replace: true,
});
