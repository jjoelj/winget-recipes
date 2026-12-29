export default defineShard({
	strategy: 'xml',
	xml: {
		url: 'https://www.nirsoft.net/pad/networkusageview.xml',
		path: 'XML_DIZ_INFO.0.Program_Info.0.Program_Version.0',
	},
	urls: [
		{
			url: 'https://www.nirsoft.net/utils/networkusageview.zip',
			overrides: {
				Architecture: 'x86',
			},
		},
		'https://www.nirsoft.net/utils/networkusageview-x64.zip',
	],
	releaseNotes: {
		releaseNotesUrl:
			'https://www.nirsoft.net/utils/network_usage_view.html#:~:text=Versions%20History',
	},
	replace: true,
});
