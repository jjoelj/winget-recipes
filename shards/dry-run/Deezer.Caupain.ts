export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'deezer',
		repo: 'caupain',
		method: 'api-latest',
		assetRegex: /^caupain-[\d.]+-windows\.zip$/,
	},
});
