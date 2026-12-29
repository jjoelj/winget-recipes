export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://carrycode.ai/',
		regex: /carrycode-(\d+(?:\.\d+)+)-windows-x86_64\.zip/i,
	},
	urls: ['https://cdn.carrycode.ai/releases/{version}/carrycode-{version}-windows-x86_64.zip'],
});
