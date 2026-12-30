export default defineShard({
	strategy: 'redirect-match',
	redirectMatch: {
		url: ['https://dl.snipaste.com/win-x64'],
		regex: /\/Snipaste-(\d+(?:\.\d+)+)-x64\.zip/i,
	},
	urls: [
		'https://download.snipaste.com/archives/Snipaste-{version}-x86.zip',
		'https://download.snipaste.com/archives/Snipaste-{version}-x64.zip',
		'https://download.snipaste.com/archives/Snipaste-{version}-arm64.zip',
	],
});
