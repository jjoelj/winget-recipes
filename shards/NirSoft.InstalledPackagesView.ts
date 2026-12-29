export default defineShard({
	strategy: 'xml',
	xml: {
		url: 'https://www.nirsoft.net/pad/installedpackagesview.xml',
		path: 'XML_DIZ_INFO.0.Program_Info.0.Program_Version.0',
	},
	urls: [
		'https://www.nirsoft.net/utils/installedpackagesview-x64.zip',
		{
			url: 'https://www.nirsoft.net/utils/installedpackagesview.zip',
			overrides: {
				Architecture: 'x86',
			},
		},
	],
	releaseNotes: {
		releaseNotesUrl:
			'https://www.nirsoft.net/utils/installed_packages_view.html#:~:text=Versions%20History',
	},
	replace: true,
});
