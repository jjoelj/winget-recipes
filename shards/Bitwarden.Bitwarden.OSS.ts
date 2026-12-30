export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'bitwarden',
		repo: 'clients',
		method: 'api-sort',
		tagRegex: /^desktop-v/,
		perPage: 100,
		assetRegex:
			/^oss-Bitwarden-(?:Installer-|Portable-)?[\d.]+(?:-(?:ia32|x64|arm64)\.appx|\.exe)$/,
	},
});
