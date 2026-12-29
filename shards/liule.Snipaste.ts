export default defineShard({
	strategy: 'json',
	json: {
		url: 'https://www.snipaste.com/versions',
		path: 'win_desktop_version',
	},
	urls: [
		'https://download.snipaste.com/archives/Snipaste-{version}-x86.zip',
		'https://download.snipaste.com/archives/Snipaste-{version}-x64.zip',
		'https://download.snipaste.com/archives/Snipaste-{version}-arm64.zip',
	],
});
