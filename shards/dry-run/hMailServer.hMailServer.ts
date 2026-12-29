export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'hmailserver',
		repo: 'hmailserver',
		method: 'api-list',
		assetRegex: /^hMailServer-[\d.]+-B\d+-x64\.exe$/,
	},
	version: ({ version }) => version.replace(/^hMailServer-/, '').replace('-b', '.'),
});
