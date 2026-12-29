export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'FaserF',
		repo: 'SwitchCraft',
		method: 'api-sort',
		kind: 'all',
		tagRegex: /^v(?=\d+(?:[._]\d+)*$)/,
		assetRegex: /^(?:SwitchCraft-Setup\.exe|SwitchCraft-windows\.exe)$/i,
		perPage: 100,
	},
});
