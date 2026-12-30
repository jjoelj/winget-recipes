export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'PowerShell',
		repo: 'PowerShell',
		method: 'api-list',
		assetRegex: /^PowerShellPreview-[\d.]+-preview\.\d+\.msixbundle$/,
	},
	version: ({ version }) => version.replace(/\.0-preview\.(\d+)$/, '.$1.0'),
});
