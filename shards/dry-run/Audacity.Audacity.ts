export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'audacity',
		repo: 'audacity',
		method: 'api-latest',
		assetRegex: /^audacity-win-[\d.]+-(?:x86_64|arm64)\.msi$/,
	},
	version: {
		source: 'display',
	},
});
