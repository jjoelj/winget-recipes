export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'deezer',
		repo: 'caupain',
		method: 'api-list',
		assetRegex: /^caupain-[\d.]+-windows\.zip$/,
	},
});
