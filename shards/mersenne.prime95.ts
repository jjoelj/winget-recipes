export default defineShard({
	strategy: 'page-match',
	version: '{captures.release}b{captures.build}',
	pageMatch: {
		url: 'https://www.mersenne.org/download/',
		regex:
			/(?<url>https:\/\/download\.mersenne\.ca\/gimps\/v\d+\/(?<release>\d+\.\d+)\/p95v\d+b(?<build>\d+))\.win64\.zip/i,
	},
	urls: ['{captures.url}.win32.zip', '{captures.url}.win64.zip'],
});
