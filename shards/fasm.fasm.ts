export default defineShard({
	strategy: 'page-match',
	version: '{captures.major}.{captures.minor}.{captures.patch}',
	pageMatch: {
		url: 'https://flatassembler.net/download.php',
		regex: /fasmw(?<major>\d)(?<minor>\d\d)(?<patch>\d+)\.zip/i,
	},
	urls: ['https://flatassembler.net/fasmw{captures.major}{captures.minor}{captures.patch}.zip'],
});
