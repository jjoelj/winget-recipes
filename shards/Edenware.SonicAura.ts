export default defineShard({
	strategy: 'redirect-match',
	redirectMatch: {
		url: ['https://edenware.app/download/sonicaura/windows?variant=setup'],
		regex: /SonicAura-Setup-(\d+(?:\.\d+)+)/i,
	},
	releaseNotes: { releaseNotesUrl: 'https://sonicaura.app' },
});
