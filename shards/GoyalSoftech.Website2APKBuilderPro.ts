export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://websitetoapk.com/',
		regex: /v(\d+(?:\.\d+)+)/i,
	},
	urls: ['https://download.websitetoapk.com/Website.2.APK.Builder.v{version}.Installer.exe'],
	releaseNotes: {
		releaseNotesUrl:
			'https://github.com/praveshagrawal/Website-2-APK-Builder/releases/tag/v{version}',
	},
});
