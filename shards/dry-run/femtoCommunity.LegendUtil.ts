export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'femtoCommunity',
		repo: 'LegendUtil',
		method: 'api-list',
		kind: 'all',
		assetRegex: /^LegendUtil_Setup\.exe$/,
	},
	version: {
		source: 'product',
	},
});
