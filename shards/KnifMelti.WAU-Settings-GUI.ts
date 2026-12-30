export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'KnifMelti',
		repo: 'WAU-Settings-GUI',
	},
	urls: [
		{
			url: 'https://github.com/KnifMelti/WAU-Settings-GUI/releases/download/v{version}/WAU-Settings-GUI-v{version}.zip',
			overrides: {
				ElevationRequirement: 'elevatesSelf',
			},
		},
	],
});
