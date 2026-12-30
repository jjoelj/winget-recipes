export default defineShard({
	strategy: 'xml',
	xml: {
		url: 'https://www.nirsoft.net/pad/mobilefilesearch.xml',
		path: 'XML_DIZ_INFO.0.Program_Info.0.Program_Version.0',
	},
	urls: [
		{
			url: 'https://www.nirsoft.net/utils/mobilefilesearch.zip',
			overrides: {
				Architecture: 'x86',
			},
		},
		'https://www.nirsoft.net/utils/mobilefilesearch-x64.zip',
	],
	releaseNotes: {
		releaseNotesUrl:
			'https://www.nirsoft.net/utils/mobile_device_file_search.html#:~:text=Versions%20History',
	},
	replace: true,
});
