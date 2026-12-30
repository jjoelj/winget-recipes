export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.snipaste.com/download.html',
		regex: /\/archives\/Snipaste-(\d+(?:\.\d+)+)-x64\.zip/i,
	},
	urls: [
		'https://download.snipaste.com/archives/Snipaste-{version}-x86.zip',
		'https://download.snipaste.com/archives/Snipaste-{version}-x64.zip',
		'https://download.snipaste.com/archives/Snipaste-{version}-arm64.zip',
	],
});
