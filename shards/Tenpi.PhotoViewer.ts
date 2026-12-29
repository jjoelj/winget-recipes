export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Moebits',
		repo: 'Photo-Viewer',
		method: 'api-sort',
		kind: 'all',
		tagRegex: /^v(?=\d+(?:[._]\d+)*$)/,
		assetRegex: /^Photo-Viewer-Setup-\d+(?:[._]\d+)*\.exe$/i,
		perPage: 100,
	},
});
